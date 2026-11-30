import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp
} from 'firebase/firestore';
import { User } from 'firebase/auth';
import { db } from '../config/firebase';
import { StudentSectionHistory } from '../components/exam/studentTestHistory';

export interface StudentProfile {
  uid: string;
  email: string;
  displayName: string;
  provider: string;
  testHistory: StudentSectionHistory;
}

const EMPTY_HISTORY: StudentSectionHistory = {
  core: [],
  reading: [],
  writing: [],
  full: []
};

/**
 * Creates or updates the student's Firestore profile under `students/{uid}`.
 * Prevents duplicate or incomplete profiles and preserves existing test history.
 */
export async function ensureStudentProfile(
  user: User,
  overrideName?: string
): Promise<StudentProfile> {
  const fallbackName =
    overrideName?.trim() ||
    user.displayName?.trim() ||
    user.email?.split('@')[0] ||
    'Student';

  const providerId = user.providerData?.[0]?.providerId || 'password';

  if (!db) {
    return {
      uid: user.uid,
      email: user.email || '',
      displayName: fallbackName,
      provider: providerId,
      testHistory: { ...EMPTY_HISTORY }
    };
  }

  const ref = doc(db, 'students', user.uid);
  const snap = await getDoc(ref);

  if (snap.exists()) {
    const data = snap.data();
    const existingHistory: StudentSectionHistory = {
      core: Array.isArray(data.testHistory?.core) ? data.testHistory.core : [],
      reading: Array.isArray(data.testHistory?.reading) ? data.testHistory.reading : [],
      writing: Array.isArray(data.testHistory?.writing) ? data.testHistory.writing : [],
      full: Array.isArray(data.testHistory?.full) ? data.testHistory.full : []
    };
    const resolvedName =
      (typeof data.displayName === 'string' && data.displayName.trim()) || fallbackName;

    await updateDoc(ref, {
      email: user.email || data.email || '',
      displayName: resolvedName,
      lastLoginAt: serverTimestamp()
    });

    return {
      uid: user.uid,
      email: user.email || data.email || '',
      displayName: resolvedName,
      provider: data.provider || providerId,
      testHistory: existingHistory
    };
  }

  const newProfile: StudentProfile = {
    uid: user.uid,
    email: user.email || '',
    displayName: fallbackName,
    provider: providerId,
    testHistory: { ...EMPTY_HISTORY }
  };

  await setDoc(ref, {
    ...newProfile,
    createdAt: serverTimestamp(),
    lastLoginAt: serverTimestamp()
  });

  return newProfile;
}

/**
 * Fetches the authenticated student's test history from Firestore (`students/{uid}`).
 */
export async function fetchStudentHistoryFromFirestore(
  uid: string
): Promise<StudentSectionHistory> {
  if (!db || !uid) return { ...EMPTY_HISTORY };
  const ref = doc(db, 'students', uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) return { ...EMPTY_HISTORY };
  const data = snap.data();
  return {
    core: Array.isArray(data.testHistory?.core) ? data.testHistory.core : [],
    reading: Array.isArray(data.testHistory?.reading) ? data.testHistory.reading : [],
    writing: Array.isArray(data.testHistory?.writing) ? data.testHistory.writing : [],
    full: Array.isArray(data.testHistory?.full) ? data.testHistory.full : []
  };
}

/**
 * Persists the authenticated student's random test assignment / completed history
 * to Firestore (`students/{uid}`).
 */
export async function saveStudentHistoryToFirestore(
  uid: string,
  history: StudentSectionHistory
): Promise<void> {
  if (!db || !uid) return;
  const ref = doc(db, 'students', uid);
  await setDoc(
    ref,
    {
      testHistory: {
        core: history.core,
        reading: history.reading,
        writing: history.writing
      },
      updatedAt: serverTimestamp()
    },
    { merge: true }
  );
}
