// Question data cleared - awaiting new question bank upload
import { 
  GrammarQuestion, 
  ReadingSection1, 
  AptisWritingModule,
  WritingPart4
} from '../types';

export async function generateAiGrammarQuestions(
  count: number = 10,
  topics: string[] = []
): Promise<GrammarQuestion[]> {
  // Question sources cleared - awaiting new question bank upload
  return [];
}

export async function generateAiReadingSection1(): Promise<ReadingSection1 | null> {
  // Question sources cleared - awaiting new question bank upload
  return null;
}

export async function generateAiWritingModule(): Promise<AptisWritingModule | null> {
  // Question sources cleared - awaiting new question bank upload
  return null;
}

export async function generateAiWritingPart4(
  customTheme?: string
): Promise<WritingPart4 | null> {
  // Question sources cleared - awaiting new question bank upload
  return null;
}
