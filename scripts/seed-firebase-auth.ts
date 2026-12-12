import { spawnSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import type { IMockAuthUser, IUserProfile, UserRole } from '../src/lib/firebase/types';

const IDENTITY_TOOLKIT_BASE = 'https://identitytoolkit.googleapis.com/v1';
const DEFAULT_FILE = 'firebase/mock-auth-users.json';
const ALLOWED_ROLES: readonly UserRole[] = ['admin', 'control', 'locutor'];

interface CliOptions {
  file: string;
  force: boolean;
  project?: string;
  instance?: string;
  help: boolean;
}

interface IdentityToolkitResponse {
  localId?: string;
  error?: {
    message?: string;
  };
}

function printHelp(): void {
  console.info(`Uso: bun run seed:auth [-- opciones]

Crea o verifica los usuarios directamente en Firebase Authentication (usando
FIREBASE_API_KEY desde .env) y guarda sus roles en Firebase Realtime Database
bajo /users/{uid} mediante Firebase CLI (preserva otros usuarios y ramas).

Opciones:
  --file <ruta>           Archivo JSON de usuarios (default: ${DEFAULT_FILE})
  --project <projectId>   Proyecto Firebase (default: .firebaserc)
  --instance <instancia>  Instancia de Realtime Database (opcional)
  -f, --force             Omite la confirmación interactiva de Firebase CLI
  -h, --help              Muestra esta ayuda

Ejemplos:
  bun run seed:auth
  bun run seed:auth -- --force
  bun run seed:auth -- --file firebase/mock-auth-users.json`);
}

function parseArgs(argv: string[]): CliOptions {
  const options: CliOptions = {
    file: DEFAULT_FILE,
    force: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];

    if (arg === '--') {
      continue;
    }

    if (arg === '-h' || arg === '--help') {
      options.help = true;
      continue;
    }

    if (arg === '--force' || arg === '-f') {
      options.force = true;
      continue;
    }

    const [flag, inlineValue] = arg.split('=', 2);
    const nextValue = () => {
      if (inlineValue !== undefined) return inlineValue;
      const val = argv[i + 1];
      if (!val || val.startsWith('-')) {
        throw new Error(`Falta un valor para la opción ${flag}.`);
      }
      i += 1;
      return val;
    };

    if (flag === '--file') {
      options.file = nextValue();
      continue;
    }

    if (flag === '--project') {
      options.project = nextValue();
      continue;
    }

    if (flag === '--instance') {
      options.instance = nextValue();
      continue;
    }

    throw new Error(`Opción desconocida: ${arg}. Usa --help para ver las opciones.`);
  }

  return options;
}

function isUserRole(value: unknown): value is UserRole {
  return typeof value === 'string' && ALLOWED_ROLES.includes(value as UserRole);
}

async function loadAndValidateUsers(filePath: string): Promise<IMockAuthUser[]> {
  const resolvedPath = path.resolve(process.cwd(), filePath);
  let raw: string;
  try {
    raw = await readFile(resolvedPath, 'utf-8');
  } catch {
    throw new Error(`No se pudo leer el archivo: ${resolvedPath}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    throw new Error(`JSON inválido en ${filePath}: ${msg}`);
  }

  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error(`El archivo ${filePath} debe contener un arreglo JSON no vacío de usuarios.`);
  }

  const seenEmails = new Set<string>();
  const validated: IMockAuthUser[] = [];

  for (let idx = 0; idx < parsed.length; idx += 1) {
    const item = parsed[idx] as Record<string, unknown> | null;
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      throw new Error(`Elemento inválido en índice ${idx}: se esperaba un objeto usuario.`);
    }

    const correo = typeof item.correo === 'string' ? item.correo.trim().toLowerCase() : '';
    const contrasena = typeof item.contrasena === 'string' ? item.contrasena : '';
    const rol = item.rol;

    if (!correo || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      throw new Error(`Correo inválido en índice ${idx}: "${String(item.correo ?? '')}".`);
    }

    if (seenEmails.has(correo)) {
      throw new Error(`Correo duplicado en ${filePath}: "${correo}".`);
    }
    seenEmails.add(correo);

    if (contrasena.length < 6) {
      throw new Error(`Contraseña inválida para ${correo}: debe tener al menos 6 caracteres.`);
    }

    if (!isUserRole(rol)) {
      throw new Error(
        `Rol inválido para ${correo}: "${String(rol ?? '')}". Permitidos: ${ALLOWED_ROLES.join(', ')}.`,
      );
    }

    validated.push({ correo, contrasena, rol });
  }

  return validated;
}

async function upsertAuthUser(
  apiKey: string,
  user: IMockAuthUser,
): Promise<{ uid: string; estado: 'creado' | 'existente' }> {
  const signUpRes = await fetch(
    `${IDENTITY_TOOLKIT_BASE}/accounts:signUp?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: user.correo,
        password: user.contrasena,
        returnSecureToken: true,
      }),
    },
  );
  const signUpData = (await signUpRes.json()) as IdentityToolkitResponse;

  if (signUpRes.ok && signUpData.localId) {
    return { uid: signUpData.localId, estado: 'creado' };
  }

  if (signUpData.error?.message === 'EMAIL_EXISTS') {
    const signInRes = await fetch(
      `${IDENTITY_TOOLKIT_BASE}/accounts:signInWithPassword?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: user.correo,
          password: user.contrasena,
          returnSecureToken: true,
        }),
      },
    );
    const signInData = (await signInRes.json()) as IdentityToolkitResponse;

    if (signInRes.ok && signInData.localId) {
      return { uid: signInData.localId, estado: 'existente' };
    }

    throw new Error(
      `El correo ${user.correo} ya existe en Firebase Auth pero no se pudo autenticar (${signInData.error?.message ?? signInRes.statusText}). Verifica que la contraseña coincida.`,
    );
  }

  throw new Error(
    `Error al registrar ${user.correo} en Firebase Auth: ${signUpData.error?.message ?? signUpRes.statusText}`,
  );
}

async function uploadUserProfilesToRtdb(
  profilesByUid: Record<string, IUserProfile>,
  options: CliOptions,
): Promise<void> {
  const tmpFile = path.join(os.tmpdir(), `bth-seed-users-${randomUUID()}.json`);
  await writeFile(tmpFile, `${JSON.stringify(profilesByUid, null, 2)}\n`, 'utf-8');

  try {
    const args = ['database:update', '/users', tmpFile];
    if (options.project) {
      args.push('--project', options.project);
    }
    if (options.instance) {
      args.push('--instance', options.instance);
    }
    if (options.force) {
      args.push('--force');
    }

    const result = spawnSync('firebase', args, { stdio: 'inherit' });
    if (result.error) {
      throw new Error(`No se pudo ejecutar Firebase CLI: ${result.error.message}`);
    }
    if (result.status !== 0) {
      throw new Error(`firebase database:update /users finalizó con código ${result.status ?? 1}.`);
    }
  } finally {
    await rm(tmpFile, { force: true }).catch(() => {});
  }
}

async function main(): Promise<void> {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    printHelp();
    return;
  }

  const apiKey = process.env.FIREBASE_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      'Falta FIREBASE_API_KEY en el entorno (.env). Configúrala antes de ejecutar bun run seed:auth.',
    );
  }

  const users = await loadAndValidateUsers(options.file);
  console.info(
    `[Seed Auth] Archivo validado: ${options.file} (${users.length} usuarios). Cargando directamente en Firebase...`,
  );

  const profilesByUid: Record<string, IUserProfile> = {};
  const summary: Array<{ uid: string; correo: string; rol: UserRole; estado: string }> = [];

  for (const user of users) {
    const { uid, estado } = await upsertAuthUser(apiKey, user);
    profilesByUid[uid] = { correo: user.correo, rol: user.rol };
    summary.push({ uid, correo: user.correo, rol: user.rol, estado });
  }

  console.info('[Seed Auth] Actualizando perfiles y roles en Realtime Database (/users)...');
  await uploadUserProfilesToRtdb(profilesByUid, options);

  console.info('[Seed Auth] Usuarios cargados correctamente en Firebase:');
  console.table(summary);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`[Seed Auth] ${message}`);
  process.exit(1);
});
