import {
  get,
  onValue,
  push,
  ref,
  remove,
  set,
  update,
  type DatabaseReference,
  type Unsubscribe,
} from 'firebase/database';
import { getRealtimeDb } from './app';

export function getDbRef(path: string): DatabaseReference {
  return ref(getRealtimeDb(), path);
}

export async function readData<T>(path: string): Promise<T | null> {
  const snapshot = await get(getDbRef(path));
  return snapshot.exists() ? (snapshot.val() as T) : null;
}

export function writeData<T>(path: string, value: T): Promise<void> {
  return set(getDbRef(path), value);
}

export function updateData(path: string, values: Record<string, unknown>): Promise<void> {
  return update(getDbRef(path), values);
}

export async function pushData<T>(path: string, value: T): Promise<string | null> {
  const newRef = push(getDbRef(path));
  await set(newRef, value);
  return newRef.key;
}

export function removeData(path: string): Promise<void> {
  return remove(getDbRef(path));
}

export function subscribeToPath<T>(
  path: string,
  onData: (data: T | null) => void,
  onError?: (error: Error) => void,
): Unsubscribe {
  return onValue(
    getDbRef(path),
    (snapshot) => {
      onData(snapshot.exists() ? (snapshot.val() as T) : null);
    },
    onError,
  );
}
