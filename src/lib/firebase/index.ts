export {
  assertFirebaseConfig,
  firebaseConfig,
  isFirebaseConfigured,
  useFirebaseEmulators,
} from './config';

export { getFirebaseApp, getFirebaseAuth, getRealtimeDb } from './app';

export {
  getAuthErrorMessage,
  getCurrentUser,
  getUserProfile,
  getUserRole,
  onAuthChange,
  registerUserWithRole,
  requireRoles,
  signInWithEmail,
  signInWithGoogle,
  signOutUser,
  type RegisteredUserResult,
  type RequireRolesOptions,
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
