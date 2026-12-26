import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  doc,
  addDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { getAuth, signInAnonymously, onAuthStateChanged, User } from 'firebase/auth';
import firebaseConfigData from '../../firebase-applet-config.json';

const firebaseConfig = {
  apiKey: firebaseConfigData.apiKey,
  authDomain: firebaseConfigData.authDomain,
  projectId: firebaseConfigData.projectId,
  storageBucket: firebaseConfigData.storageBucket,
  messagingSenderId: firebaseConfigData.messagingSenderId,
  appId: firebaseConfigData.appId,
};

// Initialize Firebase App
export const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Firestore with custom database ID
export const db = getFirestore(app, firebaseConfigData.firestoreDatabaseId || '(default)');

// Initialize Auth
export const auth = getAuth(app);

// Single-flight anonymous auth helper (unsubscribes cleanly, no listener leaks)
let currentUser: User | null = null;
let pendingAuth: Promise<User | null> | null = null;

export const initAuth = (): Promise<User | null> => {
  if (currentUser) {
    return Promise.resolve(currentUser);
  }
  if (auth.currentUser) {
    currentUser = auth.currentUser;
    return Promise.resolve(currentUser);
  }
  if (pendingAuth) {
    return pendingAuth;
  }

  pendingAuth = new Promise<User | null>((resolve) => {
    let settled = false;
    const finish = (user: User | null) => {
      if (settled) return;
      settled = true;
      currentUser = user;
      pendingAuth = null;
      resolve(user);
    };

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      unsubscribe();
      if (user) {
        finish(user);
        return;
      }
      try {
        const cred = await signInAnonymously(auth);
        finish(cred.user);
      } catch (error) {
        console.warn('Firebase anonymous auth unavailable:', error);
        finish(null);
      }
    });
  });

  return pendingAuth;
};

export interface InquiryMessage {
  id?: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt?: Timestamp | Date | unknown;
  status: 'new';
  userId?: string;
}

export interface VisitorEndorsement {
  id?: string;
  name: string;
  role: string;
  relationship: string;
  note: string;
  rating: number;
  createdAt?: Timestamp | Date | unknown;
}

export interface PersistentProfile {
  avatarUrl?: string;
  name?: string;
  title?: string;
  bio?: string;
  summary?: string;
  phone?: string;
  email?: string;
  location?: string;
  status?: string;
  updatedAt?: Timestamp | Date | unknown;
}

/**
 * Subscribe to read-only profile updates from Firestore
 */
export function subscribeToProfile(callback: (profile: PersistentProfile | null) => void) {
  const profileDocRef = doc(db, 'profile', 'main');

  return onSnapshot(
    profileDocRef,
    (snapshot) => {
      if (snapshot.exists()) {
        callback(snapshot.data() as PersistentProfile);
      } else {
        callback(null);
      }
    },
    (error) => {
      console.warn('Firestore profile listener unavailable:', error.message);
    }
  );
}

/**
 * Submit contact inquiry to Firestore (schema matches firestore.rules allowlist)
 */
export async function sendInquiryToFirestore(
  data: Omit<InquiryMessage, 'status' | 'createdAt' | 'id' | 'userId'>
) {
  const user = await initAuth();
  const inquiriesRef = collection(db, 'inquiries');
  const docRef = await addDoc(inquiriesRef, {
    name: data.name.trim().slice(0, 80),
    email: data.email.trim().slice(0, 120),
    topic: data.topic.trim().slice(0, 80),
    message: data.message.trim().slice(0, 1500),
    userId: user?.uid || 'anonymous',
    status: 'new',
    createdAt: serverTimestamp(),
  });

  return { success: true, id: docRef.id };
}

/**
 * Submit an endorsement/recommendation to Firestore (schema matches firestore.rules allowlist)
 */
export async function addVisitorEndorsement(
  data: Omit<VisitorEndorsement, 'createdAt' | 'id'>
) {
  const user = await initAuth();
  const endorsementsRef = collection(db, 'endorsements');
  const safeRating = Math.min(5, Math.max(1, Math.round(Number(data.rating) || 5)));

  const docRef = await addDoc(endorsementsRef, {
    name: data.name.trim().slice(0, 80),
    role: (data.role.trim() || 'Tech Collaborator').slice(0, 100),
    relationship: (data.relationship.trim() || 'Colleague / Collaborator').slice(0, 60),
    note: data.note.trim().slice(0, 800),
    rating: safeRating,
    userId: user?.uid || 'anonymous',
    createdAt: serverTimestamp(),
  });

  return { success: true, id: docRef.id };
}

/**
 * Subscribe to real-time visitor endorsements
 */
export function subscribeToEndorsements(
  callback: (items: VisitorEndorsement[]) => void,
  onError?: (error: Error) => void
) {
  const endorsementsRef = collection(db, 'endorsements');
  const q = query(endorsementsRef, orderBy('createdAt', 'desc'), limit(20));

  return onSnapshot(
    q,
    (snapshot) => {
      const items: VisitorEndorsement[] = [];
      snapshot.forEach((snapDoc) => {
        items.push({ id: snapDoc.id, ...(snapDoc.data() as Omit<VisitorEndorsement, 'id'>) });
      });
      callback(items);
    },
    (error) => {
      console.warn('Firestore endorsements listener unavailable:', error.message);
      onError?.(error);
    }
  );
}
