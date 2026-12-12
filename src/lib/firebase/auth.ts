import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import {
  connectAuthEmulator,
  createUserWithEmailAndPassword,
  deleteUser,
  GoogleAuthProvider,
  inMemoryPersistence,
  initializeAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type Auth,
  type Unsubscribe,
  type User,
  type UserCredential,
} from 'firebase/auth';
import { getFirebaseAuth } from './app';
import { assertFirebaseConfig, firebaseConfig, useFirebaseEmulators } from './config';
import { readData, writeData } from './database';
import type { IUserProfile, UserRole } from './types';

const SECONDARY_APP_NAME = 'secondary-auth';
let secondaryAuthInstance: Auth | null = null;
let secondaryEmulatorConnected = false;

function getSecondaryAuth(): Auth {
  if (!secondaryAuthInstance) {
    const existing = getApps().find((app) => app.name === SECONDARY_APP_NAME);
    let secondaryApp: FirebaseApp;
    if (existing) {
      secondaryApp = getApp(SECONDARY_APP_NAME);
    } else {
      assertFirebaseConfig();
      secondaryApp = initializeApp(firebaseConfig, SECONDARY_APP_NAME);
    }
    secondaryAuthInstance = initializeAuth(secondaryApp, {
      persistence: inMemoryPersistence,
    });
  }

  if (useFirebaseEmulators && !secondaryEmulatorConnected && typeof window !== 'undefined') {
    connectAuthEmulator(secondaryAuthInstance, 'http://127.0.0.1:9099', {
      disableWarnings: true,
    });
    secondaryEmulatorConnected = true;
  }

  return secondaryAuthInstance;
}

export function signInWithEmail(email: string, password: string): Promise<UserCredential> {
  return signInWithEmailAndPassword(getFirebaseAuth(), email, password);
}

export function signInWithGoogle(): Promise<UserCredential> {
  const provider = new GoogleAuthProvider();
  return signInWithPopup(getFirebaseAuth(), provider);
}

export function signOutUser(): Promise<void> {
  return signOut(getFirebaseAuth());
}

export function onAuthChange(callback: (user: User | null) => void): Unsubscribe {
  return onAuthStateChanged(getFirebaseAuth(), callback);
}

export function getCurrentUser(): User | null {
  return getFirebaseAuth().currentUser;
}

export function getUserProfile(uid: string): Promise<IUserProfile | null> {
  return readData<IUserProfile>(`users/${uid}`);
}

export async function getUserRole(uid: string): Promise<UserRole | null> {
  const profile = await getUserProfile(uid);
  return profile?.rol ?? null;
}

export interface RegisteredUserResult extends IUserProfile {
  uid: string;
}

export async function registerUserWithRole(
  email: string,
  password: string,
  rol: UserRole,
  options: { keepCurrentSession?: boolean } = {},
): Promise<RegisteredUserResult> {
  const normalizedEmail = email.trim().toLowerCase();
  const keepCurrentSession = options.keepCurrentSession ?? getCurrentUser() !== null;
  const targetAuth = keepCurrentSession ? getSecondaryAuth() : getFirebaseAuth();

  const credential = await createUserWithEmailAndPassword(targetAuth, normalizedEmail, password);
  const uid = credential.user.uid;
  await credential.user.getIdToken(true);
  const profile: IUserProfile = {
    correo: normalizedEmail,
    rol,
  };

  try {
    await writeData<IUserProfile>(`users/${uid}`, profile);
  } catch (error) {
    await deleteUser(credential.user).catch(() => {});
    throw error;
  } finally {
    if (keepCurrentSession) {
      await signOut(targetAuth).catch(() => {});
    }
  }

  return { uid, ...profile };
}

export type UnauthorizedReason = 'unauthenticated' | 'forbidden';

export interface RequireRolesOptions {
  redirectTo?: string;
  onAuthorized?: (user: User, rol: UserRole) => void;
  onUnauthorized?: (reason: UnauthorizedReason) => void;
}

export function requireRoles(
  allowedRoles: readonly UserRole[],
  options: RequireRolesOptions = {},
): Unsubscribe {
  const { redirectTo = '/admin', onAuthorized, onUnauthorized } = options;
  let authorizedUid: string | null = null;

  const handleUnauthorized = (reason: UnauthorizedReason) => {
    authorizedUid = null;
    if (onUnauthorized) {
      onUnauthorized(reason);
      return;
    }

    if (typeof window !== 'undefined') {
      if (reason === 'unauthenticated') {
        const currentTarget = `${window.location.pathname}${window.location.search}${window.location.hash}`;
        const separator = redirectTo.includes('?') ? '&' : '?';
        window.location.replace(
          `${redirectTo}${separator}next=${encodeURIComponent(currentTarget)}`,
        );
      } else {
        const separator = redirectTo.includes('?') ? '&' : '?';
        window.location.replace(`${redirectTo}${separator}denied=1`);
      }
    }
  };

  return onAuthChange(async (user) => {
    if (!user) {
      handleUnauthorized('unauthenticated');
      return;
    }

    try {
      const rol = await getUserRole(user.uid);
      if (!rol || !allowedRoles.includes(rol)) {
        handleUnauthorized('forbidden');
        return;
      }

      if (authorizedUid !== user.uid) {
        authorizedUid = user.uid;
        onAuthorized?.(user, rol);
      }
    } catch (error) {
      console.error('[Auth] Error al verificar rol de usuario:', error);
      handleUnauthorized('forbidden');
    }
  });
}

export function getAuthErrorMessage(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'Correo o contraseña incorrectos.';
    case 'auth/invalid-email':
      return 'El formato del correo electrónico no es válido.';
    case 'auth/email-already-in-use':
      return 'Este correo electrónico ya está registrado.';
    case 'auth/weak-password':
      return 'La contraseña debe tener al menos 6 caracteres.';
    case 'auth/user-disabled':
      return 'Esta cuenta se encuentra deshabilitada.';
    case 'auth/too-many-requests':
      return 'Demasiados intentos fallidos. Intenta nuevamente en unos minutos.';
    case 'auth/operation-not-allowed':
      return 'El inicio de sesión con correo y contraseña no está habilitado en Firebase.';
    case 'auth/network-request-failed':
      return 'Error de conexión. Verifica tu acceso a internet.';
    case 'PERMISSION_DENIED':
    case 'permission-denied':
      return 'Permiso denegado en Realtime Database al guardar el rol. Verifica las reglas desplegadas (firebase deploy --only database).';
    default:
      if (error instanceof Error && /permission_denied|permission denied/i.test(error.message)) {
        return 'Permiso denegado en Realtime Database al guardar el rol. Verifica las reglas desplegadas (firebase deploy --only database).';
      }
      if (error instanceof Error && error.message.includes('[Firebase]')) {
        return error.message;
      }
      return 'Ocurrió un error al comunicarse con Firebase Authentication.';
  }
}
