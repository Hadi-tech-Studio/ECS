/**
 * writingFeedback.ts
 * Comprehensive writing evaluation and mistake detection engine for ICAP ECS and Aptis Writing.
 * Detects every mistake including grammar, spelling, word choice, sentence structure,
 * punctuation, clarity, and tone/register.
 * Compares student responses with benchmark suggested answers, providing itemized corrections
 * with explanations in English and Urdu, and improved full model answers.
 */

import { callGeminiAPI, callGeminiStrict } from './api-handler';

export type WritingMistakeType = 
  | 'grammar' 
  | 'spelling' 
  | 'punctuation' 
  | 'word_choice' 
  | 'sentence_structure' 
  | 'clarity' 
  | 'tone'
  | 'capitalization'
  | 'subject_verb_agreement'
  | 'formatting';

export interface WritingMistake {
  id: string;
  original: string; // The exact snippet with error (what is wrong)
  replacement: string; // Corrected replacement snippet (corrected version)
  type: WritingMistakeType;
  categoryLabel?: string; // Specific category e.g. "Grammar – Subject-Verb Agreement"
  explanation: string; // Brief rule-specific reason why it is wrong
  urduExplanation?: string;
  startIndex: number;
  endIndex: number;
}

export type CefrGrade = 'A0' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export type WritingTaskType = 'part1' | 'part2' | 'part3' | 'part4A' | 'part4B' | 'general';

export const TASK_MAX_MARKS: Record<WritingTaskType, number> = {
  part1: 10,
  part2: 10,
  part3: 15,
  part4A: 6,
  part4B: 9,
  general: 100
};

export interface CriterionBreakdownItem {
  key: 'taskAchievement' | 'grammar' | 'vocabulary' | 'cohesion' | 'mechanics' | 'toneFormat';
  label: string;
  weight: number;
  percentage: number;
  awardedMarks: number;
  maxMarks: number;
  reason: string;
}

export interface WritingFeedbackResult {
  originalText: string;
  mistakes: WritingMistake[];
  correctedVersion?: string;
  improvedFullAnswer: string;
  benchmarkModelAnswer?: string;
  benchmarkComparisonNotes?: string;
  score: number; // 0-100
  taskMarksAwarded?: number;
  taskMaxMarks?: number;
  criterionBreakdown?: CriterionBreakdownItem[];
  cefrGrade?: CefrGrade;
  bandRating: string;
  toneRegister: 'Formal' | 'Informal' | 'Mixed';
  grammarScore: number;
  vocabularyScore: number;
  cohesionScore: number;
  taskAchievementScore?: number;
  mechanicsScore?: number;
  toneFormatScore?: number;
  wordCount?: number;
  wordCountStatus?: 'empty' | 'too_short' | 'valid' | 'too_long';
  requiredWordLimitLabel?: string;
  validationIssues?: string[];
  grammarSyntaxReview?: string;
  vocabularyReview?: string;
  spellingPunctuationReview?: string;
  cohesionOrganizationReview?: string;
  topicRelevanceReview?: string;
  weaknessAreas?: string[];
  strengths?: string[];
  improvementSuggestions?: string[];
  verificationPassed?: boolean;
  usedAiFallback?: boolean;
  summaryFeedback: string;
  urduSummary?: string;
}

export function scoreToCefrGrade(score: number): CefrGrade {
  if (score < 10) return 'A0';
  if (score < 30) return 'A1';
  if (score < 52) return 'A2';
  if (score < 72) return 'B1';
  if (score < 88) return 'B2';
  return 'C1';
}

export function computeRubricMarks(
  taskType: WritingTaskType,
  scores: {
    taskAchievement: number;
    grammar: number;
    vocabulary: number;
    cohesion: number;
    mechanics: number;
    toneFormat: number;
  },
  reasons: Partial<Record<'taskAchievement' | 'grammar' | 'vocabulary' | 'cohesion' | 'mechanics' | 'toneFormat', string>>,
  stage1MaxAllowed: number,
  aiCefr?: CefrGrade
): {
  percentage: number;
  taskMarksAwarded: number;
  taskMaxMarks: number;
  cefrGrade: CefrGrade;
  criterionBreakdown: CriterionBreakdownItem[];
} {
  const taskMaxMarks = TASK_MAX_MARKS[taskType] ?? 100;
  const defs: Array<{ key: CriterionBreakdownItem['key']; label: string; weight: number }> = [
    { key: 'taskAchievement', label: 'Task Achievement & Relevance', weight: 0.25 },
    { key: 'grammar', label: 'Grammar & Sentence Structure', weight: 0.25 },
    { key: 'vocabulary', label: 'Vocabulary Range & Accuracy', weight: 0.15 },
    { key: 'cohesion', label: 'Coherence & Organization', weight: 0.15 },
    { key: 'mechanics', label: 'Spelling & Punctuation', weight: 0.1 },
    { key: 'toneFormat', label: 'Tone & Format', weight: 0.1 }
  ];

  // Apply Stage-1 hard cap proportionally if response is gibberish, repetitive, or severely short/long
  const capFactor = stage1MaxAllowed < 100 ? stage1MaxAllowed / 100 : 1;

  const criterionBreakdown: CriterionBreakdownItem[] = defs.map((d) => {
    const rawPct = Math.max(0, Math.min(100, Math.round(scores[d.key])));
    const effectivePct = stage1MaxAllowed <= 15 ? Math.min(rawPct, stage1MaxAllowed) : rawPct;
    const maxMarks = Number((taskMaxMarks * d.weight).toFixed(2));
    const awardedMarks = Number(((effectivePct / 100) * maxMarks).toFixed(2));
    return {
      key: d.key,
      label: d.label,
      weight: d.weight,
      percentage: effectivePct,
      awardedMarks,
      maxMarks,
      reason: reasons[d.key] || `${d.label}: ${effectivePct}/100.`
    };
  });

  // Ensure exact sum invariant across criterion breakdown
  let sumAwarded = Number(
    criterionBreakdown.reduce((acc, item) => acc + item.awardedMarks, 0).toFixed(2)
  );
  let percentage = Math.round((sumAwarded / taskMaxMarks) * 100);

  // Enforce CEFR & rubric integrity guardrails
  if (scores.taskAchievement < 30) {
    percentage = Math.min(percentage, 22);
  }
  if (scores.grammar < 55 || scores.mechanics < 50) {
    percentage = Math.min(percentage, 64);
  }
  if (scores.grammar < 40 || scores.mechanics < 35) {
    percentage = Math.min(percentage, 48);
  }
  percentage = Math.max(0, Math.min(percentage, Math.round(100 * capFactor)));

  const targetTotalMarks = Number(((percentage / 100) * taskMaxMarks).toFixed(2));
  if (sumAwarded > targetTotalMarks && sumAwarded > 0) {
    const scale = targetTotalMarks / sumAwarded;
    criterionBreakdown.forEach((item) => {
      item.awardedMarks = Number((item.awardedMarks * scale).toFixed(2));
    });
    sumAwarded = Number(
      criterionBreakdown.reduce((acc, item) => acc + item.awardedMarks, 0).toFixed(2)
    );
  }

  // Calibrate CEFR against both rubric descriptors and guardrails
  let cefrGrade = scoreToCefrGrade(percentage);
  if (aiCefr && ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'].includes(aiCefr)) {
    const order: CefrGrade[] = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];
    const aiIdx = order.indexOf(aiCefr);
    const maxAllowedIdx = order.indexOf(cefrGrade);
    // Never allow AI to award a higher CEFR than the accuracy/task guardrails permit
    cefrGrade = order[Math.min(aiIdx, maxAllowedIdx)];
  }

  return {
    percentage,
    taskMarksAwarded: sumAwarded,
    taskMaxMarks,
    cefrGrade,
    criterionBreakdown
  };
}

// Extensive dictionary of common spelling mistakes (word -> correct)
export const SPELLING_DICTIONARY: Record<string, string> = {
  'commited': 'committed',
  'untill': 'until',
  'seperate': 'separate',
  'seperated': 'separated',
  'seperately': 'separately',
  'seperation': 'separation',
  'recieve': 'receive',
  'recieved': 'received',
  'recieving': 'receiving',
  'occured': 'occurred',
  'occuring': 'occurring',
  'occurr': 'occur',
  'occurance': 'occurrence',
  'occurence': 'occurrence',
  'writting': 'writing',
  'writen': 'written',
  'writter': 'writer',
  'informtion': 'information',
  'infomation': 'information',
  'managment': 'management',
  'finanical': 'financial',
  'statment': 'statement',
  'statments': 'statements',
  'tellling': 'telling',
  'becuase': 'because',
  'becouse': 'because',
  'becasue': 'because',
  'definately': 'definitely',
  'definate': 'definite',
  'definitly': 'definitely',
  'defenitely': 'definitely',
  'neccessary': 'necessary',
  'necesary': 'necessary',
  'acheive': 'achieve',
  'acheived': 'achieved',
  'truely': 'truly',
  'tommorrow': 'tomorrow',
  'tommorow': 'tomorrow',
  'tomorow': 'tomorrow',
  'calender': 'calendar',
  'goverment': 'government',
  'govrenment': 'government',
  'liabilty': 'liability',
  'liabilites': 'liabilities',
  'procedue': 'procedure',
  'proceedure': 'procedure',
  'prosedure': 'procedure',
  'reconcilation': 'reconciliation',
  'accross': 'across',
  'arguement': 'argument',
  'oppurtunity': 'opportunity',
  'oportunity': 'opportunity',
  'possession': 'possession',
  'posession': 'possession',
  'disapoint': 'disappoint',
  'embarass': 'embarrass',
  'fourty': 'forty',
  'freind': 'friend',
  'freinds': 'friends',
  'sucess': 'success',
  'sucessful': 'successful',
  'succesful': 'successful',
  'succesfully': 'successfully',
  'sucessfully': 'successfully',
  'suprise': 'surprise',
  'beleive': 'believe',
  'beleived': 'believed',
  'belive': 'believe',
  'beleiving': 'believing',
  'enought': 'enough',
  'thier': 'their',
  'wierd': 'weird',
  'alot': 'a lot',
  'allot': 'a lot',
  'comunication': 'communication',
  'auditer': 'auditor',
  'acounting': 'accounting',
  'acountant': 'accountant',
  'accountent': 'accountant',
  'responsibilty': 'responsibility',
  'responisble': 'responsible',
  'resposible': 'responsible',
  'dificult': 'difficult',
  'diffcult': 'difficult',
  'confermation': 'confirmation',
  'schedul': 'schedule',
  'refering': 'referring',
  'begining': 'beginning',
  'existance': 'existence',
  'guarentee': 'guarantee',
  'maintainance': 'maintenance',
  'previlige': 'privilege',
  'priviledge': 'privilege',
  'recommand': 'recommend',
  'reccomend': 'recommend',
  'recommandation': 'recommendation',
  'accomodate': 'accommodate',
  'accomodation': 'accommodation',
  'adress': 'address',
  'adressed': 'addressed',
  'agressive': 'aggressive',
  'apparant': 'apparent',
  'colleague': 'colleague',
  'collegue': 'colleague',
  'comittee': 'committee',
  'disapear': 'disappear',
  'enviroment': 'environment',
  'enviornment': 'environment',
  'foriegn': 'foreign',
  'harrass': 'harass',
  'independant': 'independent',
  'judgement': 'judgment',
  'liason': 'liaison',
  'mispell': 'misspell',
  'noticable': 'noticeable',
  'prefered': 'preferred',
  'proffesional': 'professional',
  'proffesion': 'profession',
  'profesion': 'profession',
  'referance': 'reference',
  'relavent': 'relevant',
  'supercede': 'supersede',
  'tendancy': 'tendency',
  'unfortunatly': 'unfortunately',
  'unfortuanatly': 'unfortunately',
  'unfortunetly': 'unfortunately',
  'busines': 'business',
  'buisness': 'business',
  'bussiness': 'business',
  'busness': 'business',
  'experiance': 'experience',
  'experence': 'experience',
  'explaning': 'explaining',
  'dissapointed': 'disappointed',
  'appriciate': 'appreciate',
  'sinserely': 'sincerely',
  'sincerly': 'sincerely',
  'sencerely': 'sincerely',
  'faithfull': 'faithfully',
  'intrested': 'interested',
  'intersted': 'interested',
  'intrest': 'interest',
  'intresting': 'interesting',
  'sugestion': 'suggestion',
  'conveniance': 'convenience',
  'cancelation': 'cancellation',
  'availibility': 'availability',
  'attendence': 'attendance',
  'studing': 'studying',
  'comming': 'coming',
  'runing': 'running',
  'swiming': 'swimming',
  'realy': 'really',
  'allways': 'always',
  'peaple': 'people',
  'pepole': 'people',
  'diffrent': 'different',
  'differant': 'different',
  'futher': 'further',
  'hobbys': 'hobbies',
  'activites': 'activities',
  'leasure': 'leisure',
  'comfertable': 'comfortable',
  'confortable': 'comfortable',
  'beutiful': 'beautiful',
  'agrement': 'agreement',
  'knowlege': 'knowledge',
  'langauge': 'language',
  'yeasterday': 'yesterday',
  'wich': 'which',
  'woud': 'would',
  'coud': 'could',
  'shoud': 'should',
  'everyting': 'everything',
  'somthing': 'something',
  'noting': 'nothing',
  'anyting': 'anything',
  'conferance': 'conference',
  'buletin': 'bulletin',
  'incedent': 'incident',
  'incidently': 'incidentally',
  'occassion': 'occasion',
  'ocassion': 'occasion',
  'occassionally': 'occasionally',
  'dissapoint': 'disappoint',
  'disatisfied': 'dissatisfied',
  'dissatisfaction': 'dissatisfaction',
  'inconvienience': 'inconvenience',
  'inconvinience': 'inconvenience',
  'unconvienient': 'inconvenient',
  'persue': 'pursue',
  'persuing': 'pursuing',
  'necessery': 'necessary',
  'completly': 'completely',
  'defanitely': 'definitely',
  'cancelld': 'cancelled',
  'disscusion': 'discussion',
  'discus': 'discuss',
  'allready': 'already',
  'familar': 'familiar',
  'hight': 'height',
  'humourous': 'humorous',
  'imediately': 'immediately',
  'immediatly': 'immediately',
  'inteligence': 'intelligence',
  'libary': 'library',
  'mischevious': 'mischievous',
  'particuler': 'particular',
  'persistant': 'persistent',
  'posible': 'possible',
  'posibly': 'possibly',
  'relavence': 'relevance',
  'resistence': 'resistance',
  'sensable': 'sensible',
  'surprize': 'surprise',
  'vaccuum': 'vacuum',
  'vacum': 'vacuum',
  'vehical': 'vehicle',
  'comunicate': 'communicate',
  'discription': 'description',
  'sugest': 'suggest',
  'whitch': 'which',
  'whith': 'with',
  'becaus': 'because',
  'anouncement': 'announcement',
  'anounce': 'announce',
  'aplication': 'application',
  'apology': 'apology',
  'arive': 'arrive',
  'arival': 'arrival',
  'asociation': 'association',
  'asistant': 'assistant',
  'asistance': 'assistance',
  'becomming': 'becoming',
  'carefull': 'careful',
  'carefully': 'carefully',
  'certian': 'certain',
  'colum': 'column',
  'congradulations': 'congratulations',
  'concience': 'conscience',
  'conscientous': 'conscientious',
  'decieve': 'deceive',
  'disasterous': 'disastrous',
  'dosen\'t': 'doesn\'t',
  'dosent': 'doesn\'t',
  'easely': 'easily',
  'elagant': 'elegant',
  'enterance': 'entrance',
  'equiptment': 'equipment',
  'especialy': 'especially',
  'excelent': 'excellent',
  'facinating': 'fascinating',
  'finaly': 'finally',
  'foward': 'forward',
  'fourward': 'forward',
  'grammer': 'grammar',
  'grammatic': 'grammatical',
  'greatfull': 'grateful',
  'gratefull': 'grateful',
  'happend': 'happened',
  'hopeing': 'hoping',
  'ignorence': 'ignorance',
  'imaginery': 'imaginary',
  'immitate': 'imitate',
  'interupt': 'interrupt',
  'irrisponsible': 'irresponsible',
  'knowlegeable': 'knowledgeable',
  'lenght': 'length',
  'lisence': 'license',
  'lonley': 'lonely',
  'loosing': 'losing',
  'mathmatics': 'mathematics',
  'medecine': 'medicine',
  'minature': 'miniature',
  'mischeif': 'mischief',
  'naturely': 'naturally',
  'neice': 'niece',
  'nieghbor': 'neighbor',
  'nieghbour': 'neighbour',
  'nineth': 'ninth',
  'ninty': 'ninety',
  'oppinion': 'opinion',
  'originaly': 'originally',
  'paralel': 'parallel',
  'parliment': 'parliament',
  'passtime': 'pastime',
  'peacefull': 'peaceful',
  'peice': 'piece',
  'percieve': 'perceive',
  'permenant': 'permanent',
  'playwrite': 'playwright',
  'politican': 'politician',
  'posses': 'possess',
  'potatos': 'potatoes',
  'preceed': 'precede',
  'preceeding': 'preceding',
  'prescence': 'presence',
  'privelege': 'privilege',
  'procede': 'proceed',
  'probaly': 'probably',
  'propoganda': 'propaganda',
  'publically': 'publicly',
  'questionaire': 'questionnaire',
  'readible': 'readable',
  'reciept': 'receipt',
  'religeous': 'religious',
  'rememberance': 'remembrance',
  'restaraunt': 'restaurant',
  'resturant': 'restaurant',
  'rythm': 'rhythm',
  'saftey': 'safety',
  'satelite': 'satellite',
  'secratary': 'secretary',
  'secretry': 'secretary',
  'sieze': 'seize',
  'similer': 'similar',
  'skillfull': 'skillful',
  'speach': 'speech',
  'temperment': 'temperament',
  'therefor': 'therefore',
  'threshhold': 'threshold',
  'throught': 'through',
  'tounge': 'tongue',
  'twelth': 'twelfth',
  'tyrany': 'tyranny',
  'unforseen': 'unforeseen',
  'unplesant': 'unpleasant',
  'usefull': 'useful',
  'valuble': 'valuable',
  'villiage': 'village',
  'warrent': 'warrant',
  'weild': 'wield',
  'whereever': 'wherever',
  'yeild': 'yield'
};

// Whitelist of valid common words, names, abbreviations, and field answers that must NEVER be flagged as spelling errors
export const VALID_WORDS_WHITELIST = new Set([
  'karachi', 'lahore', 'islamabad', 'rawalpindi', 'faisalabad', 'peshawar', 'quetta', 'multan', 'sialkot', 'gujranwala',
  'pakistan', 'pakistani', 'icap', 'ca', 'acca', 'cima', 'cfa', 'ifrs', 'gaap', 'audit', 'auditor', 'auditing',
  'chartered', 'accountant', 'accountancy', 'trainee', 'article', 'articleship', 'ledger', 'debit', 'credit',
  'reading', 'cricket', 'football', 'music', 'traveling', 'travelling', 'cooking', 'swimming', 'badminton', 'tennis',
  'books', 'novels', 'english', 'urdu', 'hi', 'hello', 'hey', 'dear', 'thanks', 'regards', 'sincerely', 'faithfully',
  'gym', 'badminton', 'hobbies', 'hobby', 'student', 'finance', 'manager', 'consultant', 'officer', 'executive',
  'sir', 'madam', 'mr', 'mrs', 'ms', 'dr', 'association', 'society', 'club', 'president', 'secretary', 'committee'
]);

// Grammar & Idiom / Collocation rules with regex patterns
export interface GrammarRule {
  pattern: RegExp;
  replacement: string;
  type: WritingMistakeType;
  explanation: string;
  urduExplanation?: string;
}

export const GRAMMAR_AND_STYLE_RULES: GrammarRule[] = [
  // ==========================================
  // 1. SUBJECT-VERB AGREEMENT & TENSES
  // ==========================================
  {
    pattern: /\bhe don't\b/gi,
    replacement: 'he does not',
    type: 'subject_verb_agreement',
    explanation: "Third-person singular subject 'he' requires 'does not' rather than 'don't'.",
    urduExplanation: "تیسرے شخص واحد فاعل (He) کے ساتھ 'does not' آتا ہے، 'don't' نہیں۔"
  },
  {
    pattern: /\bshe don't\b/gi,
    replacement: 'she does not',
    type: 'subject_verb_agreement',
    explanation: "Third-person singular subject 'she' requires 'does not'.",
    urduExplanation: "فاعل (She) کے ساتھ 'does not' درست ہے۔"
  },
  {
    pattern: /\bit don't\b/gi,
    replacement: 'it does not',
    type: 'subject_verb_agreement',
    explanation: "Third-person singular subject 'it' requires 'does not'.",
    urduExplanation: "فاعل (It) کے ساتھ 'does not' استعمال کریں۔"
  },
  {
    pattern: /\b(he|she|it)\s+have\b/gi,
    replacement: '$1 has',
    type: 'subject_verb_agreement',
    explanation: "Third-person singular subjects ('he', 'she', 'it') take 'has' instead of 'have'.",
    urduExplanation: "واحد فاعل (he/she/it) کے ساتھ 'has' آتا ہے۔"
  },
  {
    pattern: /\b(they|we|you)\s+has\b/gi,
    replacement: '$1 have',
    type: 'subject_verb_agreement',
    explanation: "Plural subjects ('they', 'we', 'you') take 'have' instead of 'has'.",
    urduExplanation: "جمع فاعل (they/we/you) کے ساتھ 'have' استعمال کریں۔"
  },
  {
    pattern: /\b(they|we|you)\s+was\b/gi,
    replacement: '$1 were',
    type: 'subject_verb_agreement',
    explanation: "Plural subjects take 'were' in past tense, not 'was'.",
    urduExplanation: "جمع فاعل کے ساتھ ماضی میں 'were' آتا ہے۔"
  },
  {
    pattern: /\b(he|she|it)\s+were\b/gi,
    replacement: '$1 was',
    type: 'subject_verb_agreement',
    explanation: "Singular third-person subject takes 'was' in past tense.",
    urduExplanation: "واحد فاعل کے ساتھ 'was' درست ہے۔"
  },
  {
    pattern: /\b(he|she|it)\s+do\b/gi,
    replacement: '$1 does',
    type: 'subject_verb_agreement',
    explanation: "Third-person singular subject requires 'does' rather than 'do'.",
    urduExplanation: "واحد فاعل کے ساتھ 'does' آتا ہے۔"
  },
  {
    pattern: /\beveryone are\b/gi,
    replacement: 'everyone is',
    type: 'subject_verb_agreement',
    explanation: "Indefinite pronoun 'everyone' takes a singular verb ('everyone is').",
    urduExplanation: "ضمیر 'everyone' ہمیشہ واحد فعل (is) کے ساتھ آتا ہے۔"
  },
  {
    pattern: /\beverybody are\b/gi,
    replacement: 'everybody is',
    type: 'subject_verb_agreement',
    explanation: "Indefinite pronoun 'everybody' takes a singular verb ('everybody is').",
    urduExplanation: "'everybody' کے ساتھ واحد فعل 'is' آتا ہے۔"
  },
  {
    pattern: /\b(everyone|everybody|someone|somebody|anyone|anybody|nobody|no one)\s+have\b/gi,
    replacement: '$1 has',
    type: 'subject_verb_agreement',
    explanation: "Indefinite pronouns ('everyone', 'somebody', etc.) are grammatically singular and take 'has'.",
    urduExplanation: "'everyone' یا 'somebody' کے ساتھ واحد فعل 'has' آتا ہے۔"
  },
  {
    pattern: /\bthere is (many|several|few|two|three|four|five|multiple|various)\b/gi,
    replacement: 'there are $1',
    type: 'subject_verb_agreement',
    explanation: "Plural predicate nouns require plural existential verb 'there are'.",
    urduExplanation: "جمع اشیاء کے لیے 'there are' استعمال ہوتا ہے۔"
  },
  {
    pattern: /\bthere are a\b/gi,
    replacement: 'there is a',
    type: 'subject_verb_agreement',
    explanation: "Singular noun with article 'a' requires singular 'there is'.",
    urduExplanation: "واحد اسم کے لیے 'there is a' درست ہے۔"
  },
  {
    pattern: /\beach of (them|us|the members|the students) are\b/gi,
    replacement: 'each of $1 is',
    type: 'subject_verb_agreement',
    explanation: "The subject 'each' is grammatically singular and requires the verb 'is'.",
    urduExplanation: "'each' کے بعد فعل ہمیشہ واحد (is) ہوتا ہے۔"
  },
  {
    pattern: /\bone of the ([a-z]+) are\b/gi,
    replacement: 'one of the $1 is',
    type: 'subject_verb_agreement',
    explanation: "Subject is 'one', which is singular and requires 'is'.",
    urduExplanation: "'One of the...' کے ساتھ فعل ہمیشہ واحد (is) ہوتا ہے۔"
  },
  {
    pattern: /\bthe informations? (are|were)\b/gi,
    replacement: 'the information is',
    type: 'grammar',
    explanation: "'Information' is an uncountable noun with no plural 's' and takes a singular verb.",
    urduExplanation: "لفظ 'information' غیر شمار شدہ ہے، اس کے ساتھ 's' نہیں لگتا اور فعل واحد ہوتا ہے۔"
  },
  {
    pattern: /\bthe equipments? (are|were)\b/gi,
    replacement: 'the equipment was',
    type: 'grammar',
    explanation: "'Equipment' is uncountable in English and takes a singular verb.",
    urduExplanation: "'Equipment' کی جمع نہیں بنتی، اس کے ساتھ واحد فعل آتا ہے۔"
  },
  {
    pattern: /\bthe news (are|were)\b/gi,
    replacement: 'the news is',
    type: 'grammar',
    explanation: "'News' is an uncountable noun and requires a singular verb ('is' / 'was').",
    urduExplanation: "'News' بظاہر جمع لگتا ہے لیکن اس کے ساتھ واحد فعل آتا ہے۔"
  },
  {
    pattern: /\bhave went\b/gi,
    replacement: 'have gone',
    type: 'grammar',
    explanation: "Present perfect tense requires past participle: 'have gone', not past simple 'went'.",
    urduExplanation: "'have' کے ساتھ ورب کی تیسری فارم (gone) استعمال ہوتی ہے، 'went' نہیں۔"
  },
  {
    pattern: /\bhas went\b/gi,
    replacement: 'has gone',
    type: 'grammar',
    explanation: "Use past participle 'gone' with auxiliary 'has'.",
    urduExplanation: "'has' کے بعد تیسری فارم 'gone' درست ہے۔"
  },
  {
    pattern: /\bhave wrote\b/gi,
    replacement: 'have written',
    type: 'grammar',
    explanation: "Use the past participle 'written' with the auxiliary 'have'.",
    urduExplanation: "'have' کے بعد ورب کی تیسری فارم 'written' لگائی جاتی ہے۔"
  },
  {
    pattern: /\bhas wrote\b/gi,
    replacement: 'has written',
    type: 'grammar',
    explanation: "Use past participle 'written' with 'has'.",
    urduExplanation: "'has' کے بعد 'written' درست ہے۔"
  },
  {
    pattern: /\bdid not went\b/gi,
    replacement: 'did not go',
    type: 'grammar',
    explanation: "After auxiliary 'did not', use the base form 'go' rather than the past form 'went'.",
    urduExplanation: "'did not' کے بعد ہمیشہ ورب کی پہلی فارم (go) آتی ہے۔"
  },
  {
    pattern: /\bdid not saw\b/gi,
    replacement: 'did not see',
    type: 'grammar',
    explanation: "After 'did not', use the base form 'see'.",
    urduExplanation: "'did not' کے ساتھ پہلی فارم 'see' استعمال کریں۔"
  },
  {
    pattern: /\bdid not wrote\b/gi,
    replacement: 'did not write',
    type: 'grammar',
    explanation: "Use base verb 'write' following 'did not'.",
    urduExplanation: "'did not' کے بعد 'write' آئے گا۔"
  },
  {
    pattern: /\bdid not took\b/gi,
    replacement: 'did not take',
    type: 'grammar',
    explanation: "Use base verb 'take' after 'did not'.",
    urduExplanation: "'did not' کے بعد پہلی فارم 'take' درست ہے۔"
  },
  {
    pattern: /\bdid not knew\b/gi,
    replacement: 'did not know',
    type: 'grammar',
    explanation: "Use base verb 'know' after 'did not'.",
    urduExplanation: "'did not' کے بعد 'know' استعمال کریں۔"
  },
  {
    pattern: /\bwas knowing\b/gi,
    replacement: 'knew',
    type: 'grammar',
    explanation: "'Know' is a stative verb and is not normally used in continuous/progressive tenses.",
    urduExplanation: "ورب 'know' حالت ظاہر کرتا ہے، اس لیے اس کے ساتھ '-ing' نہیں لگتا۔"
  },
  {
    pattern: /\bam having a doubt\b/gi,
    replacement: 'have a doubt',
    type: 'grammar',
    explanation: "Use simple present 'have a doubt' / 'have a query' for mental state.",
    urduExplanation: "دماغی کیفیت یا شک ظاہر کرنے کے لیے 'have' سادہ حال میں آتا ہے۔"
  },
  // Infinitives
  {
    pattern: /\bto telling\b/gi,
    replacement: 'to inform',
    type: 'grammar',
    explanation: "After the infinitive marker 'to', use base verb 'inform' rather than gerund '-ing'.",
    urduExplanation: "'to' کے بعد ہمیشہ ورب کی پہلی فارم 'to inform' یا 'to tell' آتی ہے۔"
  },
  {
    pattern: /\bto informing\b/gi,
    replacement: 'to inform',
    type: 'grammar',
    explanation: "Use the base infinitive 'to inform' rather than 'to informing'.",
    urduExplanation: "'to' کے ساتھ ورب کی پہلی فارم 'to inform' درست ہے۔"
  },
  {
    pattern: /\bto giving\b/gi,
    replacement: 'to provide',
    type: 'grammar',
    explanation: "Use 'to provide' or 'to give' instead of 'to giving'.",
    urduExplanation: "'to' کے بعد 'to provide' یا 'to give' استعمال کریں۔"
  },
  {
    pattern: /\bto making\b/gi,
    replacement: 'to make',
    type: 'grammar',
    explanation: "Infinitive construction requires base form: 'to make'.",
    urduExplanation: "انفینیٹو کے ساتھ ورب کی پہلی فارم 'to make' استعمال ہوتی ہے۔"
  },
  {
    pattern: /\bto discussing\b/gi,
    replacement: 'to discuss',
    type: 'grammar',
    explanation: "Use base verb form 'to discuss' following the particle 'to'.",
    urduExplanation: "'to' کے بعد 'to discuss' درست ہے۔"
  },
  {
    pattern: /\bto writing\b/gi,
    replacement: 'to write',
    type: 'grammar',
    explanation: "Use base form 'to write'.",
    urduExplanation: "'to' کے ساتھ پہلی فارم 'to write' استعمال کریں۔"
  },
  {
    pattern: /\bmust to\b/gi,
    replacement: 'must',
    type: 'grammar',
    explanation: "Modal auxiliary 'must' is followed directly by the bare infinitive without 'to'.",
    urduExplanation: "ماڈل ورب 'must' کے بعد 'to' نہیں لگایا جاتا۔"
  },
  {
    pattern: /\bshould to\b/gi,
    replacement: 'should',
    type: 'grammar',
    explanation: "Modal auxiliary 'should' is followed directly by bare infinitive without 'to'.",
    urduExplanation: "'should' کے بعد 'to' کا استعمال غلط ہے۔"
  },
  {
    pattern: /\bcan to\b/gi,
    replacement: 'can',
    type: 'grammar',
    explanation: "Modal 'can' is followed by a bare verb without 'to'.",
    urduExplanation: "'can' کے فوراً بعد ورب کی پہلی فارم آتی ہے، 'to' نہیں۔"
  },
  {
    pattern: /\bcannot able to\b/gi,
    replacement: 'am unable to',
    type: 'grammar',
    explanation: "'Cannot' and 'able to' are redundant together. Use 'cannot' or 'am unable to'.",
    urduExplanation: "'Cannot' اور 'able to' کو ایک ساتھ استعمال کرنا غلط ہے۔ 'am unable to' لکھیں۔"
  },
  // Preposition collocations
  {
    pattern: /\bin night\b/gi,
    replacement: 'at night',
    type: 'grammar',
    explanation: "Standard English preposition with night is 'at night'.",
    urduExplanation: "رات کے لیے 'at night' درست پریپوزیشن ہے۔"
  },
  {
    pattern: /\bdiscuss about\b/gi,
    replacement: 'discuss',
    type: 'grammar',
    explanation: "'Discuss' is a transitive verb that directly takes an object without the preposition 'about'.",
    urduExplanation: "لفظ 'discuss' کے بعد 'about' لگانے کی ضرورت نہیں۔"
  },
  {
    pattern: /\bcomprise of\b/gi,
    replacement: 'comprise',
    type: 'grammar',
    explanation: "'Comprise' means 'consist of' and should not be followed by 'of' in active voice.",
    urduExplanation: "'Comprise' کے ساتھ 'of' نہیں لگایا جاتا۔"
  },
  {
    pattern: /\bcongratulate for\b/gi,
    replacement: 'congratulate on',
    type: 'grammar',
    explanation: "The correct preposition following 'congratulate' is 'on'.",
    urduExplanation: "مبارکباد کے لیے 'congratulate on' درست پریپوزیشن ہے۔"
  },
  {
    pattern: /\bresponsible of\b/gi,
    replacement: 'responsible for',
    type: 'grammar',
    explanation: "The correct preposition is 'responsible for'.",
    urduExplanation: "ذمہ داری کے لیے 'responsible for' درست ہے۔"
  },
  {
    pattern: /\bgood in\b/gi,
    replacement: 'good at',
    type: 'grammar',
    explanation: "When describing proficiency in a skill or subject, use 'good at'.",
    urduExplanation: "کسی کام یا مضمون میں مہارت کے لیے 'good at' استعمال ہوتا ہے۔"
  },
  {
    pattern: /\binterested for\b/gi,
    replacement: 'interested in',
    type: 'grammar',
    explanation: "The correct collocation is 'interested in'.",
    urduExplanation: "دلچسپی کے لیے 'interested in' درست ہے۔"
  },
  {
    pattern: /\blook forward to hear\b/gi,
    replacement: 'look forward to hearing',
    type: 'grammar',
    explanation: "In 'look forward to', 'to' is a preposition and must be followed by a gerund ('hearing').",
    urduExplanation: "'Look forward to' کے بعد ورب کے ساتھ '-ing' (hearing) لگانا لازمی ہے۔"
  },
  {
    pattern: /\blooking forward to meet\b/gi,
    replacement: 'looking forward to meeting',
    type: 'grammar',
    explanation: "Use gerund 'meeting' after 'looking forward to'.",
    urduExplanation: "'looking forward to' کے بعد 'meeting' آئے گا۔"
  },
  {
    pattern: /\bcomply to\b/gi,
    replacement: 'comply with',
    type: 'grammar',
    explanation: "The correct dependent preposition with comply is 'comply with'.",
    urduExplanation: "قوانین کی پاسداری کے لیے 'comply with' درست ہے۔"
  },
  {
    pattern: /\baccording with\b/gi,
    replacement: 'according to',
    type: 'grammar',
    explanation: "Standard idiom is 'according to'.",
    urduExplanation: "'according to' درست ترکیب ہے۔"
  },
  // Accidental duplicate words
  {
    pattern: /\b(the|is|in|that|and|to|we|they|he|she|it|of|for)\s+\1\b/gi,
    replacement: '$1',
    type: 'grammar',
    explanation: 'Accidental duplicate word detected.',
    urduExplanation: 'ایک ہی لفظ غلطی سے دو بار لکھا گیا ہے۔'
  },

  // ==========================================
  // 2. WORD CHOICE: Confusing Words & Idioms
  // ==========================================
  {
    pattern: /\bhave a big affect on\b/gi,
    replacement: 'have a significant effect on',
    type: 'word_choice',
    explanation: "'Effect' is the noun meaning result/impact, whereas 'affect' is primarily a verb.",
    urduExplanation: "اسم (Noun) کے طور پر 'effect' درست ہے، جبکہ 'affect' فعل ہوتا ہے۔"
  },
  {
    pattern: /\bit will effect our\b/gi,
    replacement: 'it will affect our',
    type: 'word_choice',
    explanation: "Use the verb 'affect' to mean influence or produce an effect on.",
    urduExplanation: "اثر ڈالنے کے لیے فعل 'affect' استعمال کریں۔"
  },
  {
    pattern: /\bmight loose\b/gi,
    replacement: 'might lose',
    type: 'word_choice',
    explanation: "Confused word: 'lose' means to misplace or suffer loss; 'loose' means not tight.",
    urduExplanation: "کھو دینے یا نقصان کے لیے 'lose' درست ہے، 'loose' کا مطلب ڈھیلا ہوتا ہے۔"
  },
  {
    pattern: /\bloose the opportunity\b/gi,
    replacement: 'lose the opportunity',
    type: 'word_choice',
    explanation: "Use 'lose' (to forfeit/miss) rather than 'loose' (unfastened).",
    urduExplanation: "موقع ضائع ہونے کے لیے 'lose the opportunity' لکھیں۔"
  },
  {
    pattern: /\btheir is\b/gi,
    replacement: 'there is',
    type: 'word_choice',
    explanation: "'There' indicates existence or location; 'their' is possessive.",
    urduExplanation: "موجودگی ظاہر کرنے کے لیے 'there is' آتا ہے، 'their' ملکیت کے لیے ہوتا ہے۔"
  },
  {
    pattern: /\btheir are\b/gi,
    replacement: 'there are',
    type: 'word_choice',
    explanation: "Use existential 'there are' rather than possessive 'their'.",
    urduExplanation: "'there are' درست املا اور انتخاب ہے۔"
  },
  {
    pattern: /\bthey're office\b/gi,
    replacement: 'their office',
    type: 'word_choice',
    explanation: "Use possessive pronoun 'their' before a noun, not the contraction 'they're' (they are).",
    urduExplanation: "ملکیت کے لیے 'their office' درست ہے، 'they're' کا مطلب 'they are' ہے۔"
  },
  {
    pattern: /\bplease advice me\b/gi,
    replacement: 'please advise me',
    type: 'word_choice',
    explanation: "'Advise' is the verb meaning to recommend; 'advice' is the uncountable noun.",
    urduExplanation: "فعل (Verb) کے لیے 'advise' درست ہے، جبکہ 'advice' اسم (Noun) ہے۔"
  },
  {
    pattern: /\ban advice\b/gi,
    replacement: 'some advice',
    type: 'word_choice',
    explanation: "'Advice' is uncountable; use 'some advice' or 'a piece of advice', not 'an advice'.",
    urduExplanation: "'Advice' غیر شمار شدہ اسم ہے، اس سے پہلے 'an' نہیں لگتا۔"
  },
  {
    pattern: /\baccounting principals\b/gi,
    replacement: 'accounting principles',
    type: 'word_choice',
    explanation: "'Principle' refers to a fundamental rule or truth; 'principal' refers to a chief person or school head.",
    urduExplanation: "اصولوں کے لیے 'principles' درست لفظ ہے۔"
  },
  {
    pattern: /\bborrow me\b/gi,
    replacement: 'lend me',
    type: 'word_choice',
    explanation: "'Lend' means to give temporarily; 'borrow' means to take temporarily.",
    urduExplanation: "امانت دینے کے لیے 'lend' اور لینے کے لیے 'borrow' استعمال ہوتا ہے۔"
  },
  {
    pattern: /\bexplain me\b/gi,
    replacement: 'explain to me',
    type: 'word_choice',
    explanation: "'Explain' requires the preposition 'to' before the person receiving the explanation.",
    urduExplanation: "لفظ 'explain' کے بعد شخص کے ساتھ 'to me' لگایا جاتا ہے۔"
  },
  {
    pattern: /\bsay me\b/gi,
    replacement: 'tell me',
    type: 'word_choice',
    explanation: "We tell someone something, or say something to someone. Use 'tell me'.",
    urduExplanation: "مجھ سے کہو کے لیے 'tell me' درست ہے۔"
  },
  {
    pattern: /\bdo a mistake\b/gi,
    replacement: 'make a mistake',
    type: 'word_choice',
    explanation: "The standard English collocation is 'make a mistake', not 'do a mistake'.",
    urduExplanation: "غلطی کے ساتھ فعل 'make' استعمال ہوتا ہے، یعنی 'make a mistake'۔"
  },
  {
    pattern: /\bdid a mistake\b/gi,
    replacement: 'made a mistake',
    type: 'word_choice',
    explanation: "Use past collocation 'made a mistake'.",
    urduExplanation: "ماضی میں 'made a mistake' درست ہے۔"
  },
  {
    pattern: /\bgive an exam\b/gi,
    replacement: 'take an exam',
    type: 'word_choice',
    explanation: "Students 'take' or 'sit' an exam; examiners 'give' or 'administer' an exam.",
    urduExplanation: "امتحان دینے والا طالب علم 'take an exam' کہتا ہے۔"
  },
  {
    pattern: /\bcope up with\b/gi,
    replacement: 'cope with',
    type: 'word_choice',
    explanation: "The correct idiom is 'cope with', without the redundant preposition 'up'.",
    urduExplanation: "درست محاورہ 'cope with' ہے، 'up' کا اضافہ غلط ہے۔"
  },
  {
    pattern: /\bpay attention on\b/gi,
    replacement: 'pay attention to',
    type: 'word_choice',
    explanation: "The standard preposition is 'pay attention to'.",
    urduExplanation: "توجہ دینے کے لیے 'pay attention to' درست پریپوزیشن ہے۔"
  },
  {
    pattern: /\bamount of people\b/gi,
    replacement: 'number of people',
    type: 'word_choice',
    explanation: "Use 'number of' for countable nouns like people; 'amount of' is for uncountable quantities.",
    urduExplanation: "لوگوں کی تعداد کے لیے 'number of people' استعمال کریں۔"
  },
  {
    pattern: /\bless people\b/gi,
    replacement: 'fewer people',
    type: 'word_choice',
    explanation: "Use 'fewer' with countable nouns and 'less' with uncountable amounts.",
    urduExplanation: "قابل شمار افراد کے لیے 'fewer' درست ہے۔"
  },

  // ==========================================
  // 3. SENTENCE STRUCTURE: Syntax, Run-ons & Fragments
  // ==========================================
  {
    pattern: /\b([a-z]+),\s+however,\s+([a-z]+)\b/gi,
    replacement: '$1. However, $2',
    type: 'sentence_structure',
    explanation: "Comma splice: 'however' cannot join two independent clauses with only commas. Use a period or semicolon.",
    urduExplanation: "دو مکمل جملوں کو صرف کوما اور 'however' سے نہیں جوڑا جا سکتا۔ فل اسٹاپ لگا کر نیا جملہ شروع کریں۔"
  },
  {
    pattern: /\b([a-z]+),\s+therefore,\s+([a-z]+)\b/gi,
    replacement: '$1. Therefore, $2',
    type: 'sentence_structure',
    explanation: "'Therefore' is a conjunctive adverb. Separate independent clauses with a period or semicolon.",
    urduExplanation: "'Therefore' سے پہلے فل اسٹاپ یا سیمی کولن لگانا لازمی ہے۔"
  },
  {
    pattern: /\bIs important that\b/gi,
    replacement: 'It is important that',
    type: 'sentence_structure',
    explanation: "Missing dummy subject: English requires the pronoun 'It' as subject: 'It is important that'.",
    urduExplanation: "انگریزی جملے میں فاعل کا ہونا ضروری ہے، اس لیے 'It is important' لکھیں۔"
  },
  {
    pattern: /\bIs necessary to\b/gi,
    replacement: 'It is necessary to',
    type: 'sentence_structure',
    explanation: "Sentence fragment missing subject: write 'It is necessary to'.",
    urduExplanation: "جملے کا آغاز 'It is necessary' سے کریں۔"
  },
  {
    pattern: /\bRarely I have seen\b/gi,
    replacement: 'Rarely have I seen',
    type: 'sentence_structure',
    explanation: "Negative adverbial 'Rarely' at the start of a clause triggers subject-auxiliary inversion.",
    urduExplanation: "منفی الفاظ (Rarely) سے جملہ شروع ہو تو امدادی فعل فاعل سے پہلے آتا ہے (Inversion)۔"
  },

  // ==========================================
  // 4. CAPITALIZATION: Pronoun 'I', Proper Nouns, Days & Months
  // ==========================================
  {
    pattern: /\bi am writing\b/g,
    replacement: 'I am writing',
    type: 'capitalization',
    explanation: "The personal pronoun 'I' must always be capitalized.",
    urduExplanation: "انگریزی میں ضمیر 'I' ہمیشہ کیپٹل لکھا جاتا ہے۔"
  },
  {
    pattern: /\bi have\b/g,
    replacement: 'I have',
    type: 'capitalization',
    explanation: "Capitalize the personal pronoun 'I'.",
    urduExplanation: "ضمیر 'I' کو ہمیشہ کیپٹل لکھیں۔"
  },
  {
    pattern: /\bi will\b/g,
    replacement: 'I will',
    type: 'capitalization',
    explanation: "Capitalize the personal pronoun 'I'.",
    urduExplanation: "ضمیر 'I' کو ہمیشہ کیپٹل لکھیں۔"
  },
  {
    pattern: /\bi think\b/g,
    replacement: 'I think',
    type: 'capitalization',
    explanation: "Capitalize the personal pronoun 'I'.",
    urduExplanation: "ضمیر 'I' کو ہمیشہ کیپٹل لکھیں۔"
  },
  {
    pattern: /\bi would\b/g,
    replacement: 'I would',
    type: 'capitalization',
    explanation: "Capitalize the personal pronoun 'I'.",
    urduExplanation: "ضمیر 'I' کو ہمیشہ کیپٹل لکھیں۔"
  },
  {
    pattern: /\bi can\b/g,
    replacement: 'I can',
    type: 'capitalization',
    explanation: "Capitalize the personal pronoun 'I'.",
    urduExplanation: "ضمیر 'I' کو ہمیشہ کیپٹل لکھیں۔"
  },
  {
    pattern: /\bi am\b/g,
    replacement: 'I am',
    type: 'capitalization',
    explanation: "Capitalize the personal pronoun 'I'.",
    urduExplanation: "ضمیر 'I' کو ہمیشہ کیپٹل لکھیں۔"
  },
  {
    pattern: /\b(i)\b/g,
    replacement: 'I',
    type: 'capitalization',
    explanation: "The personal pronoun 'I' must always be written in uppercase.",
    urduExplanation: "ضمیر 'I' ہمیشہ کیپٹل لکھا جاتا ہے۔"
  },
  {
    pattern: /\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/g,
    replacement: '$1',
    type: 'capitalization',
    explanation: "Days of the week are proper nouns and must begin with a capital letter.",
    urduExplanation: "ہفتے کے دنوں کے نام کا پہلا حرف ہمیشہ کیپٹل ہوتا ہے۔"
  },
  {
    pattern: /\b(january|february|march|april|may|june|july|august|september|october|november|december)\b/g,
    replacement: '$1',
    type: 'capitalization',
    explanation: "Months of the year are proper nouns and must begin with a capital letter.",
    urduExplanation: "مہینوں کے نام ہمیشہ کیپٹل حرف سے شروع ہوتے ہیں۔"
  },
  {
    pattern: /\b(pakistan|pakistani|english|urdu)\b/g,
    replacement: '$1',
    type: 'capitalization',
    explanation: "Country names, nationalities, and languages must be capitalized.",
    urduExplanation: "ممالک، قومیتوں اور زبانوں کے نام ہمیشہ کیپٹل ہوتے ہیں۔"
  },

  // ==========================================
  // 5. PUNCTUATION: Spacing & Transition Commas
  // ==========================================
  {
    pattern: /\s+([,.:;!?])/g,
    replacement: '$1',
    type: 'punctuation',
    explanation: "No space should appear before a punctuation mark.",
    urduExplanation: "رموز اوقاف (کوما، فل اسٹاپ وغیرہ) سے پہلے خالی جگہ (Space) نہیں دی جاتی۔"
  },
  {
    pattern: /([,;:])([A-Za-z])/g,
    replacement: '$1 $2',
    type: 'punctuation',
    explanation: "Always insert a single space after a comma, colon, or semicolon.",
    urduExplanation: "کوما، کولن یا سیمی کولن کے بعد ایک اسپیس دینا لازمی ہے۔"
  },
  {
    pattern: /([!?]){2,}/g,
    replacement: '$1',
    type: 'punctuation',
    explanation: "Avoid multiple consecutive exclamation marks or question marks in academic/business writing.",
    urduExplanation: "تحریر میں بار بار سوالیہ یا فجائیہ نشانات لگانا غیر پیشہ ورانہ ہے۔"
  },
  {
    pattern: /\b(However|Furthermore|Therefore|In addition|First of all|On the other hand|Moreover|In conclusion|Consequently|Meanwhile)\s+([A-Za-z])/g,
    replacement: '$1, $2',
    type: 'punctuation',
    explanation: "Introductory transition words require a following comma.",
    urduExplanation: "ابتدائی ربطی الفاظ (Transitions) کے بعد کوما لگانا لازمی ہے۔"
  },

  // ==========================================
  // 6. FORMATTING: Salutations, Sign-offs & Layout
  // ==========================================
  {
    pattern: /\bdear sir\b/gi,
    replacement: 'Dear Sir/Madam,',
    type: 'formatting',
    explanation: "Formal email salutation should be written as 'Dear Sir/Madam,' followed by a comma.",
    urduExplanation: "باضابطہ ای میل میں 'Dear Sir/Madam,' لکھ کر کوما لگائیں۔"
  },
  {
    pattern: /\bdear (mr|ms|mrs|dr)\.?\s+([a-z]+)(?!,)/gi,
    replacement: 'Dear $1. $2,',
    type: 'formatting',
    explanation: "Email salutations must conclude with a comma before beginning the letter body.",
    urduExplanation: "ای میل کے آغاز میں القاب کے بعد کوما لگانا لازمی ہے۔"
  },
  {
    pattern: /\b(yours sincerely|yours faithfully|best regards|kind regards)(?!\s*,)\b/gi,
    replacement: '$1,',
    type: 'formatting',
    explanation: "Formal sign-offs must be followed by a comma (e.g., 'Yours sincerely,').",
    urduExplanation: "خط کے اختتام پر 'Yours sincerely,' یا 'Kind regards,' کے بعد کوما لگانا ضروری ہے۔"
  },

  // ==========================================
  // 5. CLARITY: Redundancy, Conciseness & Flow
  // ==========================================
  {
    pattern: /\bat this moment in time\b/gi,
    replacement: 'currently',
    type: 'clarity',
    explanation: "'At this moment in time' is unnecessarily wordy. Replace with 'currently' or 'at present'.",
    urduExplanation: "طویل اور غیر ضروری عبارت کے بجائے جامع لفظ 'currently' استعمال کریں۔"
  },
  {
    pattern: /\bdue to the fact that\b/gi,
    replacement: 'because',
    type: 'clarity',
    explanation: "Replace verbose phrase 'due to the fact that' with concise conjunction 'because'.",
    urduExplanation: "'due to the fact that' کی جگہ سادہ اور واضح لفظ 'because' لکھیں۔"
  },
  {
    pattern: /\bin order to\b/gi,
    replacement: 'to',
    type: 'clarity',
    explanation: "In most contexts, 'in order to' can be simplified to 'to' without changing the meaning.",
    urduExplanation: "'in order to' کے بجائے محض 'to' لکھنا تحریر کو چست بناتا ہے۔"
  },
  {
    pattern: /\brevert back\b/gi,
    replacement: 'reply',
    type: 'clarity',
    explanation: "'Back' is redundant with 'revert'. Use 'reply' or 'respond' in business correspondence.",
    urduExplanation: "'revert back' غلط ترکیب ہے، صرف 'reply' یا 'respond' کہیں۔"
  },
  {
    pattern: /\bend result\b/gi,
    replacement: 'result',
    type: 'clarity',
    explanation: "Tautology: all results occur at the end. Use simply 'result' or 'outcome'.",
    urduExplanation: "لفظ 'end result' میں تکرار ہے، صرف 'result' لکھنا کافی ہے۔"
  },
  {
    pattern: /\bfuture plans\b/gi,
    replacement: 'plans',
    type: 'clarity',
    explanation: "Plans are inherently future-oriented. Use simply 'plans'.",
    urduExplanation: "منصوبہ ہمیشہ مستقبل کا ہوتا ہے، اس لیے صرف 'plans' درست ہے۔"
  },
  {
    pattern: /\bpast history\b/gi,
    replacement: 'history',
    type: 'clarity',
    explanation: "Redundant phrase: history is always past. Use 'history'.",
    urduExplanation: "'past history' میں غیر ضروری تکرار ہے۔"
  },
  {
    pattern: /\bclose proximity\b/gi,
    replacement: 'near',
    type: 'clarity',
    explanation: "Wordy expression: use 'near' or 'close to'.",
    urduExplanation: "سیدھا اور واضح لفظ 'near' استعمال کریں۔"
  },

  // ==========================================
  // 6. TONE & REGISTER: Formal vs. Informal Consistency
  // ==========================================
  {
    pattern: /\bwarehouse guy\b/gi,
    replacement: 'warehouse supervisor',
    type: 'tone',
    explanation: "Colloquial term 'guy' should be replaced with formal professional designation ('supervisor' or 'personnel').",
    urduExplanation: "پیشہ ورانہ خط و کتابت میں 'guy' کے بجائے 'supervisor' یا 'personnel' استعمال کریں۔"
  },
  {
    pattern: /\bgive us two more days to give report\b/gi,
    replacement: 'grant a two-day extension to submit the report',
    type: 'tone',
    explanation: "Replace direct informal imperative with a polite, professional request for an extension.",
    urduExplanation: "آڈٹ رپورٹ میں 'give report' کے بجائے 'submit the report' کا مؤدبانہ انداز اپنائیں۔"
  },
  {
    pattern: /\bgive report to the firm\b/gi,
    replacement: 'submit the report to the firm',
    type: 'word_choice',
    explanation: "In formal audit and corporate reports, use 'submit the report' rather than 'give report'.",
    urduExplanation: "رپورٹ پیش کرنے کے لیے 'submit the report' مناسب لفظ ہے۔"
  },
  {
    pattern: /\baudit is late\b/gi,
    replacement: 'audit has experienced an unforeseen delay',
    type: 'tone',
    explanation: "Passive, diplomatic framing ('has experienced an unforeseen delay') is preferred over blunt phrasing.",
    urduExplanation: "کاروباری رابطے میں 'audit is late' کے بجائے 'has experienced a delay' زیادہ شائستہ ہے۔"
  },
  {
    pattern: /\bthanks and regards\b/gi,
    replacement: 'Yours sincerely',
    type: 'tone',
    explanation: "In official ICAP letters to external partners or clients, use formal sign-off 'Yours sincerely' or 'Yours faithfully'.",
    urduExplanation: "باضابطہ خط میں 'Yours sincerely' زیادہ مستند ہے۔"
  },
  {
    pattern: /\basap\b/gi,
    replacement: 'at your earliest convenience',
    type: 'tone',
    explanation: "Replace casual acronym 'ASAP' with standard business phrase 'at your earliest convenience'.",
    urduExplanation: "'ASAP' کے بجائے 'at your earliest convenience' باوقار انداز ہے۔"
  },
  {
    pattern: /\bkinds of stuffs\b/gi,
    replacement: 'various matters',
    type: 'tone',
    explanation: "'Stuff' is too informal for academic and business writing. Use 'items', 'matters', or 'materials'.",
    urduExplanation: "'Stuff' غیر رسمی لفظ ہے۔ 'matters' یا 'items' استعمال کریں۔"
  },
  {
    pattern: /\bgonna\b/gi,
    replacement: 'going to',
    type: 'tone',
    explanation: "Slang contraction 'gonna' must be written as 'going to'.",
    urduExplanation: "تحریر میں 'gonna' کے بجائے 'going to' لکھیں۔"
  },
  {
    pattern: /\bwanna\b/gi,
    replacement: 'want to',
    type: 'tone',
    explanation: "Slang contraction 'wanna' must be written as 'want to'.",
    urduExplanation: "تحریر میں 'wanna' کے بجائے 'want to' لکھیں۔"
  },
  {
    pattern: /\bkinda\b/gi,
    replacement: 'somewhat',
    type: 'tone',
    explanation: "Colloquial 'kinda' must be replaced with 'somewhat' or 'rather'.",
    urduExplanation: "غیر رسمی لفظ 'kinda' کے بجائے 'somewhat' لکھیں۔"
  }
];

/**
 * Compare student's answer against the suggested benchmark model answer.
 * Produces insightful comparative notes on length, key information, and tone.
 */
function generateBenchmarkComparisonNotes(
  studentText: string,
  sampleAnswer?: string,
  targetWordCount?: string,
  register: 'formal' | 'informal' | 'general' = 'formal',
  taskType: 'part1' | 'part2' | 'part3' | 'part4A' | 'part4B' | 'general' = 'general'
): string {
  if (taskType === 'part1') {
    return 'Concise form entry accurately aligns with Part 1 specifications (1–5 words). Valid direct answers and alternative responses are fully accepted.';
  }

  if (!sampleAnswer || !sampleAnswer.trim()) {
    return 'Evaluated against ICAP English Communication Skills exam criteria for grammatical accuracy, cohesion, and register.';
  }

  const studentWords = studentText.trim() ? studentText.trim().split(/\s+/).filter(Boolean).length : 0;
  const sampleWords = sampleAnswer.trim().split(/\s+/).filter(Boolean).length;

  const notes: string[] = [];

  // 1. Length & Task Fulfillment
  if (taskType === 'part2') {
    if (studentWords >= 15 && studentWords <= 35) {
      notes.push(`Word count (${studentWords} words) meets the required Part 2 target (20–30 words) with concise, relevant details.`);
    } else if (studentWords < 15) {
      notes.push(`Response (${studentWords} words) is slightly brief for Part 2; aim for 20–30 words to fully explain your points.`);
    } else {
      notes.push(`Response (${studentWords} words) addresses the prompt clearly; keeping it closer to 20–30 words ensures maximum conciseness.`);
    }
  } else if (taskType === 'part3') {
    if (studentWords >= 25 && studentWords <= 45) {
      notes.push(`Word count (${studentWords} words) satisfies the Part 3 social club chat requirement (30–40 words) with natural conversational flow.`);
    } else if (studentWords < 25) {
      notes.push(`Response (${studentWords} words) is a bit short; expand with a reason or example to reach 30–40 words.`);
    } else {
      notes.push(`Word count (${studentWords} words) provides comprehensive detail for club chat communication.`);
    }
  } else {
    if (studentWords < Math.round(sampleWords * 0.6)) {
      notes.push(`Response length (${studentWords} words) is below the benchmark model answer (${sampleWords} words); expand development of ideas to fully address all task prompts.`);
    } else if (studentWords > Math.round(sampleWords * 1.6)) {
      notes.push(`Response length (${studentWords} words) exceeds standard concise exam length (${sampleWords} words); aim for tighter conciseness without sacrificing essential points.`);
    } else {
      notes.push(`Word count (${studentWords} words) is well balanced and aligns closely with the benchmark model answer (${sampleWords} words).`);
    }
  }

  // 2. Register & Salutation Alignment
  if (taskType === 'part4B' || (register === 'formal' && taskType !== 'part2')) {
    const hasFormalSalutation = /^(Dear\s+[A-Za-z\s.,]+|To\s+the\s+President)/i.test(studentText.trim());
    const sampleHasFormalSalutation = /^(Dear\s+[A-Za-z\s.,]+|To\s+the\s+President)/i.test(sampleAnswer.trim());

    if (sampleHasFormalSalutation && !hasFormalSalutation) {
      notes.push(`Missing formal salutation compared to model solution (e.g. 'Dear Sir/Madam,' or 'Dear President,').`);
    }

    const hasFormalSignoff = /(Yours sincerely|Yours faithfully|Kind regards|Best regards)/i.test(studentText.trim());
    const sampleHasFormalSignoff = /(Yours sincerely|Yours faithfully)/i.test(sampleAnswer.trim());

    if (sampleHasFormalSignoff && !hasFormalSignoff) {
      notes.push(`Missing appropriate formal institutional sign-off found in model solution (e.g. 'Yours sincerely,').`);
    }
  }

  if (register === 'informal' && (taskType === 'part4A' || taskType === 'general')) {
    const hasInformalGreeting = /^(Hi|Hey|Hello\s+[A-Za-z]+|Dear\s+[A-Za-z]+)/i.test(studentText.trim());
    if (!hasInformalGreeting) {
      notes.push(`Model solution uses a friendly casual opening (e.g., 'Hi [Name],') suitable for a peer or friend.`);
    }
  }

  return notes.join(' ');
}

const CORE_ENGLISH_WORDS = new Set([
  'a','about','above','accept','according','account','across','act','action','activity','actually','add','address',
  'advice','advise','after','again','against','age','agree','ahead','all','allow','almost','alone','along','already',
  'also','although','always','am','among','amount','an','and','angry','another','answer','any','anyone','anything',
  'anyway','apologize','apologise','appear','apply','appreciate','are','area','around','arrange','arrive','as','ask',
  'at','attend','attention','available','avoid','away','back','bad','badly','balance','be','because','become','been',
  'before','begin','behind','being','believe','below','benefit','best','better','between','big','book','both','break',
  'bring','brother','budget','build','bus','business','busy','but','buy','by','call','came','can','cancel','cannot',
  'car','care','career','careful','case','cause','center','centre','certain','certainly','chair','chance','change',
  'check','cheers','child','children','choice','choose','city','class','clean','clear','clearly','close','club','coffee',
  'cold','colleague','college','come','committee','common','community','company','complain','complaint','complete',
  'concern','concerned','condition','conference','confirm','consider','contact','continue','control','convenient',
  'cost','could','council','course','cover','create','current','currently','customer','cut','daily','date','day','days',
  'dead','deadline','deal','dear','decide','decision','definitely','delay','delayed','deliver','department','depend',
  'describe','design','despite','detail','details','develop','different','difficult','dinner','direct','disagree',
  'disappointed','discuss','discussion','do','does','doing','done','door','down','drive','due','during','each','early',
  'easy','eat','effect','effort','either','else','email','employee','end','enjoy','enough','ensure','enter','event',
  'events','ever','every','everyone','everything','example','excellent','except','excited','excuse','expect','expensive',
  'experience','explain','express','extra','face','facility','facilities','fact','fail','fair','faithfully','fall',
  'family','far','fast','feel','feeling','feelings','few','field','fill','final','finally','find','fine','finish',
  'first','fit','fix','flight','follow','following','food','for','forget','form','formal','forward','found','free',
  'friday','friend','friends','from','front','full','fully','fun','further','future','game','garden','gave','general',
  'get','give','glad','go','going','good','got','government','grateful','great','group','grow','guess','guy','had',
  'half','hall','hand','happen','happened','happy','hard','has','have','having','he','health','hear','heard','hello',
  'help','helpful','her','here','hey','hi','high','him','his','hobby','holiday','holidays','home','hope','hopefully',
  'hospital','hot','hotel','hour','hours','house','how','however','huge','hundred','i','idea','ideas','if','important',
  'improve','improvement','in','include','including','inconvenience','increase','indeed','inform','informal','information',
  'instead','interest','interested','interesting','into','invite','is','issue','issues','it','its','job','join','just',
  'keep','kind','kindly','knew','know','known','lack','land','large','last','late','later','latter','learn','least',
  'leave','left','less','let','letter','level','library','life','like','likely','line','list','listen','little','live',
  'local','long','look','looking','lose','loss','lot','lots','love','low','lunch','made','mail','main','mainly',
  'make','making','man','manage','management','manager','many','map','market','matter','may','maybe','me','meal','mean',
  'means','meantime','meet','meeting','member','members','mention','message','might','mind','minute','minutes','miss',
  'missed','mistake','modern','moment','monday','money','month','months','more','morning','most','mostly','move','moved',
  'much','must','my','myself','name','near','nearby','necessary','need','needs','neither','never','new','news','next',
  'nice','night','no','none','normal','not','note','notes','nothing','notice','now','number','offer','office','often',
  'ok','okay','old','on','once','one','only','open','opinion','opportunity','option','options','or','order','organise',
  'organize','other','others','our','out','outside','over','overall','own','page','paid','paper','park','part','particular',
  'party','pass','passed','past','pay','people','per','perfect','perhaps','period','permission','person','personal',
  'phone','place','plan','plans','play','please','pleased','point','policy','poor','popular','possible','possibly',
  'post','postpone','potential','practice','prefer','prepare','present','presentation','price','prices','private',
  'probably','problem','problems','process','product','products','professional','program','programme','progress','project',
  'promise','proposal','propose','provide','public','purpose','put','quality','question','questions','quick','quickly',
  'quite','rain','raise','range','rate','rather','reach','read','reading','ready','real','really','reason','reasons',
  'receive','received','recent','recently','recommend','record','reduce','refer','reference','refund','regard','regarding',
  'regards','register','regret','regular','regularly','related','relax','remain','remember','remove','renovation','repair',
  'reply','report','request','require','required','research','resident','residents','resolve','respect','respond',
  'response','responsibility','responsible','rest','restaurant','result','results','return','review','right','risk',
  'road','room','rule','rules','run','safe','safety','said','salary','same','saturday','save','saw','say','saying',
  'schedule','school','science','second','secretary','section','see','seem','seen','select','send','sense','sent',
  'sentence','serious','service','services','session','set','several','shall','share','she','short','should','show',
  'shown','side','sign','significant','similar','simple','simply','since','sincerely','sir','situation','six','size',
  'skill','skills','sleep','small','so','social','society','solution','some','someone','something','sometimes','soon',
  'sorry','sort','sound','space','speak','special','specific','spend','sport','sports','staff','stand','start','started',
  'state','statement','station','stay','step','steps','still','stop','stopped','store','story','street','stress','strong',
  'student','students','study','studying','subject','submit','submitted','such','suggest','suggestion','suggestions',
  'summer','sun','sunday','support','sure','surprise','system','table','take','taken','taking','talk','talking','task',
  'tasks','tax','tea','teach','teacher','team','tell','telling','ten','term','terms','test','text','than','thank',
  'thanks','that','the','their','them','themselves','then','there','therefore','these','they','thing','things','think',
  'thinking','third','this','those','though','thought','three','through','thursday','time','times','to','today','together',
  'told','tomorrow','tone','too','took','top','topic','total','touch','town','traffic','train','training','travel',
  'trip','true','truly','try','tuesday','turn','two','type','unable','under','understand','unfortunately','university',
  'unless','until','up','update','upon','urgent','us','use','used','useful','user','using','usually','value','various',
  'very','view','visit','visitor','volunteer','wait','walk','want','wanted','was','water','way','ways','we','weather',
  'website','wednesday','week','weekend','weekends','weeks','welcome','well','went','were','what','whatever','when',
  'where','whether','which','while','who','whole','whom','whose','why','wide','will','willing','win','wish','with',
  'within','without','woman','wonder','wonderful','word','words','work','worked','worker','workers','working','world',
  'worried','worry','worse','worst','worth','would','write','writing','written','wrong','wrote','year','years','yes',
  'yesterday','yet','you','young','your','yours','yourself'
]);

const STOPWORDS_FOR_RELEVANCE = new Set([
  'write','email','about','your','what','think','should','would','could','there','their','these','those','which',
  'where','when','with','from','that','this','have','been','were','will','they','them','some','many','more','most',
  'very','also','just','like','into','over','after','before','because','between','about','words','recommended','time',
  'minutes','friend','club','manager','member','members','letter','writing','informal','formal','feelings','situation'
]);

export interface Stage1ValidationResult {
  wordCount: number;
  wordCountStatus: 'empty' | 'too_short' | 'valid' | 'too_long';
  isGibberish: boolean;
  isRepetitive: boolean;
  isIrrelevant: boolean;
  isSeverelyInvalid: boolean;
  maxAllowedScore: number;
  issues: string[];
  suggestions: string[];
  mistakes: WritingMistake[];
}

function isLikelyEnglishWord(word: string): boolean {
  const w = word.toLowerCase();
  if (w.length === 1) return w === 'i' || w === 'a';
  if (CORE_ENGLISH_WORDS.has(w) || VALID_WORDS_WHITELIST.has(w) || SPELLING_DICTIONARY[w]) return true;

  // Morphological suffix stripping
  const stems = [
    w.replace(/(ings?|ed|es|s|ly|er|est|ment|tion|ness|able|ful|less)$/, ''),
    w.replace(/ies$/, 'y'),
    w.replace(/ied$/, 'y')
  ];
  for (const s of stems) {
    if (s.length >= 2 && (CORE_ENGLISH_WORDS.has(s) || VALID_WORDS_WHITELIST.has(s))) {
      return true;
    }
  }

  // Phonotactic sanity check for legitimate English words not in the 500-word core list
  if (!/[aeiouy]/i.test(w)) return false;
  if (/(.)\1{2,}/i.test(w)) return false;
  if (/[bcdfghjklmnpqrstvwxz]{5,}/i.test(w)) return false;
  if (/^[bcdfghjklmnpqrstvwxz]{4,}/i.test(w)) return false;
  const vowelCount = (w.match(/[aeiouy]/gi) || []).length;
  if (w.length >= 6 && vowelCount / w.length < 0.2) return false;
  return true;
}

export function validateWritingStage1(
  text: string,
  contextPrompt?: string,
  register: 'formal' | 'informal' | 'general' = 'formal',
  sampleAnswer?: string,
  taskType: 'part1' | 'part2' | 'part3' | 'part4A' | 'part4B' | 'general' = 'general',
  customRange?: { min: number; max: number }
): Stage1ValidationResult {
  const trimmed = (text || '').trim();
  const words = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;

  const minWords = customRange?.min ?? (taskType === 'part4A' ? 40 : taskType === 'part4B' ? 120 : 1);
  const maxWords = customRange?.max ?? (taskType === 'part4A' ? 60 : taskType === 'part4B' ? 150 : 999);

  let wordCountStatus: 'empty' | 'too_short' | 'valid' | 'too_long' = 'valid';
  if (wordCount === 0) wordCountStatus = 'empty';
  else if (wordCount < minWords) wordCountStatus = 'too_short';
  else if (wordCount > maxWords) wordCountStatus = 'too_long';

  const issues: string[] = [];
  const suggestions: string[] = [];
  const mistakes: WritingMistake[] = [];

  if (wordCount === 0) {
    return {
      wordCount: 0,
      wordCountStatus: 'empty',
      isGibberish: false,
      isRepetitive: false,
      isIrrelevant: false,
      isSeverelyInvalid: true,
      maxAllowedScore: 0,
      issues: ['No response was submitted.'],
      suggestions: [`Write a complete ${register} email of ${minWords}–${maxWords} words addressing all prompt requirements.`],
      mistakes: []
    };
  }

  // 1. Gibberish / non-English / keyboard-mashing detection
  const alphaWords = words
    .map((w) => w.replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, ''))
    .filter((w) => w.length > 0);

  let validEnglishCount = 0;
  let gibberishCount = 0;
  const gibberishTokens: string[] = [];

  for (const w of alphaWords) {
    if (isLikelyEnglishWord(w)) {
      validEnglishCount++;
    } else {
      gibberishCount++;
      if (gibberishTokens.length < 5) gibberishTokens.push(w);
    }
  }

  const gibberishRatio = alphaWords.length > 0 ? gibberishCount / alphaWords.length : 1;
  const isGibberish =
    alphaWords.length === 0 ||
    gibberishRatio >= 0.4 ||
    (gibberishCount >= 2 && validEnglishCount <= 2) ||
    (wordCount <= 5 && gibberishCount >= 1 && validEnglishCount === 0);

  if (isGibberish) {
    const snippet = gibberishTokens.join(' ') || trimmed.slice(0, 40);
    const idx = text.indexOf(snippet);
    mistakes.push({
      id: 'stage1-gibberish',
      original: snippet,
      replacement: '[Replace with meaningful English sentences]',
      type: 'clarity',
      explanation: 'Detected meaningless characters or unrecognized non-English words. Write clear, grammatical English sentences relevant to the prompt.',
      urduExplanation: 'بے معنی الفاظ یا کی بورڈ کے بے ترتیب حروف درج کیے گئے ہیں۔ براہِ کرم موضوع کے مطابق درست انگریزی جملے لکھیں۔',
      startIndex: idx >= 0 ? idx : 0,
      endIndex: idx >= 0 ? idx + snippet.length : snippet.length
    });
    issues.push('Response contains gibberish or unrecognized meaningless characters.');
    suggestions.push('Write genuine, meaningful English sentences that directly address the email prompt.');
    return {
      wordCount,
      wordCountStatus,
      isGibberish: true,
      isRepetitive: false,
      isIrrelevant: true,
      isSeverelyInvalid: true,
      maxAllowedScore: 4,
      issues,
      suggestions,
      mistakes
    };
  }

  // 2. Repeated meaningless words / spam detection
  const lowerTokens = alphaWords.map((w) => w.toLowerCase());
  const uniqueTokens = new Set(lowerTokens);
  const uniqueRatio = lowerTokens.length > 0 ? uniqueTokens.size / lowerTokens.length : 0;
  let maxConsecutiveRepeat = 1;
  let curRepeat = 1;
  for (let i = 1; i < lowerTokens.length; i++) {
    if (lowerTokens[i] === lowerTokens[i - 1]) {
      curRepeat++;
      if (curRepeat > maxConsecutiveRepeat) maxConsecutiveRepeat = curRepeat;
    } else {
      curRepeat = 1;
    }
  }
  const isRepetitive = (lowerTokens.length >= 8 && uniqueRatio < 0.35) || maxConsecutiveRepeat >= 4;
  if (isRepetitive) {
    issues.push('Response relies heavily on repeated words rather than varied, meaningful content.');
    suggestions.push('Avoid repeating the same words; develop distinct points across clear sentences.');
  }

  // 3. Topic relevance is evaluated by the AI examiner (no brittle keyword-overlap heuristic)
  const isIrrelevant = false;

  // 4. Word count & completeness caps
  let maxAllowedScore = 100;
  if (isRepetitive) maxAllowedScore = Math.min(maxAllowedScore, 15);

  if (taskType === 'part4A') {
    if (wordCount < 10) maxAllowedScore = Math.min(maxAllowedScore, 12);
    else if (wordCount < 20) maxAllowedScore = Math.min(maxAllowedScore, 32);
    else if (wordCount < 35) maxAllowedScore = Math.min(maxAllowedScore, 55);
    else if (wordCount < minWords) maxAllowedScore = Math.min(maxAllowedScore, 75);
    else if (wordCount > maxWords + 20) maxAllowedScore = Math.min(maxAllowedScore, 78);
    else if (wordCount > maxWords) maxAllowedScore = Math.min(maxAllowedScore, 88);
  } else if (taskType === 'part4B') {
    if (wordCount < 15) maxAllowedScore = Math.min(maxAllowedScore, 10);
    else if (wordCount < 40) maxAllowedScore = Math.min(maxAllowedScore, 30);
    else if (wordCount < 80) maxAllowedScore = Math.min(maxAllowedScore, 55);
    else if (wordCount < minWords) maxAllowedScore = Math.min(maxAllowedScore, 74);
    else if (wordCount > maxWords + 25) maxAllowedScore = Math.min(maxAllowedScore, 78);
    else if (wordCount > maxWords) maxAllowedScore = Math.min(maxAllowedScore, 88);
  }

  if (wordCountStatus === 'too_short') {
    issues.push(`Response is too short (${wordCount} words; target is ${minWords}–${maxWords} words).`);
    suggestions.push(`Expand your response to ${minWords}–${maxWords} words so all required details are covered.`);
  } else if (wordCountStatus === 'too_long') {
    issues.push(`Response exceeds the word limit (${wordCount} words; target is ${minWords}–${maxWords} words).`);
    suggestions.push(`Trim unnecessary details to stay within ${minWords}–${maxWords} words.`);
  }

  // 5. Email structure & register checks (for Part 4A / 4B)
  if (taskType === 'part4A' || taskType === 'part4B') {
    const hasGreeting = /^(hi|hey|hello|dear)\b/i.test(trimmed);
    const hasSignOff = /(regards|sincerely|faithfully|best wishes|take care|cheers|love|best|see you|talk soon|yours)\b/i.test(trimmed);
    if (!hasGreeting) {
      maxAllowedScore = Math.min(maxAllowedScore, 82);
      issues.push('Missing an appropriate email greeting.');
      suggestions.push(
        register === 'formal'
          ? 'Open with a formal salutation such as "Dear Sir/Madam," or "Dear [Title/Name],".'
          : 'Start with a friendly greeting such as "Hi [Name]," or "Hey [Name],".'
      );
    }
    if (!hasSignOff) {
      maxAllowedScore = Math.min(maxAllowedScore, 84);
      issues.push('Missing an appropriate email closing / sign-off.');
      suggestions.push(
        register === 'formal'
          ? 'End with a formal closing such as "Yours sincerely," or "Yours faithfully,".'
          : 'End with a warm informal closing such as "Take care," or "Best wishes,".'
      );
    }
  }

  return {
    wordCount,
    wordCountStatus,
    isGibberish,
    isRepetitive,
    isIrrelevant,
    isSeverelyInvalid: isRepetitive || maxAllowedScore <= 15,
    maxAllowedScore,
    issues,
    suggestions,
    mistakes
  };
}

/**
 * Client-Side Linguistic Analyzer
 * Analyzes student's text, locates all spelling, grammar, punctuation, sentence structure,
 * word choice, clarity, and tone mistakes, calculates offsets, and crafts an improved full version.
 */
export function analyzeTextClientSide(
  text: string,
  contextPrompt?: string,
  register: 'formal' | 'informal' | 'general' = 'formal',
  sampleAnswer?: string,
  taskType: 'part1' | 'part2' | 'part3' | 'part4A' | 'part4B' | 'general' = 'general',
  customRange?: { min: number; max: number }
): WritingFeedbackResult {
  const stage1 = validateWritingStage1(text, contextPrompt, register, sampleAnswer, taskType, customRange);

  if (stage1.wordCount === 0 || stage1.isGibberish) {
    const invalidScore = stage1.isGibberish ? Math.min(4, stage1.maxAllowedScore) : 0;
    return {
      originalText: text || '',
      mistakes: [],
      improvedFullAnswer:
        stage1.wordCount === 0
          ? 'No response was submitted.'
          : 'No corrected version can be generated because the submitted text consists of gibberish or meaningless characters rather than a genuine attempt.',
      benchmarkModelAnswer: sampleAnswer,
      benchmarkComparisonNotes: stage1.issues.join(' '),
      score: invalidScore,
      cefrGrade: 'A0',
      bandRating: stage1.wordCount === 0 ? 'Unattempted' : 'A0 / Invalid',
      toneRegister: register === 'informal' ? 'Informal' : 'Formal',
      grammarScore: 0,
      vocabularyScore: 0,
      cohesionScore: 0,
      taskAchievementScore: 0,
      wordCount: stage1.wordCount,
      wordCountStatus: stage1.wordCountStatus,
      validationIssues: stage1.issues,
      grammarSyntaxReview:
        stage1.wordCount === 0
          ? 'No response was submitted for grammar, vocabulary, spelling, or punctuation evaluation.'
          : 'Submitted text contains gibberish, random characters, or meaningless repetition and cannot be assessed as valid English.',
      topicRelevanceReview:
        stage1.wordCount === 0
          ? 'Task requirements were not addressed because no answer was provided.'
          : 'Response does not address the given prompt or fulfill the task requirements.',
      weaknessAreas: stage1.issues,
      improvementSuggestions: stage1.suggestions,
      summaryFeedback: stage1.issues.join(' '),
      urduSummary:
        stage1.wordCount === 0
          ? 'کوئی جواب درج نہیں کیا گیا۔'
          : 'بے معنی یا غلط الفاظ درج کیے گئے ہیں۔ براہِ کرم موضوع کے مطابق درست انگریزی میں مکمل ای میل لکھیں۔'
    };
  }

  const mistakes: WritingMistake[] = [];
  let mistakeCounter = 1;

  // 1. Check for Spelling Mistakes
  const wordRegex = /\b[A-Za-z]+(?:'[A-Za-z]+)?\b/g;
  let wordMatch: RegExpExecArray | null;

  while ((wordMatch = wordRegex.exec(text)) !== null) {
    const rawWord = wordMatch[0];
    const lowerWord = rawWord.toLowerCase();
    const startIndex = wordMatch.index;
    const endIndex = startIndex + rawWord.length;

    // Never flag whitelisted words, common valid accounting words, or Pakistani cities
    if (VALID_WORDS_WHITELIST.has(lowerWord)) {
      continue;
    }

    if (SPELLING_DICTIONARY[lowerWord]) {
      let correctedWord = SPELLING_DICTIONARY[lowerWord];
      // Preserve case
      if (rawWord[0] === rawWord[0].toUpperCase()) {
        correctedWord = correctedWord.charAt(0).toUpperCase() + correctedWord.slice(1);
      }

      mistakes.push({
        id: `spelling-${mistakeCounter++}`,
        original: rawWord,
        replacement: correctedWord,
        type: 'spelling',
        explanation: `Spelling mistake: '${rawWord}' should be correctly spelled as '${correctedWord}'.`,
        urduExplanation: `'${rawWord}' کے ہجے (Spelling) غلط ہیں، درست ہجے '${correctedWord}' ہیں۔`,
        startIndex,
        endIndex
      });
    }
  }

  // 2. Check for Grammar, Sentence Structure, Word Choice, Punctuation, Clarity, and Tone Rules
  for (const rule of GRAMMAR_AND_STYLE_RULES) {
    // If Part 1: skip tone, contractions, and stylistic rules (only real spelling/grammar)
    if (taskType === 'part1' && (rule.type === 'tone' || rule.type === 'clarity')) {
      continue;
    }

    // If informal register or Part 3 (club chat): allow contractions and casual phrases
    if ((register === 'informal' || taskType === 'part3') && rule.type === 'tone' && rule.explanation.includes('contractions')) {
      continue;
    }

    let match: RegExpExecArray | null;
    rule.pattern.lastIndex = 0; // reset regex state
    while ((match = rule.pattern.exec(text)) !== null) {
      const matchText = match[0];
      const startIndex = match.index;
      const endIndex = startIndex + matchText.length;

      // Ensure not already overlapping an existing mistake
      const alreadyCaptured = mistakes.some(
        m => (startIndex >= m.startIndex && startIndex < m.endIndex) ||
             (endIndex > m.startIndex && endIndex <= m.endIndex)
      );

      if (!alreadyCaptured) {
        let replacement = rule.replacement;
        if (rule.type === 'capitalization' && rule.replacement === '$1' && match[1]) {
          replacement = match[1].charAt(0).toUpperCase() + match[1].slice(1);
        } else if (rule.replacement === '$1' && match[1]) {
          replacement = match[1];
        } else if (rule.replacement.includes('$1') && match[1]) {
          replacement = rule.replacement.replace('$1', match[1]);
          if (rule.replacement.includes('$2') && match[2]) {
            replacement = replacement.replace('$2', match[2]);
          }
        }

        // Match case if replacement is simple
        if (matchText[0] === matchText[0].toUpperCase() && replacement[0] !== replacement[0].toUpperCase()) {
          replacement = replacement.charAt(0).toUpperCase() + replacement.slice(1);
        }

        mistakes.push({
          id: `rule-${mistakeCounter++}`,
          original: matchText,
          replacement,
          type: rule.type,
          explanation: rule.explanation,
          urduExplanation: rule.urduExplanation,
          startIndex,
          endIndex
        });
      }
    }
  }

  // 3. Sentence-level capitalization & polite inquiry punctuation (for emails & Writing Hub)
  if (taskType !== 'part1') {
    const trimmed = text.trim();
    if (trimmed.length > 0 && /^[a-z]/.test(trimmed)) {
      const firstIdx = text.indexOf(trimmed[0]);
      const alreadyCaptured = mistakes.some(m => firstIdx >= m.startIndex && firstIdx < m.endIndex);
      if (!alreadyCaptured) {
        mistakes.push({
          id: `cap-${mistakeCounter++}`,
          original: trimmed[0],
          replacement: trimmed[0].toUpperCase(),
          type: 'capitalization',
          explanation: 'Sentences and formal emails must begin with a capital letter.',
          urduExplanation: 'جملے یا خط کا پہلا حرف ہمیشہ کیپٹل (بڑا) ہونا چاہیے۔',
          startIndex: firstIdx,
          endIndex: firstIdx + 1
        });
      }
    }

    // Check sentence start after a period
    const sentenceStartRegex = /([.!?]\s+)([a-z])/g;
    let sMatch: RegExpExecArray | null;
    while ((sMatch = sentenceStartRegex.exec(text)) !== null) {
      const letterIndex = sMatch.index + sMatch[1].length;
      const alreadyCaptured = mistakes.some(m => letterIndex >= m.startIndex && letterIndex < m.endIndex);
      if (!alreadyCaptured) {
        mistakes.push({
          id: `cap-${mistakeCounter++}`,
          original: sMatch[2],
          replacement: sMatch[2].toUpperCase(),
          type: 'capitalization',
          explanation: 'The first word following a sentence-ending period must begin with a capital letter.',
          urduExplanation: 'فل اسٹاپ کے بعد نئے جملے کا پہلا لفظ کیپٹل حرف سے شروع کریں۔',
          startIndex: letterIndex,
          endIndex: letterIndex + 1
        });
      }
    }
  }

  // Direct polite request question mark check in emails
  if (taskType === 'part4A' || taskType === 'part4B' || taskType === 'general') {
    const questionRegex = /\b(could you please [^.!?\n]+|can you please [^.!?\n]+|would you mind [^.!?\n]+|may i ask [^.!?\n]+)(\.)/gi;
    let qMatch: RegExpExecArray | null;
    while ((qMatch = questionRegex.exec(text)) !== null) {
      const dotIndex = qMatch.index + qMatch[0].length - 1;
      const alreadyCaptured = mistakes.some(m => dotIndex >= m.startIndex && dotIndex < m.endIndex);
      if (!alreadyCaptured) {
        mistakes.push({
          id: `punct-${mistakeCounter++}`,
          original: '.',
          replacement: '?',
          type: 'punctuation',
          explanation: "Direct polite requests and inquiries require a question mark ('?') rather than a period.",
          urduExplanation: "سوالیہ یا استفساری جملے کے اختتام پر سوالیہ نشان (?) لگانا لازمی ہے۔",
          startIndex: dotIndex,
          endIndex: dotIndex + 1
        });
      }
    }
  }

  // 3. Check for contractions in formal register (ONLY in formal emails like Task 4B, never in Part 1, 2, or 3)
  if (register === 'formal' && taskType !== 'part1' && taskType !== 'part2' && taskType !== 'part3') {
    const formalContractions: Record<string, string> = {
      "don't": "do not",
      "can't": "cannot",
      "won't": "will not",
      "didn't": "did not",
      "isn't": "is not",
      "aren't": "are not",
      "we'll": "we will",
      "i'm": "I am",
      "i've": "I have",
      "they're": "they are",
      "it's": "it is"
    };

    for (const [contraction, expansion] of Object.entries(formalContractions)) {
      const cRegex = new RegExp(`\\b${contraction}\\b`, 'gi');
      let cMatch: RegExpExecArray | null;
      while ((cMatch = cRegex.exec(text)) !== null) {
        const startIndex = cMatch.index;
        const endIndex = startIndex + cMatch[0].length;
        const alreadyCaptured = mistakes.some(
          m => (startIndex >= m.startIndex && startIndex < m.endIndex) ||
               (endIndex > m.startIndex && endIndex <= m.endIndex)
        );

        if (!alreadyCaptured) {
          const raw = cMatch[0];
          let rep = expansion;
          if (raw[0] === raw[0].toUpperCase()) {
            rep = rep.charAt(0).toUpperCase() + rep.slice(1);
          }
          mistakes.push({
            id: `tone-${mistakeCounter++}`,
            original: raw,
            replacement: rep,
            type: 'tone',
            explanation: `Formal register requires avoiding contractions like '${raw}'. Use the full form '${rep}'.`,
            urduExplanation: `باضابطہ تحریر میں شارٹ فارم (Contraction) سے پرہیز کریں اور '${rep}' مکمل لکھیں۔`,
            startIndex,
            endIndex
          });
        }
      }
    }
  }

  // 4. Check for missing terminal punctuation
  // CRITICAL FIX: Eliminate false full-stop (.) errors!
  // In Part 1: Form field entries (1-5 words) do NOT require full stops (e.g. "Accountant", "Lahore, Pakistan", "Reading books").
  // In Part 2 and Part 3: Short responses, conversational chat messages, or single clauses do NOT require strict periods.
  // Terminal punctuation is ONLY checked for formal continuous emails/paragraphs (Task 4B, Task 4A) with 10+ words.
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  const isPart123 = taskType === 'part1' || taskType === 'part2' || taskType === 'part3';
  const shouldCheckTerminalPunctuation = !isPart123 && wordCount >= 10 && (taskType === 'part4B' || taskType === 'part4A' || taskType === 'general');

  if (shouldCheckTerminalPunctuation) {
    const trimmed = text.trim();
    if (trimmed.length > 0 && !/[.!?]$/.test(trimmed)) {
      const lastChar = trimmed.slice(-1);
      const lastIndex = text.lastIndexOf(lastChar);
      mistakes.push({
        id: `punct-${mistakeCounter++}`,
        original: lastChar,
        replacement: `${lastChar}.`,
        type: 'punctuation',
        explanation: 'Formal paragraph lacks terminal punctuation. Add a concluding period.',
        urduExplanation: 'باضابطہ پیراگراف کے اختتام پر فل اسٹاپ (.) لگانا لازمی ہے۔',
        startIndex: lastIndex,
        endIndex: lastIndex + 1
      });
    }
  }

  // Sort mistakes by startIndex
  mistakes.sort((a, b) => a.startIndex - b.startIndex);

  // 5. Generate the Improved Full Answer
  let improvedFullAnswer = text;
  const reversedMistakes = [...mistakes].sort((a, b) => b.startIndex - a.startIndex);
  for (const m of reversedMistakes) {
    improvedFullAnswer =
      improvedFullAnswer.slice(0, m.startIndex) +
      m.replacement +
      improvedFullAnswer.slice(m.endIndex);
  }

  // Clean up punctuation and spacing in improved version
  improvedFullAnswer = improvedFullAnswer
    .replace(/\s+([.,!?;:])/g, '$1')
    .replace(/([.,!?;:])(?=[A-Za-z])/g, '$1 ')
    .replace(/\s{2,}/g, ' ')
    .trim();

  // Ensure capitalization of sentence starts
  improvedFullAnswer = improvedFullAnswer.replace(/(^\s*|[.!?]\s+)([a-z])/g, (_, p1, p2) => p1 + p2.toUpperCase());

  // Calculate scores based on Stage 1 deterministic validation + error density
  const totalMistakes = mistakes.length;

  let baseScore = 92;
  if (taskType === 'part1') {
    baseScore = totalMistakes === 0 ? 100 : Math.max(40, 100 - totalMistakes * 15);
  } else if (taskType === 'part2' || taskType === 'part3') {
    baseScore = totalMistakes === 0 ? 96 : Math.max(40, 94 - totalMistakes * 8);
  } else {
    baseScore -= totalMistakes * 6;
    if (stage1.issues.length > 0 && totalMistakes === 0) {
      baseScore -= Math.min(20, stage1.issues.length * 8);
    }
    baseScore = Math.max(5, Math.min(96, baseScore));
  }

  // Enforce strict Stage 1 deterministic cap (prevents high scores on short/repetitive/irrelevant text)
  baseScore = Math.min(baseScore, stage1.maxAllowedScore);

  let bandRating = 'CA Professional';
  if (baseScore < 15) bandRating = 'A0 / Invalid';
  else if (baseScore < 45) bandRating = 'Beginner (A1/A2)';
  else if (baseScore < 65) bandRating = 'Intermediate (B1)';
  else if (baseScore < 80) bandRating = 'Upper-Intermediate (B2)';

  const grammarErrors = mistakes.filter(m => m.type === 'grammar' || m.type === 'sentence_structure' || m.type === 'subject_verb_agreement').length;
  const spellingErrors = mistakes.filter(m => m.type === 'spelling').length;
  const toneErrors = mistakes.filter(m => m.type === 'tone' || m.type === 'word_choice' || m.type === 'formatting').length;
  const clarityErrors = mistakes.filter(m => m.type === 'clarity').length;

  const capSubscore = (raw: number) => Math.min(raw, Math.max(10, stage1.maxAllowedScore));
  const grammarScore = capSubscore(Math.max(10, 94 - grammarErrors * 10));
  const vocabularyScore = capSubscore(Math.max(10, 94 - (spellingErrors * 10 + toneErrors * 6)));
  const cohesionScore = capSubscore(Math.max(10, 90 - (totalMistakes * 4 + clarityErrors * 6)));
  const taskAchievementScore = Math.min(stage1.maxAllowedScore, stage1.isIrrelevant ? 15 : stage1.wordCountStatus === 'valid' ? 92 : 55);

  const detectedCategories: string[] = [];
  if (grammarErrors > 0) detectedCategories.push(`${grammarErrors} grammar/structure`);
  if (spellingErrors > 0) detectedCategories.push(`${spellingErrors} spelling`);
  if (toneErrors > 0) detectedCategories.push(`${toneErrors} word choice/tone/formatting`);
  if (clarityErrors > 0) detectedCategories.push(`${clarityErrors} clarity`);

  const allSuggestions = [...stage1.suggestions];
  if (totalMistakes > 0) {
    allSuggestions.push(`Fix the ${totalMistakes} highlighted ${detectedCategories.join(', ')} issue(s) shown in the mistake breakdown.`);
  }

  const summaryFeedback =
    stage1.issues.length > 0
      ? `${stage1.issues.join(' ')}${totalMistakes > 0 ? ` Additionally, detected ${totalMistakes} writing issue(s) (${detectedCategories.join(', ')}).` : ''}`
      : totalMistakes === 0
      ? (taskType === 'part1'
          ? 'Valid, concise response accurately provided with correct spelling.'
          : 'Strong response! Demonstrates grammatical accuracy, appropriate vocabulary choice, and compliant tone register.')
      : `Identified ${totalMistakes} writing ${totalMistakes === 1 ? 'issue' : 'issues'} (${detectedCategories.join(', ')}). Review the highlighted errors below and examine how the improved version aligns with the suggested answer.`;

  const urduSummary =
    stage1.issues.length > 0
      ? `آپ کی تحریر میں اہم مسائل نوٹ کیے گئے ہیں: ${stage1.issues.join(' ')}`
      : totalMistakes === 0
      ? (taskType === 'part1'
          ? 'بہترین جواب! معلومات بالکل درست اور واضح فراہم کی گئی ہیں۔'
          : 'شاندار تحریر! گرامر اور الفاظ کا چناؤ بالکل درست ہے۔')
      : `آپ کی تحریر میں ${totalMistakes} غلطیاں نوٹ کی گئی ہیں۔ ہر غلطی کی تصحیح اور مکمل بہتر ورژن نیچے فراہم کر دیا گیا ہے۔`;

  const benchmarkNotes = generateBenchmarkComparisonNotes(text, sampleAnswer, undefined, register, taskType);

  const calibratedCefr = scoreToCefrGrade(baseScore);
  const grammarSyntaxReview =
    mistakes.length === 0
      ? 'Grammar, sentence structure, spelling, and punctuation are generally accurate with no major mechanical faults detected.'
      : `Detected ${mistakes.length} overall language/mechanical area(s) to refine across grammar, spelling, punctuation, or register.`;
  const topicRelevanceReview =
    stage1.issues.length > 0
      ? stage1.issues.join(' ')
      : 'The response addresses the main task prompt and maintains appropriate context.';

  return {
    originalText: text,
    mistakes: [],
    improvedFullAnswer,
    benchmarkModelAnswer: sampleAnswer,
    benchmarkComparisonNotes: benchmarkNotes,
    score: baseScore,
    cefrGrade: calibratedCefr,
    bandRating,
    toneRegister: register === 'formal' ? 'Formal' : register === 'informal' ? 'Informal' : 'Formal',
    grammarScore,
    vocabularyScore,
    cohesionScore,
    taskAchievementScore,
    wordCount: stage1.wordCount,
    wordCountStatus: stage1.wordCountStatus,
    validationIssues: stage1.issues,
    grammarSyntaxReview,
    topicRelevanceReview,
    weaknessAreas: stage1.issues.length > 0 ? stage1.issues : allSuggestions.slice(0, 2),
    improvementSuggestions: allSuggestions,
    summaryFeedback,
    urduSummary
  };
}

/**
 * Async Writing Evaluation
 * Two-stage evaluation:
 * Stage 1: Deterministic validation (empty, gibberish, repetition, relevance, word limits, structure).
 * Stage 2: Gemini AI qualitative assessment using WRITING_MARKING_GUIDE, capped by Stage 1 rules.
 */
export async function analyzeWritingWithMistakes(
  text: string,
  scenarioContext?: {
    title?: string;
    prompt?: string;
    recipient?: string;
    sampleAnswer?: string;
    taskType?: 'part1' | 'part2' | 'part3' | 'part4A' | 'part4B' | 'general';
    customRange?: { min: number; max: number };
    contextNotice?: string;
  },
  targetRegister: 'formal' | 'informal' | 'general' = 'formal'
): Promise<WritingFeedbackResult> {
  const taskType = scenarioContext?.taskType || 'general';
  const isShortOrInformalPart = taskType === 'part1' || taskType === 'part2' || taskType === 'part3';

  const stage1 = validateWritingStage1(
    text,
    `${scenarioContext?.prompt || ''} ${scenarioContext?.contextNotice || ''}`,
    targetRegister,
    scenarioContext?.sampleAnswer,
    taskType,
    scenarioContext?.customRange
  );

  // Stage 1 hard stop: never award AI marks for empty or gibberish text
  if (stage1.wordCount === 0 || stage1.isGibberish) {
    return analyzeTextClientSide(
      text,
      `${scenarioContext?.prompt || ''} ${scenarioContext?.contextNotice || ''}`,
      targetRegister,
      scenarioContext?.sampleAnswer,
      taskType,
      scenarioContext?.customRange
    );
  }

  const systemPrompt = `You are a Senior Lead Examiner for ICAP English Communication Skills (ECS) and Aptis Writing.
Perform a deep, criterion-based assessment of the student's submitted response against the exact task prompt, target register, and required word limit.

1. DEEP ERROR DETECTION (do NOT overlook subtle mistakes; do NOT invent mistakes in grammatically correct sentences):
   Examine:
   - Grammar: verb tenses, subject-verb agreement, articles (a/an/the), prepositions, conjunctions, conditionals, clauses, sentence fragments, run-ons, awkward constructions.
   - Spelling: all spelling errors, including less common mistakes.
   - Punctuation & capitalization.
   - Vocabulary: imprecise word choices, repetition, inappropriate expressions, limited range.
   - Coherence & cohesion: logical flow, linking words, paragraph organization.
   - Register & tone: formal, informal, or semi-formal conventions (e.g., no contractions in formal emails; appropriate greeting and sign-off).
   - Task relevance & completeness: whether the student actually answered the given question and addressed every requirement.

2. TRANSPARENT CRITERION-BASED RUBRIC (0-100 for each criterion; NO fixed starting score or default high marks):
   - taskAchievementScore: 0-100 (If off-topic/ignores the prompt, MUST be <= 20; if missing key requirements or severely short/over-length, penalize proportionally).
   - grammarScore: 0-100 (If 10+ basic grammar errors, MUST be <= 48; if frequent basic errors in tense/SVA/articles, MUST be <= 55).
   - vocabularyScore: 0-100 (Range, collocation accuracy, register fit).
   - cohesionScore: 0-100 (Logical flow, linking devices, paragraphing).
   - mechanicsScore: 0-100 (Spelling, punctuation, capitalization).
   - toneFormatScore: 0-100 (Greeting, closing, email format, formal/informal register).

3. GENUINE CEFR GRADING (estimated practice assessment):
   - C1 (88-100): Virtually error-free, sophisticated syntax & vocabulary, seamless cohesion, full task & register mastery.
   - B2 (72-87): Clear, well-organized, good grammatical control (only occasional minor slips, NO frequent basic errors), appropriate register, full task coverage within limits.
   - B1 (52-71): Understandable & on-topic, conveys main ideas, but noticeable errors in grammar/spelling/vocabulary or limited complexity.
   - A2 (30-51): Basic sentences with frequent basic grammatical/spelling errors, limited vocabulary, weak cohesion, or partial task completion.
   - A1 (10-29): Fragmented/very simple phrases, severe grammar/spelling breakdowns, minimal communication.
   - A0 (0-9): Empty, gibberish, or completely off-topic/meaningless.
   NEVER award B2 or C1 simply for length or isolated advanced words if frequent basic grammatical/spelling errors are present.

4. DETAILED EXAMINER FEEDBACK (explain important recurring weaknesses with short quoted examples from the student's text; do NOT list trivial non-errors):
   - summaryFeedback: Concise overall performance summary.
   - grammarSyntaxReview: Dedicated grammar & syntax assessment.
   - vocabularyReview: Dedicated vocabulary range & accuracy assessment.
   - spellingPunctuationReview: Dedicated spelling, punctuation & capitalization assessment.
   - topicRelevanceReview: Dedicated task achievement & relevance assessment.
   - cohesionOrganizationReview: Dedicated coherence, linking & organization assessment.
   - weaknessAreas: Array of 2-5 main recurring weaknesses with short quoted examples from the student's response.
   - improvementSuggestions: Array of 2-5 specific, actionable recommendations.
   - mistakes: Array of genuine errors ONLY (empty array [] if error-free; NEVER invent errors in correct sentences or flag acceptable English expressions, and NEVER duplicate the same mistake). Each item MUST include:
     * "original": exact wrong snippet from student text
     * "replacement": corrected snippet
     * "type": "grammar"|"spelling"|"punctuation"|"capitalization"|"word_choice"|"sentence_structure"|"clarity"|"tone"|"formatting"|"subject_verb_agreement"
     * "category": specific label such as "Grammar – Subject-Verb Agreement", "Grammar – Tense", "Grammar – Articles", "Grammar – Prepositions", "Spelling – Typo", "Punctuation – Comma/Capitalization", "Vocabulary – Collocation", "Tone & Register"
     * "explanation": specific grammatical/linguistic rule explaining WHY it is wrong (e.g. "With the third-person singular subject 'She', the present simple verb requires -s."). NEVER write generic text like "Grammar is incorrect".
   - strengths: Array of 2-4 specific things the student did well (accurate structures, clear ideas, good register, etc.).

5. TWO SEPARATE REWRITTEN VERSIONS (never change the original task or invent unrelated content):
   - correctedVersion (Version A): Preserve the student's original meaning and sentence structure as closely as possible while correcting ALL genuine grammar, spelling, punctuation, article, preposition, and register mistakes.
   - improvedFullAnswer (Version B): Rewrite the response in natural, accurate, well-organized English while strictly maintaining the required word limit, task instructions, and formal/informal email conventions (Subject, Greeting, Body, Closing where required).

CRITICAL: Return ONLY valid JSON matching this schema:
{
  "summaryFeedback": "...",
  "grammarSyntaxReview": "...",
  "vocabularyReview": "...",
  "spellingPunctuationReview": "...",
  "topicRelevanceReview": "...",
  "cohesionOrganizationReview": "...",
  "weaknessAreas": ["Weakness with short quote example..."],
  "strengths": ["Specific strength observed in student's writing..."],
  "improvementSuggestions": ["Specific recommendation..."],
  "mistakes": [
    {
      "original": "exact wrong snippet",
      "replacement": "corrected snippet",
      "type": "subject_verb_agreement",
      "category": "Grammar – Subject-Verb Agreement",
      "explanation": "Specific rule explanation..."
    }
  ],
  "correctedVersion": "Version A preserving student meaning & structure with all errors fixed...",
  "improvedFullAnswer": "Version B natural, polished rewrite within required word limit and tone...",
  "taskAchievementScore": 78,
  "grammarScore": 74,
  "vocabularyScore": 76,
  "cohesionScore": 75,
  "mechanicsScore": 72,
  "toneFormatScore": 80,
  "criterionReasons": {
    "taskAchievement": "Why marks were awarded/deducted for task achievement...",
    "grammar": "Why marks were awarded/deducted for grammar...",
    "vocabulary": "Why marks were awarded/deducted for vocabulary...",
    "cohesion": "Why marks were awarded/deducted for coherence...",
    "mechanics": "Why marks were awarded/deducted for spelling/punctuation...",
    "toneFormat": "Why marks were awarded/deducted for tone/format..."
  },
  "toneRegister": "Formal",
  "cefrGrade": "B2",
  "urduSummary": "مختصر اردو خلاصہ"
}`;

  const userPrompt = `Context/Prompt: "${scenarioContext?.title || ''} - ${scenarioContext?.prompt || 'Business & Exam Writing'}"
Context Notice: "${scenarioContext?.contextNotice || 'N/A'}"
Task Type: ${taskType} (Task Max Marks: ${TASK_MAX_MARKS[taskType] ?? 100})
Target Register: ${targetRegister}
Required Word Range: ${scenarioContext?.customRange ? `${scenarioContext.customRange.min}-${scenarioContext.customRange.max} words` : 'Follow ICAP ECS task limits'}
Rule: Do NOT deduct twice for the same underlying mistake across multiple criteria without justification.
Suggested Benchmark Model Answer (for topic reference only):
"""
${scenarioContext?.sampleAnswer || 'N/A'}
"""
Student Submitted Text (${stage1.wordCount} words):
"""
${text}
"""`;

  const aiResponse = await callGeminiStrict<any>(systemPrompt, userPrompt, 'gemini-3.1-flash-lite');

  const correctedVer = typeof aiResponse?.correctedVersion === 'string' ? aiResponse.correctedVersion.trim() : '';
  const improvedAnswer =
    aiResponse?.improvedFullAnswer ||
    aiResponse?.improvedAnswer ||
    aiResponse?.improvedText ||
    aiResponse?.revisedAnswer;

  const clamp100 = (val: unknown, fallbackVal: number) =>
    typeof val === 'number' && !Number.isNaN(val) ? Math.max(0, Math.min(100, Math.round(val))) : fallbackVal;

  const taskScore = clamp100(aiResponse?.taskAchievementScore, typeof aiResponse?.score === 'number' ? aiResponse.score : -1);
  const gramScore = clamp100(aiResponse?.grammarScore, taskScore);
  const vocabScore = clamp100(aiResponse?.vocabularyScore, taskScore);
  const cohScore = clamp100(aiResponse?.cohesionScore, taskScore);
  const mechScore = clamp100(aiResponse?.mechanicsScore, gramScore);
  const toneScore = clamp100(aiResponse?.toneFormatScore, taskScore);

  if (
    !aiResponse ||
    taskScore < 0 ||
    !improvedAnswer ||
    typeof improvedAnswer !== 'string'
  ) {
    throw new Error('AI Examiner returned an incomplete evaluation response. Please retry.');
  }

  const reasons = aiResponse.criterionReasons || {};
  const rubric = computeRubricMarks(
    taskType,
    {
      taskAchievement: taskScore,
      grammar: gramScore,
      vocabulary: vocabScore,
      cohesion: cohScore,
      mechanics: mechScore,
      toneFormat: toneScore
    },
    {
      taskAchievement: typeof reasons.taskAchievement === 'string' ? reasons.taskAchievement : undefined,
      grammar: typeof reasons.grammar === 'string' ? reasons.grammar : undefined,
      vocabulary: typeof reasons.vocabulary === 'string' ? reasons.vocabulary : undefined,
      cohesion: typeof reasons.cohesion === 'string' ? reasons.cohesion : undefined,
      mechanics: typeof reasons.mechanics === 'string' ? reasons.mechanics : undefined,
      toneFormat: typeof reasons.toneFormat === 'string' ? reasons.toneFormat : undefined
    },
    stage1.maxAllowedScore,
    aiResponse.cefrGrade
  );

  const parsedScore = rubric.percentage;
  const calibratedCefr = rubric.cefrGrade;

  let resolvedBand = 'Estimated B2 (Upper-Intermediate)';
  if (parsedScore < 10) resolvedBand = 'A0 / Invalid';
  else if (parsedScore < 30) resolvedBand = 'Estimated A1 (Beginner)';
  else if (parsedScore < 52) resolvedBand = 'Estimated A2 (Elementary)';
  else if (parsedScore < 72) resolvedBand = 'Estimated B1 (Intermediate)';
  else if (parsedScore < 88) resolvedBand = 'Estimated B2 (Upper-Intermediate)';
  else resolvedBand = 'Estimated C1 (Advanced)';

  const aiWeaknesses = Array.isArray(aiResponse.weaknessAreas)
    ? aiResponse.weaknessAreas.filter((w: unknown) => typeof w === 'string' && w.trim())
    : [];
  const mergedWeaknesses = Array.from(new Set([...(stage1.issues || []), ...aiWeaknesses]));

  const aiSuggestions = Array.isArray(aiResponse.improvementSuggestions)
    ? aiResponse.improvementSuggestions.filter((s: unknown) => typeof s === 'string' && s.trim())
    : stage1.suggestions;

  const rawAiMistakes = Array.isArray(aiResponse.mistakes) ? aiResponse.mistakes : [];
  const mappedMistakes: WritingMistake[] = [];
  const seenMistakes = new Set<string>();
  rawAiMistakes.forEach((m: any) => {
    const orig = typeof m?.original === 'string' ? m.original.trim() : '';
    const rep = typeof m?.replacement === 'string' ? m.replacement.trim() : '';
    if (!orig || !rep || orig.toLowerCase() === rep.toLowerCase()) return;
    const dedupeKey = `${orig.toLowerCase()}::${rep.toLowerCase()}`;
    if (seenMistakes.has(dedupeKey)) return;
    seenMistakes.add(dedupeKey);
    const startIdx = text.indexOf(orig);
    mappedMistakes.push({
      id: `ai-m-${mappedMistakes.length + 1}`,
      original: orig,
      replacement: rep,
      type: (m?.type as WritingMistakeType) || 'grammar',
      categoryLabel: typeof m?.category === 'string' && m.category.trim() ? m.category.trim() : undefined,
      explanation:
        typeof m?.explanation === 'string' && m.explanation.trim()
          ? m.explanation.trim()
          : `Replace "${orig}" with "${rep}".`,
      startIndex: startIdx >= 0 ? startIdx : 0,
      endIndex: startIdx >= 0 ? startIdx + orig.length : orig.length
    });
  });

  // Stage 3 — Independent Verification & Repair of Corrected Version
  let finalCorrectedVersion = correctedVer || improvedAnswer.trim();
  let verificationPassed = true;
  if (finalCorrectedVersion && finalCorrectedVersion.trim().length > 0) {
    try {
      const verifySysPrompt = `You are an independent English Proofreading Verifier.
Inspect the candidate "Corrected Version" against the student's original meaning, target register (${targetRegister}), and required word range.
Verify:
1. All identified mistakes from the student's draft are completely fixed.
2. No new grammar, spelling, punctuation, article, preposition, or subject-verb agreement mistakes were introduced.
3. Original meaning and task requirements are preserved.
Return ONLY valid JSON: { "isErrorFree": true | false, "repairedCorrectedVersion": "only if fixes are needed, otherwise empty string" }`;
      const verifyUserPrompt = `Task: ${scenarioContext?.prompt || 'Business & Exam Writing'}
Identified Mistakes to Verify Fixed: ${mappedMistakes.map((m) => `"${m.original}" -> "${m.replacement}"`).join('; ') || 'None'}
Candidate Corrected Version:
"""
${finalCorrectedVersion}
"""`;
      const verRes = await callGeminiStrict<{ isErrorFree?: boolean; repairedCorrectedVersion?: string }>(
        verifySysPrompt,
        verifyUserPrompt,
        'gemini-3.1-flash-lite'
      );
      if (verRes && verRes.isErrorFree === false && typeof verRes.repairedCorrectedVersion === 'string' && verRes.repairedCorrectedVersion.trim()) {
        finalCorrectedVersion = verRes.repairedCorrectedVersion.trim();
      }
      verificationPassed = true;
    } catch {
      // Deterministic safety repair if verification call hits transient network issue
      for (const m of mappedMistakes) {
        if (m.original.length >= 3 && finalCorrectedVersion.includes(m.original)) {
          finalCorrectedVersion = finalCorrectedVersion.split(m.original).join(m.replacement);
        }
      }
      verificationPassed = false;
    }
  }

  const aiStrengths = Array.isArray(aiResponse.strengths)
    ? aiResponse.strengths.filter((s: unknown) => typeof s === 'string' && s.trim())
    : [];

  return {
    originalText: text,
    mistakes: mappedMistakes,
    correctedVersion: finalCorrectedVersion,
    improvedFullAnswer: improvedAnswer.trim(),
    benchmarkModelAnswer: scenarioContext?.sampleAnswer,
    benchmarkComparisonNotes: aiResponse.benchmarkComparisonNotes || '',
    score: parsedScore,
    taskMarksAwarded: rubric.taskMarksAwarded,
    taskMaxMarks: rubric.taskMaxMarks,
    criterionBreakdown: rubric.criterionBreakdown,
    cefrGrade: calibratedCefr,
    bandRating: resolvedBand,
    toneRegister: aiResponse.toneRegister || (targetRegister === 'informal' ? 'Informal' : 'Formal'),
    grammarScore: gramScore,
    vocabularyScore: vocabScore,
    cohesionScore: cohScore,
    taskAchievementScore: taskScore,
    mechanicsScore: mechScore,
    toneFormatScore: toneScore,
    wordCount: stage1.wordCount,
    wordCountStatus: stage1.wordCountStatus,
    validationIssues: stage1.issues,
    grammarSyntaxReview: aiResponse.grammarSyntaxReview || '',
    vocabularyReview: aiResponse.vocabularyReview || '',
    spellingPunctuationReview: aiResponse.spellingPunctuationReview || '',
    cohesionOrganizationReview: aiResponse.cohesionOrganizationReview || '',
    topicRelevanceReview: aiResponse.topicRelevanceReview || '',
    weaknessAreas: mergedWeaknesses,
    strengths: aiStrengths,
    improvementSuggestions: aiSuggestions,
    verificationPassed,
    usedAiFallback: false,
    summaryFeedback: aiResponse.summaryFeedback || aiResponse.summary || '',
    urduSummary: aiResponse.urduSummary || aiResponse.urduExplanation || ''
  };
}

/**
 * High-level helper to evaluate an exam writing task (Part 1, 2, 3, 4A, 4B)
 */
export async function evaluateExamWritingTask(
  studentText: string,
  sampleAnswer: string,
  taskInfo: {
    taskName: string;
    prompt: string;
    targetWordCount?: string;
    register?: 'formal' | 'informal' | 'general';
    taskType?: 'part1' | 'part2' | 'part3' | 'part4A' | 'part4B' | 'general';
  }
): Promise<WritingFeedbackResult> {
  return analyzeWritingWithMistakes(
    studentText,
    {
      title: taskInfo.taskName,
      prompt: taskInfo.prompt,
      sampleAnswer: sampleAnswer,
      taskType: taskInfo.taskType
    },
    taskInfo.register || 'formal'
  );
}

/**
 * Synchronous instant evaluation helper for initial render
 */
export function evaluateExamWritingTaskSync(
  studentText: string,
  sampleAnswer: string,
  taskInfo: {
    taskName: string;
    prompt: string;
    targetWordCount?: string;
    register?: 'formal' | 'informal' | 'general';
    taskType?: 'part1' | 'part2' | 'part3' | 'part4A' | 'part4B' | 'general';
  }
): WritingFeedbackResult {
  return analyzeTextClientSide(
    studentText,
    taskInfo.prompt,
    taskInfo.register || 'formal',
    sampleAnswer,
    taskInfo.taskType || 'general'
  );
}


export interface ExamPartTaskSummary {
  partLabel: string;
  wordCount: number;
  requiredLimit: string;
  marksAwarded: number;
  maxMarks: number;
  originalText: string;
  correctedVersion?: string;
  improvedVersion: string;
  mistakes?: Array<{ original: string; replacement: string; explanation: string }>;
}

export interface FullExamWritingReport {
  overviewSummary: string;
  taskSummaries: ExamPartTaskSummary[];
  grammarSyntaxReview: string;
  topicRelevanceReview: string;
  weaknessByPart: {
    part1: string;
    part2: string;
    part3: string;
    part4: string;
  };
  suggestions: string[];
  totalMarks: number;
  maxMarks: number;
  cefrGrade: CefrGrade;
  usedAi: boolean;
}

export interface ExamWritingInput {
  part1: Array<{ id: string; prompt: string; answer: string; sampleAnswer: string; maxWords?: number }>;
  part2: { prompt: string; answer: string; sampleAnswer: string; minWords: number; maxWords: number };
  part3: Array<{ id: string; memberName: string; prompt: string; answer: string; sampleAnswer: string; minWords: number; maxWords: number }>;
  part4A: { prompt: string; answer: string; sampleAnswer: string; minWords: number; maxWords: number };
  part4B: { prompt: string; answer: string; sampleAnswer: string; minWords: number; maxWords: number };
}

function countWordsSimple(text: string): number {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
}

export function buildClientExamWritingReport(input: ExamWritingInput): FullExamWritingReport {
  const p1Results = input.part1.map((item) =>
    evaluateExamWritingTaskSync(item.answer, item.sampleAnswer, {
      taskName: 'Part 1 Word-Level Writing',
      prompt: item.prompt,
      register: 'informal',
      taskType: 'part1'
    })
  );
  const p1Marks = Number(
    p1Results.reduce((acc, r) => acc + (r.score / 100) * 2, 0).toFixed(1)
  );

  const p2Res = evaluateExamWritingTaskSync(input.part2.answer, input.part2.sampleAnswer, {
    taskName: 'Part 2 Short Text Writing',
    prompt: input.part2.prompt,
    register: 'formal',
    taskType: 'part2'
  });
  const p2Marks = Number(((p2Res.score / 100) * 10).toFixed(1));

  const p3Results = input.part3.map((c) =>
    evaluateExamWritingTaskSync(c.answer, c.sampleAnswer, {
      taskName: `Part 3 Chat (${c.memberName})`,
      prompt: c.prompt,
      register: 'informal',
      taskType: 'part3'
    })
  );
  const p3Marks = Number(
    p3Results.reduce((acc, r) => acc + (r.score / 100) * 5, 0).toFixed(1)
  );

  const p4aRes = evaluateExamWritingTaskSync(input.part4A.answer, input.part4A.sampleAnswer, {
    taskName: 'Part 4A Informal Email',
    prompt: input.part4A.prompt,
    register: 'informal',
    taskType: 'part4A'
  });
  const p4aMarks = Number(((p4aRes.score / 100) * 6).toFixed(1));

  const p4bRes = evaluateExamWritingTaskSync(input.part4B.answer, input.part4B.sampleAnswer, {
    taskName: 'Part 4B Formal Email',
    prompt: input.part4B.prompt,
    register: 'formal',
    taskType: 'part4B'
  });
  const p4bMarks = Number(((p4bRes.score / 100) * 9).toFixed(1));

  const totalMarks = Math.min(50, Math.round(p1Marks + p2Marks + p3Marks + p4aMarks + p4bMarks));
  const pct = Math.round((totalMarks / 50) * 100);
  const cefrGrade = scoreToCefrGrade(pct);

  const p1Words = input.part1.reduce((acc, q) => acc + countWordsSimple(q.answer), 0);
  const p2Words = countWordsSimple(input.part2.answer);
  const p3Words = input.part3.reduce((acc, c) => acc + countWordsSimple(c.answer), 0);
  const p4aWords = countWordsSimple(input.part4A.answer);
  const p4bWords = countWordsSimple(input.part4B.answer);

  const taskSummaries: ExamPartTaskSummary[] = [
    {
      partLabel: 'Part 1 — Word-Level Writing (5 items)',
      wordCount: p1Words,
      requiredLimit: '1–5 words per item',
      marksAwarded: Math.min(10, Math.round(p1Marks * 10) / 10),
      maxMarks: 10,
      originalText: input.part1.map((q, i) => `${i + 1}. ${q.answer.trim() || '(Not answered)'}`).join('\n'),
      improvedVersion: input.part1.map((q, i) => `${i + 1}. ${p1Results[i].improvedFullAnswer || q.sampleAnswer}`).join('\n')
    },
    {
      partLabel: 'Part 2 — Short Text Writing',
      wordCount: p2Words,
      requiredLimit: `${input.part2.minWords}–${input.part2.maxWords} words`,
      marksAwarded: Math.min(10, Math.round(p2Marks * 10) / 10),
      maxMarks: 10,
      originalText: input.part2.answer.trim() || '(Not answered)',
      improvedVersion: p2Res.improvedFullAnswer || input.part2.sampleAnswer
    },
    {
      partLabel: 'Part 3 — Three Written Responses',
      wordCount: p3Words,
      requiredLimit: '30–40 words each',
      marksAwarded: Math.min(15, Math.round(p3Marks * 10) / 10),
      maxMarks: 15,
      originalText: input.part3.map((c) => `${c.memberName}: ${c.answer.trim() || '(Not answered)'}`).join('\n\n'),
      improvedVersion: input.part3.map((c, i) => `${c.memberName}: ${p3Results[i].improvedFullAnswer || c.sampleAnswer}`).join('\n\n')
    },
    {
      partLabel: 'Part 4A — Informal Email',
      wordCount: p4aWords,
      requiredLimit: `${input.part4A.minWords}–${input.part4A.maxWords} words`,
      marksAwarded: Math.min(6, Math.round(p4aMarks * 10) / 10),
      maxMarks: 6,
      originalText: input.part4A.answer.trim() || '(Not answered)',
      improvedVersion: p4aRes.improvedFullAnswer || input.part4A.sampleAnswer
    },
    {
      partLabel: 'Part 4B — Formal Email',
      wordCount: p4bWords,
      requiredLimit: `${input.part4B.minWords}–${input.part4B.maxWords} words`,
      marksAwarded: Math.min(9, Math.round(p4bMarks * 10) / 10),
      maxMarks: 9,
      originalText: input.part4B.answer.trim() || '(Not answered)',
      improvedVersion: p4bRes.improvedFullAnswer || input.part4B.sampleAnswer
    }
  ];

  const allSuggestions = Array.from(
    new Set([
      ...(p4bRes.improvementSuggestions || []),
      ...(p4aRes.improvementSuggestions || []),
      ...(p2Res.improvementSuggestions || [])
    ])
  ).slice(0, 5);

  return {
    overviewSummary:
      totalMarks === 0
        ? 'No valid writing responses were submitted across the tasks.'
        : `Overall Writing performance scored ${totalMarks}/50 (${cefrGrade}) across Parts 1–4 based on ICAP ECS task fulfilment, grammar accuracy, vocabulary, coherence, and register compliance.`,
    taskSummaries,
    grammarSyntaxReview: `${p4bRes.grammarSyntaxReview || ''} ${p4aRes.grammarSyntaxReview || ''}`.trim(),
    topicRelevanceReview: `${p4bRes.topicRelevanceReview || ''} ${p4aRes.topicRelevanceReview || ''}`.trim(),
    weaknessByPart: {
      part1: p1Results.every((r) => r.score >= 70)
        ? 'Part 1 responses are concise and relevant.'
        : 'Some Part 1 items are missing, off-topic, or exceed the brief word limit.',
      part2:
        (p2Res.weaknessAreas && p2Res.weaknessAreas[0]) ||
        'Ensure Part 2 directly answers the prompt within 20–30 words with accurate grammar.',
      part3: p3Results.every((r) => r.score >= 70)
        ? 'Part 3 chat replies address the member questions clearly.'
        : 'One or more Part 3 replies need fuller explanation within 30–40 words and clearer relevance.',
      part4:
        [...(p4aRes.weaknessAreas || []), ...(p4bRes.weaknessAreas || [])].slice(0, 2).join(' ') ||
        'Maintain clear informal/formal register separation, no contractions in the formal email, and stay within word limits.'
    },
    suggestions:
      allSuggestions.length > 0
        ? allSuggestions
        : [
            'Address every prompt requirement directly before submitting.',
            'Stay strictly within the recommended word limits for each part.',
            'Avoid contractions in the formal email and include complete greeting and closing.'
          ],
    totalMarks,
    maxMarks: 50,
    cefrGrade,
    usedAi: false
  };
}

export async function evaluateFullExamWritingReport(
  input: ExamWritingInput,
  contextMode: 'exam' | 'full' = 'exam'
): Promise<FullExamWritingReport> {
  const totalWords =
    input.part1.reduce((acc, q) => acc + countWordsSimple(q.answer), 0) +
    countWordsSimple(input.part2.answer) +
    input.part3.reduce((acc, c) => acc + countWordsSimple(c.answer), 0) +
    countWordsSimple(input.part4A.answer) +
    countWordsSimple(input.part4B.answer);

  const fallback = buildClientExamWritingReport(input);
  if (totalWords === 0) {
    return { ...fallback, totalMarks: 0, cefrGrade: 'A0', usedAi: false };
  }

  // Deterministic check per part for blank or gibberish inputs
  const p1Stage = input.part1.map((q) => validateWritingStage1(q.answer, q.prompt, 'informal', q.sampleAnswer, 'part1'));
  const p2Stage = validateWritingStage1(input.part2.answer, input.part2.prompt, 'formal', input.part2.sampleAnswer, 'part2');
  const p3Stage = input.part3.map((c) => validateWritingStage1(c.answer, c.prompt, 'informal', c.sampleAnswer, 'part3'));
  const p4aStage = validateWritingStage1(input.part4A.answer, input.part4A.prompt, 'informal', input.part4A.sampleAnswer, 'part4A');
  const p4bStage = validateWritingStage1(input.part4B.answer, input.part4B.prompt, 'formal', input.part4B.sampleAnswer, 'part4B');

  const examContextLabel =
    contextMode === 'full'
      ? 'ICAP ECS Full Mock Test — Writing Section (50 marks total)'
      : 'ICAP ECS Main Writing Practice Exam (50 marks total)';

  const systemPrompt = `You are a Senior ICAP ECS Writing Examiner evaluating the ${examContextLabel}.
Evaluate EVERY submitted Writing answer separately using its exact task instructions and official marking scheme:
- Part 1 (Word-Level Writing, 5 items): Max 10 marks (2 marks/item). 1-5 words per item, spelling & direct relevance. Do NOT apply email rules.
- Part 2 (Short Text Writing, 1 item): Max 10 marks. 20-30 words, complete sentences, linking word, answers form question. Do NOT apply email rules.
- Part 3 (Three Written Responses, 3 items): Max 15 marks (5 marks/item). 30-40 words each, friendly natural tone, reason/example. Do NOT apply formal email rules.
- Part 4A (Informal Email): Max 6 marks. 40-60 words, casual/friendly greeting & closing, feelings & suggestion.
- Part 4B (Formal Email): Max 9 marks. 120-150 words, formal tone (no contractions), Dear/Yours sincerely, clear recommendation + 2+ reasons + linking words.

Strict Rules:
- Do NOT use fixed base scores or award marks merely for word count.
- Gibberish, off-topic, or blank parts MUST receive 0 or near-zero marks.
- Identify genuine mistakes per part (empty array [] if error-free or blank).
- Provide BOTH:
  - correctedVersions: Version A preserving student's meaning & structure with mistakes fixed.
  - improvedVersions: Version B natural, accurate rewrite following exact task instructions & word limit.
- Calibrate estimated CEFR grade ("A0" | "A1" | "A2" | "B1" | "B2" | "C1") strictly by quality across all parts.

Return ONLY valid JSON:
{
  "overviewSummary": "Brief overall assessment...",
  "grammarSyntaxReview": "Overall grammar, vocabulary, sentence structure, spelling and punctuation review...",
  "topicRelevanceReview": "Whether the student answered the actual questions and any missing/weak requirements...",
  "weaknessByPart": {
    "part1": "Part 1 feedback...",
    "part2": "Part 2 feedback...",
    "part3": "Part 3 feedback...",
    "part4": "Part 4 feedback..."
  },
  "suggestions": ["Practical recommendation 1", "Practical recommendation 2"],
  "partMarks": { "part1": 0, "part2": 0, "part3": 0, "part4A": 0, "part4B": 0 },
  "cefrGrade": "B1",
  "partMistakes": {
    "part1": [],
    "part2": [],
    "part3": [],
    "part4A": [{ "original": "...", "replacement": "...", "explanation": "..." }],
    "part4B": [{ "original": "...", "replacement": "...", "explanation": "..." }]
  },
  "correctedVersions": {
    "part1": "...",
    "part2": "...",
    "part3": "...",
    "part4A": "...",
    "part4B": "..."
  },
  "improvedVersions": {
    "part1": "...",
    "part2": "...",
    "part3": "...",
    "part4A": "...",
    "part4B": "..."
  }
}`;

  const userPrompt = `PART 1 (5 items, 1-5 words each, Max 10 marks):
${input.part1.map((q, i) => `Q${i + 1}: ${q.prompt}\nStudent: ${q.answer || '(blank)'}`).join('\n')}

PART 2 (${input.part2.minWords}-${input.part2.maxWords} words, Max 10 marks):
Prompt: ${input.part2.prompt}
Student: ${input.part2.answer || '(blank)'}

PART 3 (30-40 words each, Max 15 marks):
${input.part3.map((c) => `${c.memberName} (${c.prompt}):\nStudent: ${c.answer || '(blank)'}`).join('\n')}

PART 4A Informal Email (${input.part4A.minWords}-${input.part4A.maxWords} words, Max 6 marks):
Prompt: ${input.part4A.prompt}
Student: ${input.part4A.answer || '(blank)'}

PART 4B Formal Email (${input.part4B.minWords}-${input.part4B.maxWords} words, Max 9 marks):
Prompt: ${input.part4B.prompt}
Student: ${input.part4B.answer || '(blank)'}`;

  const ai = await callGeminiStrict<any>(systemPrompt, userPrompt, 'gemini-3.1-flash-lite');
  if (!ai || !ai.overviewSummary || !ai.partMarks) {
    throw new Error('AI Examiner returned an incomplete Writing exam evaluation. Please retry.');
  }

  const pm = ai.partMarks;
  const clampPart = (val: unknown, max: number, allBlankOrGibberish: boolean) => {
    if (allBlankOrGibberish) return 0;
    const n = typeof val === 'number' && !Number.isNaN(val) ? val : 0;
    return Number(Math.max(0, Math.min(max, n)).toFixed(1));
  };

  const p1AllBad = p1Stage.every((s) => s.wordCount === 0 || s.isGibberish);
  const p2Bad = p2Stage.wordCount === 0 || p2Stage.isGibberish;
  const p3AllBad = p3Stage.every((s) => s.wordCount === 0 || s.isGibberish);
  const p4aBad = p4aStage.wordCount === 0 || p4aStage.isGibberish;
  const p4bBad = p4bStage.wordCount === 0 || p4bStage.isGibberish;

  const m1 = clampPart(pm.part1, 10, p1AllBad);
  const m2 = clampPart(pm.part2, 10, p2Bad);
  const m3 = clampPart(pm.part3, 15, p3AllBad);
  const m4a = clampPart(pm.part4A, 6, p4aBad);
  const m4b = clampPart(pm.part4B, 9, p4bBad);
  const totalMarks = Math.min(50, Math.round((m1 + m2 + m3 + m4a + m4b) * 10) / 10);
  const cefrGrade = scoreToCefrGrade(Math.round((totalMarks / 50) * 100));

  const cv = ai.correctedVersions || {};
  const iv = ai.improvedVersions || {};
  const pmist = ai.partMistakes || {};
  const keys = ['part1', 'part2', 'part3', 'part4A', 'part4B'] as const;
  const marksArr = [m1, m2, m3, m4a, m4b];

  const updatedSummaries = fallback.taskSummaries.map((ts, idx) => {
    const k = keys[idx];
    const aiCorr = typeof cv[k] === 'string' && cv[k].trim() ? cv[k].trim() : undefined;
    const aiImp = typeof iv[k] === 'string' && iv[k].trim() ? iv[k].trim() : ts.improvedVersion;
    const rawMist = Array.isArray(pmist[k]) ? pmist[k] : [];
    const mistakes = rawMist
      .filter((x: any) => x?.original && x?.replacement && x.original !== x.replacement)
      .map((x: any) => ({
        original: String(x.original),
        replacement: String(x.replacement),
        explanation: String(x.explanation || '')
      }));
    return {
      ...ts,
      marksAwarded: marksArr[idx],
      correctedVersion: aiCorr,
      improvedVersion: aiImp,
      mistakes
    };
  });

  return {
    overviewSummary: ai.overviewSummary,
    taskSummaries: updatedSummaries,
    grammarSyntaxReview: ai.grammarSyntaxReview || '',
    topicRelevanceReview: ai.topicRelevanceReview || '',
    weaknessByPart: {
      part1: ai.weaknessByPart?.part1 || '',
      part2: ai.weaknessByPart?.part2 || '',
      part3: ai.weaknessByPart?.part3 || '',
      part4: ai.weaknessByPart?.part4 || ''
    },
    suggestions:
      Array.isArray(ai.suggestions) && ai.suggestions.length > 0
        ? ai.suggestions
        : fallback.suggestions,
    totalMarks,
    maxMarks: 50,
    cefrGrade,
    usedAi: true
  };
}
