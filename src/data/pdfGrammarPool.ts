// ============================================================================
// pdfGrammarPool.ts
// Official Grammar Question Pool for ICAP ECS Exam System
// Sourced 100% strictly from the imported Grammar Question Bank (750 MCQs, Tests 1-30).
// Preserves all original questions, options, correct answers, and explanations.
// Strictly NO additional or synthetic questions are generated.
// ============================================================================

import { GrammarQuestion } from '../types';
import { 
  GRAMMAR_QUESTION_BANK, 
  GrammarQuestionBankItem,
  TOTAL_GRAMMAR_QUESTIONS 
} from './grammarQuestionBank';

export interface PdfGrammarItem extends GrammarQuestionBankItem {}

export const PDF_GRAMMAR_POOL: PdfGrammarItem[] = GRAMMAR_QUESTION_BANK;

export const PDF_GRAMMAR_BY_CATEGORY: Record<string, PdfGrammarItem[]> = {};

for (const item of PDF_GRAMMAR_POOL) {
  if (!PDF_GRAMMAR_BY_CATEGORY[item.category]) {
    PDF_GRAMMAR_BY_CATEGORY[item.category] = [];
  }
  PDF_GRAMMAR_BY_CATEGORY[item.category].push(item);
}

export interface TopicRequirement {
  category: string;
  count: number;
}

export const OFFICIAL_GRAMMAR_DISTRIBUTION: TopicRequirement[] = [
  { category: 'Tenses', count: 4 },
  { category: 'Present simple', count: 3 },
  { category: 'Conditionals', count: 3 },
  { category: 'Verb patterns', count: 3 },
  { category: 'Relative clauses', count: 2 },
  { category: 'Prepositions', count: 2 },
  { category: 'Modals', count: 2 },
  { category: 'Passive voice', count: 2 },
  { category: 'Inversion', count: 2 },
  { category: 'Superlatives', count: 2 },
];

const SEEN_PDF_IDS_KEY = 'icap_seen_pdf_grammar_ids';
const SEEN_PDF_BASE_KEYS = 'icap_seen_pdf_base_keys';

export function getSeenPdfGrammarIds(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = localStorage.getItem(SEEN_PDF_IDS_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

export function getSeenPdfBaseKeys(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = localStorage.getItem(SEEN_PDF_BASE_KEYS);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

export function markPdfGrammarSeen(ids: string[], baseKeys: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    const existingIds = getSeenPdfGrammarIds();
    ids.forEach(id => existingIds.add(id));
    const idArr = Array.from(existingIds);
    if (idArr.length > 50000) {
      idArr.splice(0, idArr.length - 40000);
    }
    localStorage.setItem(SEEN_PDF_IDS_KEY, JSON.stringify(idArr));

    const existingBase = getSeenPdfBaseKeys();
    baseKeys.forEach(k => existingBase.add(k));
    const baseArr = Array.from(existingBase);
    if (baseArr.length > 50000) {
      baseArr.splice(0, baseArr.length - 40000);
    }
    localStorage.setItem(SEEN_PDF_BASE_KEYS, JSON.stringify(baseArr));
  } catch {}
}

/**
 * Selects exactly 25 Grammar MCQs strictly from the imported official question bank.
 * Preserves original questions and options without generating any synthetic questions.
 */
export function select25GrammarQuestionsFromPdf(
  seenIds: Set<string> = getSeenPdfGrammarIds(),
  seenBaseKeys: Set<string> = getSeenPdfBaseKeys()
): GrammarQuestion[] {
  if (PDF_GRAMMAR_POOL.length === 0) return [];

  // Group into tests of 25 (Tests 1 - 30)
  const availableTests: number[] = [];
  for (let t = 1; t <= 30; t++) {
    const testItems = PDF_GRAMMAR_POOL.filter(q => q.testNumber === t);
    if (testItems.length === 25) {
      const unseenCount = testItems.filter(q => !seenIds.has(q.id)).length;
      if (unseenCount > 15) {
        availableTests.push(t);
      }
    }
  }

  // Pick an unseen test, or fall back to any random test from 1 to 30
  let chosenTestNum = availableTests.length > 0 
    ? availableTests[Math.floor(Math.random() * availableTests.length)]
    : Math.floor(Math.random() * 30) + 1;

  const chosenTest = PDF_GRAMMAR_POOL.filter(q => q.testNumber === chosenTestNum);
  const selected = (chosenTest.length === 25 ? chosenTest : PDF_GRAMMAR_POOL.slice(0, 25)).map(item => ({
    id: item.id,
    category: item.category,
    difficulty: item.difficulty,
    question: cleanArtifacts(item.question),
    options: item.options.map(opt => cleanArtifacts(opt)),
    correctIndex: item.correctIndex,
    englishExplanation: item.englishExplanation,
    urduExplanation: item.urduExplanation
  }));

  markPdfGrammarSeen(
    selected.map(s => s.id),
    selected.map(s => s.question.toLowerCase().replace(/[^a-z0-9]/g, ''))
  );

  return selected;
}

export function cleanArtifacts(text: string): string {
  if (!text) return '';
  return text
    .replace(/```[a-z]*\n?/gi, '')
    .replace(/\*\*/g, '')
    .replace(/#{1,6}\s/g, '')
    .trim();
}
