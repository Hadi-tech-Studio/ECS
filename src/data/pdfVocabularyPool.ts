/**
 * Official ICAP ECS Vocabulary Pool
 * Built directly from the uploaded Vocabulary Question Bank (750 questions across 30 tests)
 */
import { VocabWordMatchItem, VocabDefinitionItem, VocabCollocationItem } from '../types';
import { 
  VOCABULARY_QUESTION_BANK, 
  VocabularyQuestionItem, 
  getVocabularyQuestionsByTest,
  TOTAL_VOCABULARY_QUESTIONS 
} from './vocabularyQuestionBank';

export { TOTAL_VOCABULARY_QUESTIONS };

export interface RawPdfVocabQuestion {
  id: string;
  num: number;
  category: 'Word Definition' | 'Word Usage' | 'Word Combination' | 'Word Matching';
  difficulty: 'Easy' | 'Moderate' | 'Difficult';
  text: string;
  options: string[];
  correctLetter: string;
  correctIndex: number;
  correctAnswer: string;
}

export interface PdfVocabularyPoolData {
  defQuestions: RawPdfVocabQuestion[];
  usageQuestions: RawPdfVocabQuestion[];
  collocQuestions: RawPdfVocabQuestion[];
  matchQuestions: RawPdfVocabQuestion[];
}

// Convert items to RawPdfVocabQuestion for any legacy consumers
export const PDF_VOCABULARY_1000: PdfVocabularyPoolData = {
  defQuestions: VOCABULARY_QUESTION_BANK.filter(q => q.taskType === 'definition-matching').map((q, i) => ({
    id: q.id,
    num: i + 1,
    category: 'Word Definition',
    difficulty: q.difficulty === 'Challenging' ? 'Difficult' : q.difficulty,
    text: q.prompt,
    options: q.options,
    correctLetter: String.fromCharCode(65 + q.correctIndex),
    correctIndex: q.correctIndex,
    correctAnswer: q.correctAnswer
  })),
  usageQuestions: VOCABULARY_QUESTION_BANK.filter(q => q.taskType === 'sentence-completion').map((q, i) => ({
    id: q.id,
    num: i + 1,
    category: 'Word Usage',
    difficulty: q.difficulty === 'Challenging' ? 'Difficult' : q.difficulty,
    text: q.prompt,
    options: q.options,
    correctLetter: String.fromCharCode(65 + q.correctIndex),
    correctIndex: q.correctIndex,
    correctAnswer: q.correctAnswer
  })),
  collocQuestions: VOCABULARY_QUESTION_BANK.filter(q => q.taskType === 'collocation-matching').map((q, i) => ({
    id: q.id,
    num: i + 1,
    category: 'Word Combination',
    difficulty: q.difficulty === 'Challenging' ? 'Difficult' : q.difficulty,
    text: q.prompt,
    options: q.options,
    correctLetter: String.fromCharCode(65 + q.correctIndex),
    correctIndex: q.correctIndex,
    correctAnswer: q.correctAnswer
  })),
  matchQuestions: VOCABULARY_QUESTION_BANK.filter(q => q.taskType === 'synonym-matching').map((q, i) => ({
    id: q.id,
    num: i + 1,
    category: 'Word Matching',
    difficulty: q.difficulty === 'Challenging' ? 'Difficult' : q.difficulty,
    text: q.prompt,
    options: q.options,
    correctLetter: String.fromCharCode(65 + q.correctIndex),
    correctIndex: q.correctIndex,
    correctAnswer: q.correctAnswer
  }))
};

export const SEEN_PDF_VOCAB_STORAGE_KEY = 'icap_seen_pdf_vocab_test_numbers';

export function getSeenPdfVocabTestNumbers(): Set<number> {
  if (typeof window === 'undefined') return new Set<number>();
  try {
    const raw = localStorage.getItem(SEEN_PDF_VOCAB_STORAGE_KEY);
    if (!raw) return new Set<number>();
    const parsed = JSON.parse(raw);
    return new Set<number>(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set<number>();
  }
}

export function saveSeenPdfVocabTestNumbers(seenSet: Set<number>): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SEEN_PDF_VOCAB_STORAGE_KEY, JSON.stringify(Array.from(seenSet)));
  } catch {}
}

export function getSeenPdfVocabIds(): Set<string> {
  const testNums = getSeenPdfVocabTestNumbers();
  const seenIds = new Set<string>();
  for (const t of testNums) {
    const items = getVocabularyQuestionsByTest(t);
    for (const item of items) {
      seenIds.add(item.id);
    }
  }
  return seenIds;
}

export function saveSeenPdfVocabIds(seenSet: Set<string>): void {}

export function clearSeenPdfVocabIds(): void {
  if (typeof window !== 'undefined') {
    try {
      localStorage.removeItem(SEEN_PDF_VOCAB_STORAGE_KEY);
    } catch {}
  }
}

export function clearAllVocabSeenSets(): void {
  clearSeenPdfVocabIds();
}

export interface SelectedOfficialVocabulary {
  vocabWordMatching: VocabWordMatchItem[];
  vocabDefinitions: VocabDefinitionItem[];
  vocabCollocations: VocabCollocationItem[];
  vocabSentenceCompletion: VocabCollocationItem[];
  vocabContextMatching: VocabWordMatchItem[];
}

/**
 * Selects 25 vocabulary questions across the 5 official tasks from the 750 authentic questions.
 * Rotates through all 30 tests to avoid repeating tests for the student.
 */
export function selectOfficialPdfVocabulary(): SelectedOfficialVocabulary {
  const seenTests = getSeenPdfVocabTestNumbers();
  const availableTests: number[] = [];

  for (let t = 1; t <= 30; t++) {
    if (!seenTests.has(t)) {
      availableTests.push(t);
    }
  }

  let chosenTestNum: number;
  if (availableTests.length === 0) {
    // All 30 tests have been completed, cycle back
    chosenTestNum = Math.floor(Math.random() * 30) + 1;
    saveSeenPdfVocabTestNumbers(new Set([chosenTestNum]));
  } else {
    // Pick an unseen test randomly
    const idx = Math.floor(Math.random() * availableTests.length);
    chosenTestNum = availableTests[idx];
    seenTests.add(chosenTestNum);
    saveSeenPdfVocabTestNumbers(seenTests);
  }

  const testItems = getVocabularyQuestionsByTest(chosenTestNum);

  // Task 1 (Q 1 - 5): Synonyms
  const t1Items = testItems.filter(q => q.taskType === 'synonym-matching');
  const vocabWordMatching: VocabWordMatchItem[] = t1Items.map(q => ({
    id: q.id,
    targetWord: q.prompt,
    correctMatch: q.correctAnswer,
    options: [...q.options],
    explanation: q.explanation,
    urduExplanation: q.urduExplanation
  }));

  // Task 2 (Q 6 - 10): Definitions
  const t2Items = testItems.filter(q => q.taskType === 'definition-matching');
  const vocabDefinitions: VocabDefinitionItem[] = t2Items.map(q => ({
    id: q.id,
    definition: q.prompt,
    correctWord: q.correctAnswer,
    options: [...q.options],
    explanation: q.explanation,
    urduExplanation: q.urduExplanation
  }));

  // Task 4 in PDF (Q 16 - 20) -> Task 3 in Exam Engine: Collocations
  const t4Items = testItems.filter(q => q.taskType === 'collocation-matching');
  const vocabCollocations: VocabCollocationItem[] = t4Items.map(q => ({
    id: q.id,
    sentence: q.prompt,
    options: [...q.options],
    correctIndex: q.correctIndex,
    explanation: q.explanation,
    urduExplanation: q.urduExplanation
  }));

  // Task 5 in PDF (Q 21 - 25) -> Task 4 in Exam Engine: Sentence completion
  const t5Items = testItems.filter(q => q.taskType === 'sentence-completion');
  const vocabSentenceCompletion: VocabCollocationItem[] = t5Items.map(q => ({
    id: q.id,
    sentence: q.prompt,
    options: [...q.options],
    correctIndex: q.correctIndex,
    explanation: q.explanation,
    urduExplanation: q.urduExplanation
  }));

  // Task 3 in PDF (Q 11 - 15) -> Task 5 in Exam Engine: Meaning in context
  const t3Items = testItems.filter(q => q.taskType === 'meaning-in-context');
  const vocabContextMatching: VocabWordMatchItem[] = t3Items.map(q => ({
    id: q.id,
    targetWord: q.prompt,
    correctMatch: q.correctAnswer,
    options: [...q.options],
    explanation: q.explanation,
    urduExplanation: q.urduExplanation
  }));

  return {
    vocabWordMatching,
    vocabDefinitions,
    vocabCollocations,
    vocabSentenceCompletion,
    vocabContextMatching
  };
}
