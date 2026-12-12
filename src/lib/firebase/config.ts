import type { FirebaseOptions } from 'firebase/app';
import {
  FIREBASE_API_KEY,
  FIREBASE_APP_ID,
  FIREBASE_AUTH_DOMAIN,
  FIREBASE_DATABASE_URL,
  FIREBASE_MESSAGING_SENDER_ID,
  FIREBASE_PROJECT_ID,
  FIREBASE_STORAGE_BUCKET,
  FIREBASE_USE_EMULATORS,
} from 'astro:env/client';

export const firebaseConfig: FirebaseOptions = {
  apiKey: FIREBASE_API_KEY,
  authDomain: FIREBASE_AUTH_DOMAIN,
  databaseURL: FIREBASE_DATABASE_URL,
  projectId: FIREBASE_PROJECT_ID,
  storageBucket: FIREBASE_STORAGE_BUCKET,
  messagingSenderId: FIREBASE_MESSAGING_SENDER_ID,
  appId: FIREBASE_APP_ID,
};

export const useFirebaseEmulators = FIREBASE_USE_EMULATORS;

const REQUIRED_KEYS: Array<keyof FirebaseOptions> = [
  'apiKey',
  'authDomain',
  'databaseURL',
  'projectId',
  'appId',
];

export function isFirebaseConfigured(): boolean {
  return REQUIRED_KEYS.every((key) => Boolean(firebaseConfig[key]));
}

export function assertFirebaseConfig(): void {
  const missing = REQUIRED_KEYS.filter((key) => !firebaseConfig[key]);
  if (missing.length > 0) {
    throw new Error(
      `[Firebase] Faltan variables de entorno requeridas: ${missing.join(', ')}. Revisa .env.example.`,
    );
  }
}
