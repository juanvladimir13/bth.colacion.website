import mockUsersJson from '../firebase/mock-auth-users.json';
import type { IMockAuthUser, IUserProfile } from '../src/lib/firebase/types';

const AUTH_EMULATOR_ORIGIN = 'http://127.0.0.1:9099';
const RTDB_EMULATOR_ORIGIN = 'http://127.0.0.1:9000';
const PROJECT_ID = 'actograduacion-bthsanjulian';
const RTDB_NAMESPACE = `${PROJECT_ID}-default-rtdb`;
const FAKE_API_KEY = 'fake-api-key';

const mockUsers = mockUsersJson as IMockAuthUser[];

interface AuthEmulatorResponse {
  localId?: string;
  idToken?: string;
  error?: {
    message?: string;
  };
}

async function ensureEmulatorsRunning(): Promise<void> {
  try {
    await fetch(`${AUTH_EMULATOR_ORIGIN}/`);
  } catch {
    throw new Error(
      `No se pudo conectar al Auth Emulator en ${AUTH_EMULATOR_ORIGIN}. Inicia primero: firebase emulators:start`,
    );
  }

  try {
    await fetch(`${RTDB_EMULATOR_ORIGIN}/.json?ns=${RTDB_NAMESPACE}`);
  } catch {
    throw new Error(
      `No se pudo conectar al Realtime Database Emulator en ${RTDB_EMULATOR_ORIGIN}. Inicia primero: firebase emulators:start`,
    );
  }
}

async function upsertAuthUser(user: IMockAuthUser): Promise<{ uid: string; status: 'creado' | 'existente' }> {
  const signUpRes = await fetch(
    `${AUTH_EMULATOR_ORIGIN}/identitytoolkit.googleapis.com/v1/accounts:signUp?key=${FAKE_API_KEY}`,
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
  const signUpData = (await signUpRes.json()) as AuthEmulatorResponse;

  if (signUpRes.ok && signUpData.localId) {
    return { uid: signUpData.localId, status: 'creado' };
  }

  if (signUpData.error?.message === 'EMAIL_EXISTS') {
    const signInRes = await fetch(
      `${AUTH_EMULATOR_ORIGIN}/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${FAKE_API_KEY}`,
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
    const signInData = (await signInRes.json()) as AuthEmulatorResponse;

    if (signInRes.ok && signInData.localId) {
      return { uid: signInData.localId, status: 'existente' };
    }
    throw new Error(
      `El correo ${user.correo} ya existe pero no se pudo autenticar: ${signInData.error?.message ?? signInRes.statusText}`,
    );
  }

  throw new Error(
    `Error al crear ${user.correo}: ${signUpData.error?.message ?? signUpRes.statusText}`,
  );
}

async function setCustomRoleClaim(uid: string, rol: IMockAuthUser['rol']): Promise<void> {
  await fetch(
    `${AUTH_EMULATOR_ORIGIN}/identitytoolkit.googleapis.com/v1/projects/${PROJECT_ID}/accounts:update`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer owner',
      },
      body: JSON.stringify({
        localId: uid,
        customAttributes: JSON.stringify({ rol }),
      }),
    },
  );
}

async function writeUserProfile(uid: string, profile: IUserProfile): Promise<void> {
  const res = await fetch(
    `${RTDB_EMULATOR_ORIGIN}/users/${uid}.json?ns=${RTDB_NAMESPACE}`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer owner',
      },
      body: JSON.stringify(profile),
    },
  );

  if (!res.ok) {
    throw new Error(`Error al guardar perfil de ${profile.correo} en RTDB: ${res.status} ${res.statusText}`);
  }
}

async function main(): Promise<void> {
  await ensureEmulatorsRunning();

  const summary: Array<{ uid: string; correo: string; rol: string; estado: string }> = [];

  for (const user of mockUsers) {
    const { uid, status } = await upsertAuthUser(user);
    await setCustomRoleClaim(uid, user.rol);
    await writeUserProfile(uid, { correo: user.correo, rol: user.rol });
    summary.push({ uid, correo: user.correo, rol: user.rol, estado: status });
  }

  console.info('[Seed Auth] Usuarios cargados correctamente en Firebase Emulator Suite:');
  console.table(summary);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`[Seed Auth] ${message}`);
  throw error;
});
