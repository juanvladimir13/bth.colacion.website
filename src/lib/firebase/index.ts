export {
  assertFirebaseConfig,
  firebaseConfig,
  isFirebaseConfigured,
  useFirebaseEmulators,
} from './config';

export { getFirebaseApp, getFirebaseAuth, getRealtimeDb } from './app';

export {
  getCurrentUser,
  onAuthChange,
  signInWithEmail,
  signInWithGoogle,
  signOutUser,
} from './auth';

export {
  getDbRef,
  pushData,
  readData,
  removeData,
  subscribeToPath,
  updateData,
  writeData,
} from './database';
