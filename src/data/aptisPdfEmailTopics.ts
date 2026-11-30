// Question data cleared - awaiting new question bank upload
import { WritingPart4, WritingScenario } from '../types';

export interface PdfEmailTopicMeta {
  number: number;
  type: 'formal' | 'informal';
  title: string;
  defaultRecipientOrFriend: string;
  contextNoticeSnippet: string;
}

export const PDF_FORMAL_EMAIL_TOPICS: Record<number, {
  number: number;
  title: string;
  entityName: string;
  recipientTitle: string;
  recipientName: string;
  contextNotice: string;
  formalPrompt: string;
  sampleAnswer: string;
  keyPoints: string[];
}> = {};

export const PDF_INFORMAL_EMAIL_TOPICS: Record<number, {
  number: number;
  title: string;
  friendName: string;
  scenarioDescription: string;
  informalPrompt: string;
  sampleAnswer: string;
  keyPoints: string[];
}> = {};

export function getSeenPdfEmailTopics(): number[] {
  return [];
}

export function markPdfEmailTopicSeen(topicNumber: number): void {}

export function resetSeenPdfEmailTopics(): void {}

export const PDF_TOPIC_PAIRS: { formalNum: number; informalNum: number }[] = [];

export function createPart4FromPdfTopics(formalNum: number, informalNum: number): WritingPart4 {
  return {
    id: `pdf-part4-f${formalNum}-inf${informalNum}`,
    clubName: '',
    contextNotice: '',
    taskA: { prompt: '', minWords: 0, maxWords: 0, sampleAnswer: '' },
    taskB: { prompt: '', minWords: 0, maxWords: 0, sampleAnswer: '' }
  };
}

export function selectFreshPdfPart4EmailTask(additionalSeenSet?: Set<string | number>): WritingPart4 {
  return {
    id: 'empty-w-part4',
    clubName: '',
    contextNotice: '',
    taskA: { prompt: '', minWords: 0, maxWords: 0, sampleAnswer: '' },
    taskB: { prompt: '', minWords: 0, maxWords: 0, sampleAnswer: '' }
  };
}

export function getAllPdfWritingScenarios(): WritingScenario[] {
  return [];
}

export function getRandomPdfWritingScenario(seenIds?: Set<string>): WritingScenario {
  return {
    id: 'empty-scenario',
    title: '',
    role: '',
    recipient: '',
    scenario: '',
    requiredWordCount: { min: 0, max: 0 },
    keyPoints: [],
    sampleModelAnswer: ''
  };
}
