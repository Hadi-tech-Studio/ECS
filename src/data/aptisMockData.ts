// Question data cleared - awaiting new question bank upload
import { AptisTestSet, MarkingScaleLevel } from '../types';

export const APTIS_MARKING_SCALES: MarkingScaleLevel[] = [
  {
    band: 'C (C1/C2)',
    numericScore: '43 - 50',
    grammarDescription: 'Shows consistent and accurate control of complex grammatical structures. Errors are rare and difficult to spot.',
    vocabularyDescription: 'Broad range of sophisticated vocabulary, idioms, and collocations used naturally and with precision in context.',
    readingDescription: 'Understands with ease virtually all forms of written English, including abstract, structurally complex, or highly colloquial texts.',
    writingDescription: 'Can produce clear, smoothly flowing, complex texts in an appropriate and effective style, logical structure, and perfect tone register.'
  },
  {
    band: 'B2',
    numericScore: '35 - 42',
    grammarDescription: 'Good grammatical control. Occasional slips or non-systematic errors and minor flaws in sentence structure may occur.',
    vocabularyDescription: 'Good range of vocabulary for general and professional topics. Can vary phrasing to avoid frequent repetition.',
    readingDescription: 'Can read with a large degree of independence, adapting style and speed of reading to different texts and purposes.',
    writingDescription: 'Can write clear, detailed texts on a variety of subjects, synthesising and evaluating information and arguments. Clear distinction between formal and informal register.'
  },
  {
    band: 'B1',
    numericScore: '26 - 34',
    grammarDescription: 'Uses reasonably accurately a repertoire of frequently used routines and patterns associated with more predictable situations.',
    vocabularyDescription: 'Sufficient vocabulary to express themselves with some circumlocutions on topics such as family, hobbies, work, travel and current events.',
    readingDescription: 'Can read straightforward factual texts on subjects related to their field of interest with a satisfactory level of comprehension.',
    writingDescription: 'Can write straightforward connected texts on a range of familiar subjects within their field of interest by linking a series of shorter discrete elements.'
  },
  {
    band: 'A2',
    numericScore: '16 - 25',
    grammarDescription: 'Uses some simple structures correctly, but still systematically makes basic mistakes (e.g. confuses tenses and forgets to agree).',
    vocabularyDescription: 'Sufficient vocabulary for the expression of basic communicative needs and simple everyday survival tasks.',
    readingDescription: 'Can understand short, simple texts on familiar matters of a concrete type which consist of high frequency everyday or job-related language.',
    writingDescription: 'Can write a series of simple phrases and sentences linked with simple connectors like "and", "but" and "because".'
  },
  {
    band: 'A1',
    numericScore: '0 - 15',
    grammarDescription: 'Shows only limited control of a few simple grammatical structures and sentence patterns in a memorised repertoire.',
    vocabularyDescription: 'Has a very basic vocabulary repertoire of isolated words and phrases related to particular concrete situations.',
    readingDescription: 'Can understand very short, simple texts, for example on notices and posters or in small catalogues.',
    writingDescription: 'Can give information about personal details in writing (e.g. nationality, address, age) using simple isolated words and phrases.'
  }
];

export const APTIS_TEST_SET_1: AptisTestSet = {
  id: 'set-1',
  title: 'Aptis Practice Test 01',
  description: 'Awaiting new question bank upload.',
  core: {
    grammarQuestions: [],
    vocabWordMatching: [],
    vocabDefinitions: [],
    vocabCollocations: [],
    vocabSentenceCompletion: [],
    vocabContextMatching: []
  },
  reading: {
    section1: {
      id: 'empty-rs1',
      title: 'Reading Section 1',
      introduction: '',
      paragraphs: [],
      explanations: {}
    },
    section2: {
      id: 'empty-rs2',
      title: 'Reading Section 2',
      topic: '',
      correctOrder: [],
      sentences: [],
      explanation: '',
      urduExplanation: ''
    },
    section3: {
      id: 'empty-rs3',
      title: 'Reading Section 3',
      topic: '',
      people: [],
      questions: []
    },
    section4: {
      id: 'empty-rs4',
      title: 'Reading Section 4',
      topic: '',
      introduction: '',
      headings: [],
      paragraphs: []
    }
  },
  writing: {
    themeName: '',
    part1: {
      id: 'empty-wp1',
      context: '',
      questions: []
    },
    part2: {
      id: 'empty-wp2',
      formName: '',
      prompt: '',
      minWords: 0,
      maxWords: 0,
      sampleAnswer: ''
    },
    part3: {
      id: 'empty-wp3',
      clubName: '',
      context: '',
      memberChats: []
    },
    part4: {
      id: 'empty-wp4',
      clubName: '',
      contextNotice: '',
      taskA: {
        prompt: '',
        minWords: 0,
        maxWords: 0,
        sampleAnswer: ''
      },
      taskB: {
        prompt: '',
        minWords: 0,
        maxWords: 0,
        sampleAnswer: ''
      }
    }
  }
};

export const APTIS_TEST_SET_2: AptisTestSet = {
  ...APTIS_TEST_SET_1,
  id: 'set-2',
  title: 'Aptis Practice Test 02'
};

export const ALL_APTIS_TEST_SETS: AptisTestSet[] = [];
