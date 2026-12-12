export {
  assertFirebaseConfig,
  firebaseConfig,
  isFirebaseConfigured,
  useFirebaseEmulators,
} from './config';

export { getFirebaseApp, getFirebaseAuth, getRealtimeDb } from './app';

export {
  getCurrentUser,
  getUserProfile,
  getUserRole,
  onAuthChange,
  signInWithEmail,
  signInWithGoogle,
  signOutUser,
} from './auth';

export type { IMockAuthUser, IUserProfile, UserRole } from './types';

export {
  getDbRef,
  pushData,
  readData,
  removeData,
  subscribeToPath,
  updateData,
  writeData,
} from './database';
