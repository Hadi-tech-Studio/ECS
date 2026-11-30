// Question data cleared - awaiting new question bank upload
import { AptisWritingModule, WritingPart4 } from '../types';

export function generateSyntheticWritingModule(seenThemes: Set<string>): AptisWritingModule {
  // Question sources cleared - awaiting new question bank upload
  return {
    themeName: '',
    part1: {
      id: `empty-wp1-${Date.now()}`,
      context: '',
      questions: []
    },
    part2: {
      id: `empty-wp2-${Date.now()}`,
      formName: '',
      prompt: '',
      minWords: 0,
      maxWords: 0,
      sampleAnswer: ''
    },
    part3: {
      id: `empty-wp3-${Date.now()}`,
      clubName: '',
      context: '',
      memberChats: []
    },
    part4: {
      id: `empty-wp4-${Date.now()}`,
      clubName: '',
      contextNotice: '',
      taskA: { prompt: '', minWords: 0, maxWords: 0, sampleAnswer: '' },
      taskB: { prompt: '', minWords: 0, maxWords: 0, sampleAnswer: '' }
    }
  };
}

export function generateSyntheticPart4EmailTask(seenIds: Set<string>): WritingPart4 {
  // Question sources cleared - awaiting new question bank upload
  return {
    id: `empty-wp4-${Date.now()}`,
    clubName: '',
    contextNotice: '',
    taskA: { prompt: '', minWords: 0, maxWords: 0, sampleAnswer: '' },
    taskB: { prompt: '', minWords: 0, maxWords: 0, sampleAnswer: '' }
  };
}
