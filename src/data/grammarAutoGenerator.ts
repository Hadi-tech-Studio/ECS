// Question data cleared - awaiting new question bank upload
import { GrammarQuestion } from '../types';

export function generateSyntheticGrammarMCQ(
  category: string,
  difficulty: 'Easy' | 'Medium' | 'Hard',
  seenBaseKeys: Set<string>
): GrammarQuestion {
  // Question sources cleared - awaiting new question bank upload
  return {
    id: `empty-g-${Date.now()}`,
    category,
    difficulty,
    question: '',
    options: [],
    correctIndex: 0,
    englishExplanation: '',
    urduExplanation: ''
  };
}
