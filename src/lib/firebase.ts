import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { doc, getDocFromServer, getFirestore } from 'firebase/firestore';
import {
  deleteObject,
  getDownloadURL,
  getStorage,
  ref,
  uploadBytes,
  uploadBytesResumable,
} from 'firebase/storage';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const storage = getStorage(app);

export const BOOTSTRAPPED_ADMIN_EMAIL = 'ukvirk64@gmail.com';

export type AdminRole = 'super_admin' | 'admin' | 'content_editor' | 'admissions_editor';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration (client appears offline).');
    }
  }
}

export async function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  return signInWithPopup(auth, provider);
}

export async function signOutAdmin() {
  return firebaseSignOut(auth);
}

/** Strict URL validator to prevent javascript: or unsafe data: schemes */
export function isSafeHttpUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return !trimmed.startsWith('//');
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/** Safe external URL normalizer for href/src attributes */
export function sanitizeUrl(raw: string | undefined | null): string {
  if (!raw) return '';
  return isSafeHttpUrl(raw) ? raw.trim() : '';
}

/** Extract YouTube video ID from standard watch, share, or embed URLs or raw 11-char ID */
export function extractYouTubeId(input: string): string {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.hostname.includes('youtu.be')) {
      const candidate = url.pathname.replace('/', '').slice(0, 11);
      if (/^[a-zA-Z0-9_-]{11}$/.test(candidate)) return candidate;
    }
    const v = url.searchParams.get('v');
    if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
    const match = url.pathname.match(/\/embed\/([a-zA-Z0-9_-]{11})/);
    if (match?.[1]) return match[1];
  } catch {
    // invalid URL
  }
  return '';
}

export type UploadCategory = 'image' | 'pdf' | 'video' | 'any';

const ALLOWED_MIMES: Record<UploadCategory, string[]> = {
  image: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
  pdf: ['application/pdf'],
  video: ['video/mp4', 'video/webm'],
  any: ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'application/pdf', 'video/mp4', 'video/webm'],
};

const MAX_BYTES: Record<UploadCategory, number> = {
  image: 10 * 1024 * 1024, // 10 MB
  pdf: 25 * 1024 * 1024, // 25 MB
  video: 200 * 1024 * 1024, // 200 MB
  any: 200 * 1024 * 1024,
};

export function validateUploadFile(file: File, category: UploadCategory = 'any'): string | null {
  const allowed = ALLOWED_MIMES[category];
  if (file.type && !allowed.includes(file.type)) {
    return `Unsupported file type (${file.type}). Allowed: ${allowed.join(', ')}.`;
  }
  const maxBytes = MAX_BYTES[category];
  if (file.size > maxBytes) {
    const maxMb = Math.round(maxBytes / (1024 * 1024));
    return `File exceeds the ${maxMb} MB limit for ${category} uploads.`;
  }
  return null;
}

function formatBytesLabel(bytes: number): string {
  const sizeKb = bytes / 1024;
  return sizeKb >= 1024
    ? `${(sizeKb / 1024).toFixed(2)} MB`
    : `${Math.max(1, Math.round(sizeKb))} KB`;
}

/** Upload an asset to Firebase Storage and report progress (0-100) */
export async function uploadAssetWithProgress(
  file: File,
  folder: string,
  category: UploadCategory = 'any',
  onProgress?: (percent: number) => void
): Promise<{ downloadUrl: string; storagePath: string; fileSizeLabel: string }> {
  const validationErr = validateUploadFile(file, category);
  if (validationErr) {
    throw new Error(validationErr);
  }
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80);
  const storagePath = `${folder}/${Date.now()}_${safeName}`;
  const storageRef = ref(storage, storagePath);

  await new Promise<void>((resolve, reject) => {
    const task = uploadBytesResumable(storageRef, file, {
      contentType: file.type || undefined,
    });
    task.on(
      'state_changed',
      (snapshot) => {
        if (snapshot.totalBytes > 0 && onProgress) {
          onProgress(Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100));
        }
      },
      (err) => reject(err),
      () => resolve()
    );
  });

  const downloadUrl = await getDownloadURL(storageRef);
  return {
    downloadUrl,
    storagePath,
    fileSizeLabel: formatBytesLabel(file.size),
  };
}

/** Upload an image or PDF to Firebase Storage and return its download URL + path */
export async function uploadAssetToStorage(
  file: File,
  folder: string
): Promise<{ downloadUrl: string; storagePath: string; fileSizeLabel: string }> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80);
  const storagePath = `${folder}/${Date.now()}_${safeName}`;
  const storageRef = ref(storage, storagePath);
  await uploadBytes(storageRef, file, { contentType: file.type || undefined });
  const downloadUrl = await getDownloadURL(storageRef);
  return { downloadUrl, storagePath, fileSizeLabel: formatBytesLabel(file.size) };
}

export async function deleteAssetFromStorage(storagePath: string): Promise<void> {
  if (!storagePath) return;
  try {
    await deleteObject(ref(storage, storagePath));
  } catch {
    // Ignore missing object errors on cleanup
  }
}

export function formatStorageError(err: unknown): string {
  const msg = err instanceof Error ? err.message : String(err);
  if (
    msg.includes('storage/unauthorized') ||
    msg.includes('storage/bucket-not-found') ||
    msg.includes('storage/project-not-found') ||
    msg.includes('storage/unknown') ||
    msg.includes('does not exist') ||
    msg.includes('404') ||
    msg.includes('CORS') ||
    msg.includes('403')
  ) {
    return (
      'Firebase Cloud Storage bucket is not yet active (project bucket ecstatic-dogfish-tcf5x.firebasestorage.app returned not-found/unauthorized). ' +
      'To enable direct file uploads, open Firebase Console → Build → Storage → Get Started, then deploy Storage rules restricting writes to verified admins. ' +
      'In the meantime, you can paste a verified HTTPS URL directly below.'
    );
  }
  return `Upload failed: ${msg}`;
}
