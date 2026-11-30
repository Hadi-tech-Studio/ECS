// Question data cleared - awaiting new question bank upload
import { ReadingSection2, ReadingSection2Task } from '../types';

export interface Section2Seed {
  title: string;
  topic: string;
  sentences: string[];
  correctOrder: number[];
  explanation: string;
  urduExplanation: string;
}

export const SECTION_2_SEEDS: Section2Seed[] = [];

export function generateReadingSection2Pair(seenIds: Set<string>): { task1: ReadingSection2Task; task2: ReadingSection2Task } {
  // Question sources cleared - awaiting new question bank upload
  const emptyTask = (num: number): ReadingSection2Task => ({
    id: `empty-rs2-task-${num}`,
    taskNumber: num,
    title: `Task ${num}: Reading Section 2`,
    topic: '',
    correctOrder: [],
    sentences: [],
    explanation: '',
    urduExplanation: ''
  });
  return {
    task1: emptyTask(1),
    task2: emptyTask(2)
  };
}

export function generateSyntheticReadingSection2(seenIds: Set<string>): ReadingSection2 {
  // Question sources cleared - awaiting new question bank upload
  const pair = generateReadingSection2Pair(seenIds);
  return {
    id: `empty-rs2-${Date.now()}`,
    title: 'Reading Section 2: Text Cohesion',
    topic: '',
    correctOrder: [],
    sentences: [],
    explanation: '',
    urduExplanation: '',
    tasks: [pair.task1, pair.task2]
  };
}
