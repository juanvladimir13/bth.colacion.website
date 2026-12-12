import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type Unsubscribe,
  type User,
  type UserCredential,
} from 'firebase/auth';
import { getFirebaseAuth } from './app';
import { readData } from './database';
import type { IUserProfile, UserRole } from './types';

export function signInWithEmail(email: string, password: string): Promise<UserCredential> {
  return signInWithEmailAndPassword(getFirebaseAuth(), email, password);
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
        window.location.replace('/');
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
      return 'Permiso denegado en Realtime Database.';
    default:
      if (error instanceof Error && /permission_denied|permission denied/i.test(error.message)) {
        return 'Permiso denegado en Realtime Database.';
      }
      if (error instanceof Error && error.message.includes('[Firebase]')) {
        return error.message;
      }
      return 'Ocurrió un error al comunicarse con Firebase Authentication.';
  }
}
