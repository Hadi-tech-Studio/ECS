import { ExamSectionMode } from './ExamResultsView';

export interface StudentSectionHistory {
  core: number[];
  reading: number[];
  writing: number[];
  full: number[];
}

export const SECTION_TOTAL_TESTS: Record<ExamSectionMode, number> = {
  core: 30,
  reading: 30,
  writing: 35,
  full: 30
};

const CURRENT_STUDENT_KEY = 'ECS_CURRENT_STUDENT';
const HISTORY_PREFIX = 'ECS_STUDENT_HISTORY_';

export function normalizeStudentId(raw: string): string {
  return raw.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '_');
}

export function getCurrentStudentId(): string | null {
  try {
    const val = localStorage.getItem(CURRENT_STUDENT_KEY);
    return val && val.trim().length > 0 ? val.trim() : null;
  } catch {
    return null;
  }
}

export function loginStudent(rawId: string): string {
  const normalized = normalizeStudentId(rawId);
  if (!normalized) {
    throw new Error('Student ID cannot be empty.');
  }
  try {
    localStorage.setItem(CURRENT_STUDENT_KEY, normalized);
  } catch {
    // Ignore storage quota errors
  }
  return normalized;
}

export function logoutStudent(): void {
  try {
    // Only remove active session pointer; student history remains persisted
    localStorage.removeItem(CURRENT_STUDENT_KEY);
  } catch {
    // Ignore
  }
}

export function getStudentHistory(studentId: string): StudentSectionHistory {
  const normalized = normalizeStudentId(studentId);
  const empty: StudentSectionHistory = { core: [], reading: [], writing: [], full: [] };
  if (!normalized) return empty;

  try {
    const raw = localStorage.getItem(`${HISTORY_PREFIX}${normalized}`);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    return {
      core: Array.isArray(parsed.core) ? parsed.core : [],
      reading: Array.isArray(parsed.reading) ? parsed.reading : [],
      writing: Array.isArray(parsed.writing) ? parsed.writing : [],
      full: Array.isArray(parsed.full) ? parsed.full : []
    };
  } catch {
    return empty;
  }
}

export function setStudentHistoryCache(studentId: string, history: StudentSectionHistory): void {
  saveStudentHistory(studentId, history);
}

function saveStudentHistory(studentId: string, history: StudentSectionHistory): void {
  const normalized = normalizeStudentId(studentId);
  if (!normalized) return;
  try {
    localStorage.setItem(`${HISTORY_PREFIX}${normalized}`, JSON.stringify(history));
  } catch {
    // Ignore
  }
}

export interface RandomAssignmentResult {
  testNumber: number | null;
  usedCount: number;
  remainingCount: number;
  totalCount: number;
  exhausted: boolean;
}

/**
 * Selects a random unused test for the given student & section without repeating
 * any previously used test until all eligible tests are exhausted.
 */
export function pickRandomUnusedTest(
  studentId: string,
  mode: ExamSectionMode,
  rng: () => number = Math.random
): RandomAssignmentResult {
  const totalCount = SECTION_TOTAL_TESTS[mode];
  const history = getStudentHistory(studentId);
  const usedSet = new Set<number>(history[mode]);

  const eligible: number[] = [];
  for (let i = 1; i <= totalCount; i++) {
    if (!usedSet.has(i)) {
      eligible.push(i);
    }
  }

  if (eligible.length === 0) {
    return {
      testNumber: null,
      usedCount: usedSet.size,
      remainingCount: 0,
      totalCount,
      exhausted: true
    };
  }

  const randomIndex = Math.floor(rng() * eligible.length);
  const chosen = eligible[randomIndex];

  return {
    testNumber: chosen,
    usedCount: usedSet.size,
    remainingCount: eligible.length,
    totalCount,
    exhausted: false
  };
}

/**
 * Records a test number as used for the student in the given section.
 */
export function markTestUsed(studentId: string, mode: ExamSectionMode, testNumber: number): StudentSectionHistory {
  const history = getStudentHistory(studentId);
  if (!history[mode].includes(testNumber)) {
    history[mode] = [...history[mode], testNumber];
    saveStudentHistory(studentId, history);
  }
  return history;
}

/**
 * Resets a student's completed test cycle for a section when all tests are exhausted.
 */
export function resetSectionCycle(studentId: string, mode: ExamSectionMode): StudentSectionHistory {
  const history = getStudentHistory(studentId);
  history[mode] = [];
  saveStudentHistory(studentId, history);
  return history;
}
