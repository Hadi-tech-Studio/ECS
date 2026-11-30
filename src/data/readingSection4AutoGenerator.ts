// Question data cleared - awaiting new question bank upload
import { ReadingSection4 } from '../types';

export interface Section4Seed {
  title: string;
  topic: string;
  introduction: string;
  headings: string[];
  paragraphs: Array<{
    id: string;
    paragraphNumber: number;
    text: string;
    correctHeadingIndex: number;
    explanation: string;
    urduExplanation: string;
  }>;
}

export const SECTION_4_SEEDS: Section4Seed[] = [];

export function generateSyntheticReadingSection4(seenIds: Set<string>): ReadingSection4 {
  // Question sources cleared - awaiting new question bank upload
  return {
    id: `empty-rs4-${Date.now()}`,
    title: 'Reading Section 4',
    topic: '',
    introduction: '',
    headings: [],
    paragraphs: []
  };
}
