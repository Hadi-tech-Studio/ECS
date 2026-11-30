// Question data cleared - awaiting new question bank upload
import { ReadingSection3 } from '../types';

export function generateSyntheticReadingSection3(seenIds: Set<string>): ReadingSection3 {
  // Question sources cleared - awaiting new question bank upload
  return {
    id: `empty-rs3-${Date.now()}`,
    title: 'Reading Section 3',
    topic: '',
    people: [],
    questions: []
  };
}
