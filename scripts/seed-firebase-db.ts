import { spawnSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const RTDB_EMULATOR_ORIGIN = 'http://127.0.0.1:9000';
const PROJECT_ID = 'actograduacion-bthsanjulian';
const RTDB_NAMESPACE = `${PROJECT_ID}-default-rtdb`;
const DEFAULT_FILE = 'firebase/mock-estudiantes.json';

type SeedTarget = 'emulator' | 'remote';

interface StudentRecord {
  assistance: string;
  registered: boolean;
}

type StudentsBySpecialty = Record<string, Record<string, StudentRecord>>;

interface CliOptions {
  file: string;
  target: SeedTarget;
  force: boolean;
  instance?: string;
  help: boolean;
}

function printHelp(): void {
  console.info(`Uso: bun run seed:db [-- opciones]

Opciones:
  --file <ruta>              Archivo JSON a cargar (default: ${DEFAULT_FILE})
  --target <emulator|remote> Destino de carga (default: emulator)
  --force                    Omite confirmación interactiva en modo remote
  --instance <instancia>     Instancia RTDB opcional en modo remote
  -h, --help                 Muestra esta ayuda

Ejemplos:
  bun run seed:db
  bun run seed:db -- --file firebase/estudiantes.json
  bun run seed:db -- --target remote --file firebase/estudiantes.json`);
}

function parseArgs(argv: string[]): CliOptions {
  const options: CliOptions = {
    file: DEFAULT_FILE,
    target: 'emulator',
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

    if (flag === '--target') {
      const value = nextValue();
      if (value !== 'emulator' && value !== 'remote') {
        throw new Error(`Destino inválido "${value}". Usa "emulator" o "remote".`);
      }
      options.target = value;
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

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

async function loadAndValidateJson(filePath: string): Promise<StudentsBySpecialty> {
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

  if (!isPlainObject(parsed)) {
    throw new Error(`El archivo ${filePath} debe contener un objeto JSON en la raíz.`);
  }

  const specialties = Object.keys(parsed);
  if (specialties.length === 0) {
    throw new Error(`El archivo ${filePath} no contiene ninguna especialidad.`);
  }

  for (const [specialty, students] of Object.entries(parsed)) {
    if (!isPlainObject(students)) {
      throw new Error(`La rama "${specialty}" debe ser un objeto de estudiantes por id.`);
    }

    for (const [studentId, record] of Object.entries(students)) {
      if (
        !isPlainObject(record) ||
        typeof record.assistance !== 'string' ||
        typeof record.registered !== 'boolean'
      ) {
        throw new Error(
          `Registro inválido en "${specialty}/${studentId}": se esperaba { assistance: string, registered: boolean }.`,
        );
      }
    }
  }

  return parsed as StudentsBySpecialty;
}

async function ensureEmulatorRunning(): Promise<void> {
  try {
    await fetch(`${RTDB_EMULATOR_ORIGIN}/.json?ns=${RTDB_NAMESPACE}`);
  } catch {
    throw new Error(
      `No se pudo conectar al Realtime Database Emulator en ${RTDB_EMULATOR_ORIGIN}. Inicia primero: firebase emulators:start`,
    );
  }
}

async function seedEmulator(data: StudentsBySpecialty): Promise<void> {
  await ensureEmulatorRunning();

  for (const [specialty, students] of Object.entries(data)) {
    const encodedPath = encodeURIComponent(specialty);
    const res = await fetch(
      `${RTDB_EMULATOR_ORIGIN}/${encodedPath}.json?ns=${RTDB_NAMESPACE}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer owner',
        },
        body: JSON.stringify(students),
      },
    );

    if (!res.ok) {
      throw new Error(
        `Error al cargar "${specialty}" en el emulador RTDB: ${res.status} ${res.statusText}`,
      );
    }
  }
}

function seedRemote(filePath: string, options: CliOptions): void {
  const resolvedPath = path.resolve(process.cwd(), filePath);
  const args = ['database:update', '/', resolvedPath];
  if (options.force) {
    args.push('--force');
  }
  if (options.instance) {
    args.push('--instance', options.instance);
  }

  const result = spawnSync('firebase', args, { stdio: 'inherit' });
  if (result.error) {
    throw new Error(`No se pudo ejecutar Firebase CLI: ${result.error.message}`);
  }
  if (result.status !== 0) {
    throw new Error(`firebase database:update finalizó con código ${result.status ?? 1}.`);
  }
}

async function main(): Promise<void> {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    printHelp();
    return;
  }

  const data = await loadAndValidateJson(options.file);
  const summary = Object.entries(data).map(([especialidad, students]) => ({
    especialidad,
    estudiantes: Object.keys(students).length,
  }));
  const total = summary.reduce((acc, item) => acc + item.estudiantes, 0);

  console.info(
    `[Seed DB] Archivo validado: ${options.file} (${summary.length} especialidades, ${total} estudiantes). Destino: ${options.target}.`,
  );

  if (options.target === 'emulator') {
    await seedEmulator(data);
  } else {
    seedRemote(options.file, options);
  }

  console.info('[Seed DB] Carga completada correctamente (la rama /users no fue modificada):');
  console.table(summary);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`[Seed DB] ${message}`);
  process.exit(1);
});
