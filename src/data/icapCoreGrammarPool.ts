// Question data cleared - awaiting new question bank upload
import { GrammarQuestion } from '../types';

export const ICAP_CORE_CATEGORIES = [
  'Verbs',
  'Parts of Speech',
  'Tenses',
  'Articles',
  'Collocations',
  'Inversions',
  'Subjunctive',
  'Synonyms',
  'Antonyms',
  'Modal Conditionals',
  'Active / Passive',
  'Relative Clauses'
] as const;

export type IcapCoreCategory = typeof ICAP_CORE_CATEGORIES[number];

export const ICAP_ECS_CURATED_GRAMMAR_POOL: GrammarQuestion[] = [];
