// Question data cleared - awaiting new question bank upload
import { ReadingSection1 } from '../types';

export function generateSyntheticReadingSection1(seenIds: Set<string>): ReadingSection1 {
  // Question sources cleared - awaiting new question bank upload
  return {
    id: `empty-rs1-${Date.now()}`,
    title: 'Reading Section 1',
    introduction: '',
    paragraphs: [],
    explanations: {}
  };
}
