import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { connectAuthEmulator, getAuth, type Auth } from 'firebase/auth';
import { connectDatabaseEmulator, getDatabase, type Database } from 'firebase/database';
import { assertFirebaseConfig, firebaseConfig, useFirebaseEmulators } from './config';

let authInstance: Auth | null = null;
let databaseInstance: Database | null = null;
let authEmulatorConnected = false;
let dbEmulatorConnected = false;

export function getFirebaseApp(): FirebaseApp {
  if (getApps().length > 0) {
    return getApp();
  }
  assertFirebaseConfig();
  return initializeApp(firebaseConfig);
}

export function getFirebaseAuth(): Auth {
  if (!authInstance) {
    authInstance = getAuth(getFirebaseApp());
  }
  if (useFirebaseEmulators && !authEmulatorConnected && typeof window !== 'undefined') {
    connectAuthEmulator(authInstance, 'http://127.0.0.1:9099', { disableWarnings: true });
    authEmulatorConnected = true;
  }
  return authInstance;
}

export function getRealtimeDb(): Database {
  if (!databaseInstance) {
    getFirebaseAuth();
    databaseInstance = getDatabase(getFirebaseApp());
  }
  if (useFirebaseEmulators && !dbEmulatorConnected && typeof window !== 'undefined') {
    connectDatabaseEmulator(databaseInstance, '127.0.0.1', 9000);
    dbEmulatorConnected = true;
  }
  return databaseInstance;
}
