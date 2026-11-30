// ============================================================================
// Official ICAP ECS Grammar Question Bank (30 Tests, 750 MCQs)
// Sourced directly from the official ICAP ECS Grammar Practice Tests PDF.
// Preserves all original questions, 3 options each, correct answers, and bilingual explanations.
// ============================================================================

import { GrammarQuestion } from '../types';

export interface GrammarQuestionBankItem extends GrammarQuestion {
  pdfNumber: number;
  testNumber: number;
  questionNumber: number;
  cefrLevel: 'A1' | 'A2' | 'B1' | 'B2';
  baseSentenceKey: string;
}

export const GRAMMAR_QUESTION_BANK: GrammarQuestionBankItem[] = [
  {
    "id": "grammar-t1-q1",
    "pdfNumber": 1,
    "testNumber": 1,
    "questionNumber": 1,
    "category": "Verb be",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "My friends __________ at the cafe now.",
    "options": [
      "are",
      "am",
      "is"
    ],
    "correctIndex": 0,
    "englishExplanation": "My friends are at the cafe now. Verb be: plural subject takes are. Not: is / am.",
    "urduExplanation": "جمع فاعل کے ساتھ جمع فعل کا استعمال ہوتا ہے۔",
    "baseSentenceKey": "myfriendsatthecafenow"
  },
  {
    "id": "grammar-t1-q2",
    "pdfNumber": 2,
    "testNumber": 1,
    "questionNumber": 2,
    "category": "Have",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "I __________ two sisters and a brother.",
    "options": [
      "has",
      "have",
      "am"
    ],
    "correctIndex": 1,
    "englishExplanation": "I have two sisters and a brother. Have: have with I. Not: has / am.",
    "urduExplanation": "اصول: Have کے قواعد کے مطابق درست جواب \"have\" ہے۔",
    "baseSentenceKey": "itwosistersandabrother"
  },
  {
    "id": "grammar-t1-q3",
    "pdfNumber": 3,
    "testNumber": 1,
    "questionNumber": 3,
    "category": "Present simple",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "He __________ to school by bus.",
    "options": [
      "going",
      "go",
      "goes"
    ],
    "correctIndex": 2,
    "englishExplanation": "He goes to school by bus. Present simple: 3rd person singular needs -es. Not: go / going.",
    "urduExplanation": "تیسرے شخص واحد کے ساتھ Present simple میں فعل میں -s یا -es کا اضافہ ہوتا ہے۔",
    "baseSentenceKey": "hetoschoolbybus"
  },
  {
    "id": "grammar-t1-q4",
    "pdfNumber": 4,
    "testNumber": 1,
    "questionNumber": 4,
    "category": "Question words",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "__________ is that man? - He's my uncle.",
    "options": [
      "What",
      "Who",
      "Where"
    ],
    "correctIndex": 1,
    "englishExplanation": "Who is that man? - He's my uncle. Question words: who asks about a person. Not: What / Where.",
    "urduExplanation": "اصول: Question words کے قواعد کے مطابق درست جواب \"Who\" ہے۔",
    "baseSentenceKey": "isthatmanhesmyuncle"
  },
  {
    "id": "grammar-t1-q5",
    "pdfNumber": 5,
    "testNumber": 1,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "We __________ a great film last night.",
    "options": [
      "saw",
      "see",
      "seen"
    ],
    "correctIndex": 0,
    "englishExplanation": "We saw a great film last night. Past simple: irregular past of see. Not: see / seen.",
    "urduExplanation": "ماضی کے مکمل ہونے والے عمل کے لیے Past simple فعل آتا ہے۔",
    "baseSentenceKey": "weagreatfilmlastnight"
  },
  {
    "id": "grammar-t1-q6",
    "pdfNumber": 6,
    "testNumber": 1,
    "questionNumber": 6,
    "category": "Comparatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "My room is __________ than yours.",
    "options": [
      "more big",
      "biggest",
      "bigger"
    ],
    "correctIndex": 2,
    "englishExplanation": "My room is bigger than yours. Comparatives: short adjective + -er. Not: biggest / more big.",
    "urduExplanation": "دو چیزوں کے موازنے کے لیے کمپیریٹو ڈگری (-er / more) استعمال ہوتی ہے۔",
    "baseSentenceKey": "myroomisthanyours"
  },
  {
    "id": "grammar-t1-q7",
    "pdfNumber": 7,
    "testNumber": 1,
    "questionNumber": 7,
    "category": "Present simple negative",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She __________ like fish, so she never eats it.",
    "options": [
      "isn't",
      "don't",
      "doesn't"
    ],
    "correctIndex": 2,
    "englishExplanation": "She doesn't like fish, so she never eats it. Present simple negative: does not with 3rd person. Not: don't / isn't.",
    "urduExplanation": "اصول: Present simple negative کے قواعد کے مطابق درست جواب \"doesn't\" ہے۔",
    "baseSentenceKey": "shelikefishsoshenevereatsit"
  },
  {
    "id": "grammar-t1-q8",
    "pdfNumber": 8,
    "testNumber": 1,
    "questionNumber": 8,
    "category": "Present continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I'm __________ to the library to return some books.",
    "options": [
      "go",
      "goes",
      "going"
    ],
    "correctIndex": 2,
    "englishExplanation": "I'm going to the library to return some books. Present continuous: be + -ing for a current plan. Not: go / goes.",
    "urduExplanation": "اس وقت جاری عمل کے لیے Present continuous استعمال ہوتا ہے۔",
    "baseSentenceKey": "imtothelibrarytoreturnsomebooks"
  },
  {
    "id": "grammar-t1-q9",
    "pdfNumber": 9,
    "testNumber": 1,
    "questionNumber": 9,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "There isn't __________ space in the car.",
    "options": [
      "enough",
      "few",
      "many"
    ],
    "correctIndex": 0,
    "englishExplanation": "There isn't enough space in the car. Quantifiers: enough with uncountable nouns. Not: many / few.",
    "urduExplanation": "اصول: Quantifiers کے قواعد کے مطابق درست جواب \"enough\" ہے۔",
    "baseSentenceKey": "thereisntspaceinthecar"
  },
  {
    "id": "grammar-t1-q10",
    "pdfNumber": 10,
    "testNumber": 1,
    "questionNumber": 10,
    "category": "Comparatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "He plays the guitar __________ than his brother.",
    "options": [
      "more good",
      "best",
      "better"
    ],
    "correctIndex": 2,
    "englishExplanation": "He plays the guitar better than his brother. Comparatives: irregular comparative of well. Not: best / more good.",
    "urduExplanation": "دو چیزوں کے موازنے کے لیے کمپیریٹو ڈگری (-er / more) استعمال ہوتی ہے۔",
    "baseSentenceKey": "heplaystheguitarthanhisbrother"
  },
  {
    "id": "grammar-t1-q11",
    "pdfNumber": 11,
    "testNumber": 1,
    "questionNumber": 11,
    "category": "Articles",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Can you pass me __________ pen on the desk?",
    "options": [
      "the",
      "some",
      "an"
    ],
    "correctIndex": 0,
    "englishExplanation": "Can you pass me the pen on the desk? Articles: the for a specific thing. Not: an / some.",
    "urduExplanation": "اصول: Articles کے قواعد کے مطابق درست جواب \"the\" ہے۔",
    "baseSentenceKey": "canyoupassmepenonthedesk"
  },
  {
    "id": "grammar-t1-q12",
    "pdfNumber": 12,
    "testNumber": 1,
    "questionNumber": 12,
    "category": "Present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I have never __________ to Japan.",
    "options": [
      "was",
      "been",
      "going"
    ],
    "correctIndex": 1,
    "englishExplanation": "I have never been to Japan. Present perfect: have + past participle. Not: was / going.",
    "urduExplanation": "ماضی سے حال تک جاری یا حال پر اثر انداز ہونے والے کام کے لیے Present perfect آتا ہے۔",
    "baseSentenceKey": "ihavenevertojapan"
  },
  {
    "id": "grammar-t1-q13",
    "pdfNumber": 13,
    "testNumber": 1,
    "questionNumber": 13,
    "category": "Second conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If I had a car, I __________ you to the airport.",
    "options": [
      "would drive",
      "will drive",
      "drove"
    ],
    "correctIndex": 0,
    "englishExplanation": "If I had a car, I would drive you to the airport. Second conditional: if + past simple, would + base verb. Not: will drive / drove.",
    "urduExplanation": "ماضی کے مکمل ہونے والے عمل کے لیے Past simple فعل آتا ہے۔",
    "baseSentenceKey": "ifihadacariyoutotheairport"
  },
  {
    "id": "grammar-t1-q14",
    "pdfNumber": 14,
    "testNumber": 1,
    "questionNumber": 14,
    "category": "Passive",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The room __________ every day by the cleaner.",
    "options": [
      "is cleaning",
      "cleans",
      "is cleaned"
    ],
    "correctIndex": 2,
    "englishExplanation": "The room is cleaned every day by the cleaner. Passive: present simple passive. Not: cleans / is cleaning.",
    "urduExplanation": "مجہول (Passive) جملے میں بی کی مناسب شکل کے بعد تیسری فارم (past participle) آتی ہے۔",
    "baseSentenceKey": "theroomeverydaybythecleaner"
  },
  {
    "id": "grammar-t1-q15",
    "pdfNumber": 15,
    "testNumber": 1,
    "questionNumber": 15,
    "category": "Reported speech",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He said that he __________ the report the day before.",
    "options": [
      "had finished",
      "finishes",
      "has finished"
    ],
    "correctIndex": 0,
    "englishExplanation": "He said that he had finished the report the day before. Reported speech: backshift to past perfect. Not: has finished / finishes.",
    "urduExplanation": "اصول: Reported speech کے قواعد کے مطابق درست جواب \"had finished\" ہے۔",
    "baseSentenceKey": "hesaidthathethereportthedaybefore"
  },
  {
    "id": "grammar-t1-q16",
    "pdfNumber": 16,
    "testNumber": 1,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The girl __________ I sat next to was very friendly.",
    "options": [
      "who",
      "whose",
      "which"
    ],
    "correctIndex": 0,
    "englishExplanation": "The girl who I sat next to was very friendly. Relative clauses: who for people. Not: which / whose.",
    "urduExplanation": "صلہ والے جملے میں انسانوں کے لیے who/whom اور اشیاء کے لیے which/that آتا ہے۔",
    "baseSentenceKey": "thegirlisatnexttowasveryfriendly"
  },
  {
    "id": "grammar-t1-q17",
    "pdfNumber": 17,
    "testNumber": 1,
    "questionNumber": 17,
    "category": "Prepositions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I'm not very good __________ remembering names.",
    "options": [
      "for",
      "in",
      "at"
    ],
    "correctIndex": 2,
    "englishExplanation": "I'm not very good at remembering names. Prepositions: good at + -ing. Not: in / for.",
    "urduExplanation": "اس لفظ کے ساتھ مخصوص پریپوزیشن \"at\" استعمال ہوتی ہے۔",
    "baseSentenceKey": "imnotverygoodrememberingnames"
  },
  {
    "id": "grammar-t1-q18",
    "pdfNumber": 18,
    "testNumber": 1,
    "questionNumber": 18,
    "category": "Verb patterns",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "We decided __________ a new car.",
    "options": [
      "buying",
      "buy",
      "to buy"
    ],
    "correctIndex": 2,
    "englishExplanation": "We decided to buy a new car. Verb patterns: decide + to-infinitive. Not: buying / buy.",
    "urduExplanation": "اصول: Verb patterns کے قواعد کے مطابق درست جواب \"to buy\" ہے۔",
    "baseSentenceKey": "wedecidedanewcar"
  },
  {
    "id": "grammar-t1-q19",
    "pdfNumber": 19,
    "testNumber": 1,
    "questionNumber": 19,
    "category": "Modals",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "You __________ to be here by eight; the manager insists.",
    "options": [
      "should",
      "have",
      "must"
    ],
    "correctIndex": 1,
    "englishExplanation": "You have to be here by eight; the manager insists. Modals: have to for external obligation. Not: must / should.",
    "urduExplanation": "موڈل فعل \"have\" سیاق و سباق کے مفہوم کو درست ادا کرتا ہے۔",
    "baseSentenceKey": "youtobeherebyeightthemanagerinsists"
  },
  {
    "id": "grammar-t1-q20",
    "pdfNumber": 20,
    "testNumber": 1,
    "questionNumber": 20,
    "category": "Past perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "When I arrived, everyone __________ to the party.",
    "options": [
      "has gone",
      "was going",
      "had gone"
    ],
    "correctIndex": 2,
    "englishExplanation": "When I arrived, everyone had gone to the party. Past perfect: earlier past action. Not: has gone / was going.",
    "urduExplanation": "اصول: Past perfect کے قواعد کے مطابق درست جواب \"had gone\" ہے۔",
    "baseSentenceKey": "wheniarrivedeveryonetotheparty"
  },
  {
    "id": "grammar-t1-q21",
    "pdfNumber": 21,
    "testNumber": 1,
    "questionNumber": 21,
    "category": "Subjunctive",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "It's essential that every student __________ on time.",
    "options": [
      "arrive",
      "arrived",
      "arrives"
    ],
    "correctIndex": 0,
    "englishExplanation": "It's essential that every student arrive on time. Subjunctive: base verb after essential that. Not: arrives / arrived.",
    "urduExplanation": "سبجنکٹیو موڈ میں فاعل کے بعد فعل کی بنیادی شکل (base form) آتی ہے۔",
    "baseSentenceKey": "itsessentialthateverystudentontime"
  },
  {
    "id": "grammar-t1-q22",
    "pdfNumber": 22,
    "testNumber": 1,
    "questionNumber": 22,
    "category": "Verb patterns",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I'm not accustomed __________ in public.",
    "options": [
      "speaking",
      "to speak",
      "to speaking"
    ],
    "correctIndex": 2,
    "englishExplanation": "I'm not accustomed to speaking in public. Verb patterns: be accustomed to + -ing. Not: to speak / speaking.",
    "urduExplanation": "اصول: Verb patterns کے قواعد کے مطابق درست جواب \"to speaking\" ہے۔",
    "baseSentenceKey": "imnotaccustomedinpublic"
  },
  {
    "id": "grammar-t1-q23",
    "pdfNumber": 23,
    "testNumber": 1,
    "questionNumber": 23,
    "category": "Inversion",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Little __________ she know about the trouble ahead.",
    "options": [
      "does",
      "did",
      "was"
    ],
    "correctIndex": 1,
    "englishExplanation": "Little did she know about the trouble ahead. Inversion: negative adverb + auxiliary. Not: does / was.",
    "urduExplanation": "منفی یا تاکیدی الفاظ سے شروع ہونے والے جملوں میں فعل فاعل سے پہلے آ جاتا ہے۔",
    "baseSentenceKey": "littlesheknowaboutthetroubleahead"
  },
  {
    "id": "grammar-t1-q24",
    "pdfNumber": 24,
    "testNumber": 1,
    "questionNumber": 24,
    "category": "Relative clauses",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "He's the colleague __________ I borrowed the laptop from.",
    "options": [
      "which",
      "whose",
      "whom"
    ],
    "correctIndex": 2,
    "englishExplanation": "He's the colleague whom I borrowed the laptop from. Relative clauses: object pronoun for people after a preposition. Not: which / whose.",
    "urduExplanation": "صلہ والے جملے میں انسانوں کے لیے who/whom اور اشیاء کے لیے which/that آتا ہے۔",
    "baseSentenceKey": "hesthecolleagueiborrowedthelaptopfrom"
  },
  {
    "id": "grammar-t1-q25",
    "pdfNumber": 25,
    "testNumber": 1,
    "questionNumber": 25,
    "category": "Conditionals",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Should you need help, __________ me.",
    "options": [
      "call",
      "calling",
      "to call"
    ],
    "correctIndex": 0,
    "englishExplanation": "Should you need help, call me. Conditionals: inverted first conditional. Not: calling / to call.",
    "urduExplanation": "شرطیہ جملے کے قواعد کے مطابق افعال کی مناسب ترتیب استعمال ہوتی ہے۔",
    "baseSentenceKey": "shouldyouneedhelpme"
  },
  {
    "id": "grammar-t2-q1",
    "pdfNumber": 26,
    "testNumber": 2,
    "questionNumber": 1,
    "category": "Verb be",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "I __________ a student at this college.",
    "options": [
      "are",
      "is",
      "am"
    ],
    "correctIndex": 2,
    "englishExplanation": "I am a student at this college. Verb be: be with I. Not: is / are.",
    "urduExplanation": "اصول: Verb be کے قواعد کے مطابق درست جواب \"am\" ہے۔",
    "baseSentenceKey": "iastudentatthiscollege"
  },
  {
    "id": "grammar-t2-q2",
    "pdfNumber": 27,
    "testNumber": 2,
    "questionNumber": 2,
    "category": "Have",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "She __________ a new phone.",
    "options": [
      "have",
      "having",
      "has"
    ],
    "correctIndex": 2,
    "englishExplanation": "She has a new phone. Have: have, 3rd person singular. Not: have / having.",
    "urduExplanation": "تیسرے شخص واحد کے ساتھ Present simple میں فعل میں -s یا -es کا اضافہ ہوتا ہے۔",
    "baseSentenceKey": "sheanewphone"
  },
  {
    "id": "grammar-t2-q3",
    "pdfNumber": 28,
    "testNumber": 2,
    "questionNumber": 3,
    "category": "Question forms",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "What __________ your name?",
    "options": [
      "is",
      "am",
      "are"
    ],
    "correctIndex": 0,
    "englishExplanation": "What is your name? Question forms: be with singular noun. Not: are / am.",
    "urduExplanation": "اصول: Question forms کے قواعد کے مطابق درست جواب \"is\" ہے۔",
    "baseSentenceKey": "whatyourname"
  },
  {
    "id": "grammar-t2-q4",
    "pdfNumber": 29,
    "testNumber": 2,
    "questionNumber": 4,
    "category": "Present simple",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "They __________ football every Sunday.",
    "options": [
      "plays",
      "playing",
      "play"
    ],
    "correctIndex": 2,
    "englishExplanation": "They play football every Sunday. Present simple: plural subject, base verb. Not: plays / playing.",
    "urduExplanation": "جمع فاعل کے ساتھ جمع فعل کا استعمال ہوتا ہے۔",
    "baseSentenceKey": "theyfootballeverysunday"
  },
  {
    "id": "grammar-t2-q5",
    "pdfNumber": 30,
    "testNumber": 2,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Last night I __________ a strange noise.",
    "options": [
      "hearing",
      "heard",
      "hear"
    ],
    "correctIndex": 1,
    "englishExplanation": "Last night I heard a strange noise. Past simple: irregular past of hear. Not: hear / hearing.",
    "urduExplanation": "ماضی کے مکمل ہونے والے عمل کے لیے Past simple فعل آتا ہے۔",
    "baseSentenceKey": "lastnightiastrangenoise"
  },
  {
    "id": "grammar-t2-q6",
    "pdfNumber": 31,
    "testNumber": 2,
    "questionNumber": 6,
    "category": "Superlatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She is __________ girl in her class.",
    "options": [
      "tallest",
      "the tallest",
      "taller"
    ],
    "correctIndex": 1,
    "englishExplanation": "She is the tallest girl in her class. Superlatives: the + superlative. Not: taller / tallest.",
    "urduExplanation": "سپرلیٹو ڈگری کے ساتھ \"the\" کا استعمال ضروری ہے۔",
    "baseSentenceKey": "sheisgirlinherclass"
  },
  {
    "id": "grammar-t2-q7",
    "pdfNumber": 32,
    "testNumber": 2,
    "questionNumber": 7,
    "category": "Present perfect",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I __________ my keys; I can't open the door.",
    "options": [
      "lose",
      "am losing",
      "have lost"
    ],
    "correctIndex": 2,
    "englishExplanation": "I have lost my keys; I can't open the door. Present perfect: present result of a past action. Not: lose / am losing.",
    "urduExplanation": "ماضی سے حال تک جاری یا حال پر اثر انداز ہونے والے کام کے لیے Present perfect آتا ہے۔",
    "baseSentenceKey": "imykeysicantopenthedoor"
  },
  {
    "id": "grammar-t2-q8",
    "pdfNumber": 33,
    "testNumber": 2,
    "questionNumber": 8,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "How __________ apples are there in the basket?",
    "options": [
      "many",
      "long",
      "much"
    ],
    "correctIndex": 0,
    "englishExplanation": "How many apples are there in the basket? Quantifiers: many with countable nouns. Not: much / long.",
    "urduExplanation": "اصول: Quantifiers کے قواعد کے مطابق درست جواب \"many\" ہے۔",
    "baseSentenceKey": "howapplesarethereinthebasket"
  },
  {
    "id": "grammar-t2-q9",
    "pdfNumber": 34,
    "testNumber": 2,
    "questionNumber": 9,
    "category": "Present continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "He's __________ his homework at the moment.",
    "options": [
      "does",
      "do",
      "doing"
    ],
    "correctIndex": 2,
    "englishExplanation": "He's doing his homework at the moment. Present continuous: be + -ing now. Not: does / do.",
    "urduExplanation": "اس وقت جاری عمل کے لیے Present continuous استعمال ہوتا ہے۔",
    "baseSentenceKey": "heshishomeworkatthemoment"
  },
  {
    "id": "grammar-t2-q10",
    "pdfNumber": 35,
    "testNumber": 2,
    "questionNumber": 10,
    "category": "Indefinite pronouns",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Is there __________ in the fridge?",
    "options": [
      "nothing",
      "something",
      "anything"
    ],
    "correctIndex": 2,
    "englishExplanation": "Is there anything in the fridge? Indefinite pronouns: any- words in questions. Not: something / nothing.",
    "urduExplanation": "اصول: Indefinite pronouns کے قواعد کے مطابق درست جواب \"anything\" ہے۔",
    "baseSentenceKey": "isthereinthefridge"
  },
  {
    "id": "grammar-t2-q11",
    "pdfNumber": 36,
    "testNumber": 2,
    "questionNumber": 11,
    "category": "Modals",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I'm afraid I can't come. I __________ to work late tonight.",
    "options": [
      "have",
      "having",
      "had"
    ],
    "correctIndex": 0,
    "englishExplanation": "I'm afraid I can't come. I have to work late tonight. Modals: have to for obligation. Not: having / had.",
    "urduExplanation": "موڈل فعل \"have\" سیاق و سباق کے مفہوم کو درست ادا کرتا ہے۔",
    "baseSentenceKey": "imafraidicantcomeitoworklatetonight"
  },
  {
    "id": "grammar-t2-q12",
    "pdfNumber": 37,
    "testNumber": 2,
    "questionNumber": 12,
    "category": "Prepositions of time",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I've known him __________ I was a child.",
    "options": [
      "during",
      "for",
      "since"
    ],
    "correctIndex": 2,
    "englishExplanation": "I've known him since I was a child. Prepositions of time: since + clause. Not: for / during.",
    "urduExplanation": "اس لفظ کے ساتھ مخصوص پریپوزیشن \"since\" استعمال ہوتی ہے۔",
    "baseSentenceKey": "iveknownhimiwasachild"
  },
  {
    "id": "grammar-t2-q13",
    "pdfNumber": 38,
    "testNumber": 2,
    "questionNumber": 13,
    "category": "Zero conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If you heat ice, it __________.",
    "options": [
      "melted",
      "melts",
      "would melt"
    ],
    "correctIndex": 1,
    "englishExplanation": "If you heat ice, it melts. Zero conditional: general truth, present simple. Not: melted / would melt.",
    "urduExplanation": "شرطیہ جملے کے قواعد کے مطابق افعال کی مناسب ترتیب استعمال ہوتی ہے۔",
    "baseSentenceKey": "ifyouheaticeit"
  },
  {
    "id": "grammar-t2-q14",
    "pdfNumber": 39,
    "testNumber": 2,
    "questionNumber": 14,
    "category": "Passive",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "This house __________ in 1920.",
    "options": [
      "has built",
      "was built",
      "built"
    ],
    "correctIndex": 1,
    "englishExplanation": "This house was built in 1920. Passive: past simple passive. Not: built / has built.",
    "urduExplanation": "ماضی کے مکمل ہونے والے عمل کے لیے Past simple فعل آتا ہے۔",
    "baseSentenceKey": "thishousein1920"
  },
  {
    "id": "grammar-t2-q15",
    "pdfNumber": 40,
    "testNumber": 2,
    "questionNumber": 15,
    "category": "Reported speech",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He asked me __________ I was married.",
    "options": [
      "what",
      "if",
      "that"
    ],
    "correctIndex": 1,
    "englishExplanation": "He asked me if I was married. Reported speech: if in reported yes/no questions. Not: that / what.",
    "urduExplanation": "اصول: Reported speech کے قواعد کے مطابق درست جواب \"if\" ہے۔",
    "baseSentenceKey": "heaskedmeiwasmarried"
  },
  {
    "id": "grammar-t2-q16",
    "pdfNumber": 41,
    "testNumber": 2,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "That's the shop __________ owner is my uncle.",
    "options": [
      "who",
      "whose",
      "which"
    ],
    "correctIndex": 1,
    "englishExplanation": "That's the shop whose owner is my uncle. Relative clauses: whose shows possession. Not: who / which.",
    "urduExplanation": "صلہ والے جملے میں انسانوں کے لیے who/whom اور اشیاء کے لیے which/that آتا ہے۔",
    "baseSentenceKey": "thatstheshopownerismyuncle"
  },
  {
    "id": "grammar-t2-q17",
    "pdfNumber": 42,
    "testNumber": 2,
    "questionNumber": 17,
    "category": "Prepositions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She is interested __________ photography.",
    "options": [
      "in",
      "on",
      "at"
    ],
    "correctIndex": 0,
    "englishExplanation": "She is interested in photography. Prepositions: interested in. Not: at / on.",
    "urduExplanation": "اس لفظ کے ساتھ مخصوص پریپوزیشن \"in\" استعمال ہوتی ہے۔",
    "baseSentenceKey": "sheisinterestedphotography"
  },
  {
    "id": "grammar-t2-q18",
    "pdfNumber": 43,
    "testNumber": 2,
    "questionNumber": 18,
    "category": "Verb patterns",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I can't afford __________ a new car.",
    "options": [
      "buying",
      "to buy",
      "buy"
    ],
    "correctIndex": 1,
    "englishExplanation": "I can't afford to buy a new car. Verb patterns: afford + to-infinitive. Not: buying / buy.",
    "urduExplanation": "اصول: Verb patterns کے قواعد کے مطابق درست جواب \"to buy\" ہے۔",
    "baseSentenceKey": "icantaffordanewcar"
  },
  {
    "id": "grammar-t2-q19",
    "pdfNumber": 44,
    "testNumber": 2,
    "questionNumber": 19,
    "category": "Modals of deduction",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "You __________ be tired after such a long flight.",
    "options": [
      "must",
      "mustn't",
      "ought"
    ],
    "correctIndex": 0,
    "englishExplanation": "You must be tired after such a long flight. Modals of deduction: must for strong deduction. Not: mustn't / ought.",
    "urduExplanation": "موڈل فعل \"must\" سیاق و سباق کے مفہوم کو درست ادا کرتا ہے۔",
    "baseSentenceKey": "youbetiredaftersuchalongflight"
  },
  {
    "id": "grammar-t2-q20",
    "pdfNumber": 45,
    "testNumber": 2,
    "questionNumber": 20,
    "category": "Future perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "By the time he arrives, we __________.",
    "options": [
      "will have left",
      "have left",
      "will leave"
    ],
    "correctIndex": 0,
    "englishExplanation": "By the time he arrives, we will have left. Future perfect: finished before a future time. Not: will leave / have left.",
    "urduExplanation": "اصول: Future perfect کے قواعد کے مطابق درست جواب \"will have left\" ہے۔",
    "baseSentenceKey": "bythetimehearriveswe"
  },
  {
    "id": "grammar-t2-q21",
    "pdfNumber": 46,
    "testNumber": 2,
    "questionNumber": 21,
    "category": "Wishes",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "If only I __________ listened to my parents!",
    "options": [
      "have",
      "had",
      "would"
    ],
    "correctIndex": 1,
    "englishExplanation": "If only I had listened to my parents! Wishes: if only + past perfect. Not: have / would.",
    "urduExplanation": "اصول: Wishes کے قواعد کے مطابق درست جواب \"had\" ہے۔",
    "baseSentenceKey": "ifonlyilistenedtomyparents"
  },
  {
    "id": "grammar-t2-q22",
    "pdfNumber": 47,
    "testNumber": 2,
    "questionNumber": 22,
    "category": "Relative clauses",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "He's the only one __________ the answer.",
    "options": [
      "which know",
      "who knows",
      "whose knows"
    ],
    "correctIndex": 1,
    "englishExplanation": "He's the only one who knows the answer. Relative clauses: subject relative + singular verb. Not: which know / whose knows.",
    "urduExplanation": "صلہ والے جملے میں انسانوں کے لیے who/whom اور اشیاء کے لیے which/that آتا ہے۔",
    "baseSentenceKey": "hestheonlyonetheanswer"
  },
  {
    "id": "grammar-t2-q23",
    "pdfNumber": 48,
    "testNumber": 2,
    "questionNumber": 23,
    "category": "Agreement",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Each of the students __________ a certificate.",
    "options": [
      "gets",
      "getting",
      "get"
    ],
    "correctIndex": 0,
    "englishExplanation": "Each of the students gets a certificate. Agreement: each takes a singular verb. Not: get / getting.",
    "urduExplanation": "اصول: Agreement کے قواعد کے مطابق درست جواب \"gets\" ہے۔",
    "baseSentenceKey": "eachofthestudentsacertificate"
  },
  {
    "id": "grammar-t2-q24",
    "pdfNumber": 49,
    "testNumber": 2,
    "questionNumber": 24,
    "category": "Verb patterns",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I can't help __________ sorry for him.",
    "options": [
      "feeling",
      "feel",
      "to feel"
    ],
    "correctIndex": 0,
    "englishExplanation": "I can't help feeling sorry for him. Verb patterns: can't help + -ing. Not: to feel / feel.",
    "urduExplanation": "اصول: Verb patterns کے قواعد کے مطابق درست جواب \"feeling\" ہے۔",
    "baseSentenceKey": "icanthelpsorryforhim"
  },
  {
    "id": "grammar-t2-q25",
    "pdfNumber": 50,
    "testNumber": 2,
    "questionNumber": 25,
    "category": "Inversion",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Rarely __________ you hear such a talented singer.",
    "options": [
      "are",
      "do",
      "does"
    ],
    "correctIndex": 1,
    "englishExplanation": "Rarely do you hear such a talented singer. Inversion: negative adverb + do. Not: are / does.",
    "urduExplanation": "منفی یا تاکیدی الفاظ سے شروع ہونے والے جملوں میں فعل فاعل سے پہلے آ جاتا ہے۔",
    "baseSentenceKey": "rarelyyouhearsuchatalentedsinger"
  },
  {
    "id": "grammar-t3-q1",
    "pdfNumber": 51,
    "testNumber": 3,
    "questionNumber": 1,
    "category": "Present simple",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "We __________ in a small town.",
    "options": [
      "lives",
      "living",
      "live"
    ],
    "correctIndex": 2,
    "englishExplanation": "We live in a small town. Present simple: plural subject, base verb. Not: lives / living.",
    "urduExplanation": "جمع فاعل کے ساتھ جمع فعل کا استعمال ہوتا ہے۔",
    "baseSentenceKey": "weinasmalltown"
  },
  {
    "id": "grammar-t3-q2",
    "pdfNumber": 52,
    "testNumber": 3,
    "questionNumber": 2,
    "category": "Question forms",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Where __________ you from?",
    "options": [
      "do",
      "is",
      "are"
    ],
    "correctIndex": 2,
    "englishExplanation": "Where are you from? Question forms: be with you. Not: is / do.",
    "urduExplanation": "اصول: Question forms کے قواعد کے مطابق درست جواب \"are\" ہے۔",
    "baseSentenceKey": "whereyoufrom"
  },
  {
    "id": "grammar-t3-q3",
    "pdfNumber": 53,
    "testNumber": 3,
    "questionNumber": 3,
    "category": "Pronouns",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "This is Mr Khan. __________ is our teacher.",
    "options": [
      "It",
      "He",
      "She"
    ],
    "correctIndex": 1,
    "englishExplanation": "This is Mr Khan. He is our teacher. Pronouns: subject pronoun for a man. Not: She / It.",
    "urduExplanation": "اصول: Pronouns کے قواعد کے مطابق درست جواب \"He\" ہے۔",
    "baseSentenceKey": "thisismrkhanisourteacher"
  },
  {
    "id": "grammar-t3-q4",
    "pdfNumber": 54,
    "testNumber": 3,
    "questionNumber": 4,
    "category": "Plural nouns",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "I can see two __________ in the garden.",
    "options": [
      "bird",
      "birds",
      "birdes"
    ],
    "correctIndex": 1,
    "englishExplanation": "I can see two birds in the garden. Plural nouns: regular plural -s. Not: bird / birdes.",
    "urduExplanation": "اصول: Plural nouns کے قواعد کے مطابق درست جواب \"birds\" ہے۔",
    "baseSentenceKey": "icanseetwointhegarden"
  },
  {
    "id": "grammar-t3-q5",
    "pdfNumber": 55,
    "testNumber": 3,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She __________ to Lahore by train last week.",
    "options": [
      "travelled",
      "travels",
      "travelling"
    ],
    "correctIndex": 0,
    "englishExplanation": "She travelled to Lahore by train last week. Past simple: regular past with -ed. Not: travels / travelling.",
    "urduExplanation": "ماضی کے مکمل ہونے والے عمل کے لیے Past simple فعل آتا ہے۔",
    "baseSentenceKey": "shetolahorebytrainlastweek"
  },
  {
    "id": "grammar-t3-q6",
    "pdfNumber": 56,
    "testNumber": 3,
    "questionNumber": 6,
    "category": "Superlatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "It's the __________ day of the year.",
    "options": [
      "hot",
      "hottest",
      "hotter"
    ],
    "correctIndex": 1,
    "englishExplanation": "It's the hottest day of the year. Superlatives: the + superlative. Not: hotter / hot.",
    "urduExplanation": "سپرلیٹو ڈگری کے ساتھ \"the\" کا استعمال ضروری ہے۔",
    "baseSentenceKey": "itsthedayoftheyear"
  },
  {
    "id": "grammar-t3-q7",
    "pdfNumber": 57,
    "testNumber": 3,
    "questionNumber": 7,
    "category": "Past continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "We __________ watching a film when you called.",
    "options": [
      "were",
      "are",
      "was"
    ],
    "correctIndex": 0,
    "englishExplanation": "We were watching a film when you called. Past continuous: plural subject, was/were. Not: was / are.",
    "urduExplanation": "جمع فاعل کے ساتھ جمع فعل کا استعمال ہوتا ہے۔",
    "baseSentenceKey": "wewatchingafilmwhenyoucalled"
  },
  {
    "id": "grammar-t3-q8",
    "pdfNumber": 58,
    "testNumber": 3,
    "questionNumber": 8,
    "category": "Present perfect",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Tom __________ his homework yet.",
    "options": [
      "hasn't done",
      "didn't done",
      "doesn't do"
    ],
    "correctIndex": 0,
    "englishExplanation": "Tom hasn't done his homework yet. Present perfect: negative present perfect with yet. Not: didn't done / doesn't do.",
    "urduExplanation": "ماضی سے حال تک جاری یا حال پر اثر انداز ہونے والے کام کے لیے Present perfect آتا ہے۔",
    "baseSentenceKey": "tomhishomeworkyet"
  },
  {
    "id": "grammar-t3-q9",
    "pdfNumber": 59,
    "testNumber": 3,
    "questionNumber": 9,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Could I have __________ information, please?",
    "options": [
      "some",
      "many",
      "a"
    ],
    "correctIndex": 0,
    "englishExplanation": "Could I have some information, please? Quantifiers: some with uncountable nouns. Not: a / many.",
    "urduExplanation": "اصول: Quantifiers کے قواعد کے مطابق درست جواب \"some\" ہے۔",
    "baseSentenceKey": "couldihaveinformationplease"
  },
  {
    "id": "grammar-t3-q10",
    "pdfNumber": 60,
    "testNumber": 3,
    "questionNumber": 10,
    "category": "Prepositions",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "He arrived __________ the airport at noon.",
    "options": [
      "at",
      "in",
      "to"
    ],
    "correctIndex": 0,
    "englishExplanation": "He arrived at the airport at noon. Prepositions: arrive at a small place. Not: in / to.",
    "urduExplanation": "اس لفظ کے ساتھ مخصوص پریپوزیشن \"at\" استعمال ہوتی ہے۔",
    "baseSentenceKey": "hearrivedtheairportatnoon"
  },
  {
    "id": "grammar-t3-q11",
    "pdfNumber": 61,
    "testNumber": 3,
    "questionNumber": 11,
    "category": "Prepositions",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She gave the book __________ me.",
    "options": [
      "for",
      "to",
      "at"
    ],
    "correctIndex": 1,
    "englishExplanation": "She gave the book to me. Prepositions: give something to someone. Not: for / at.",
    "urduExplanation": "اس لفظ کے ساتھ مخصوص پریپوزیشن \"to\" استعمال ہوتی ہے۔",
    "baseSentenceKey": "shegavethebookme"
  },
  {
    "id": "grammar-t3-q12",
    "pdfNumber": 62,
    "testNumber": 3,
    "questionNumber": 12,
    "category": "Present perfect continuous",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I __________ for you for an hour!",
    "options": [
      "have been waiting",
      "am waiting",
      "wait"
    ],
    "correctIndex": 0,
    "englishExplanation": "I have been waiting for you for an hour! Present perfect continuous: duration up to now. Not: am waiting / wait.",
    "urduExplanation": "ماضی سے حال تک جاری یا حال پر اثر انداز ہونے والے کام کے لیے Present perfect آتا ہے۔",
    "baseSentenceKey": "iforyouforanhour"
  },
  {
    "id": "grammar-t3-q13",
    "pdfNumber": 63,
    "testNumber": 3,
    "questionNumber": 13,
    "category": "First conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "Unless it stops raining, we __________ the picnic.",
    "options": [
      "will cancel",
      "cancelled",
      "would cancel"
    ],
    "correctIndex": 0,
    "englishExplanation": "Unless it stops raining, we will cancel the picnic. First conditional: unless + present, will + base verb. Not: cancelled / would cancel.",
    "urduExplanation": "شرطیہ جملے کے قواعد کے مطابق افعال کی مناسب ترتیب استعمال ہوتی ہے۔",
    "baseSentenceKey": "unlessitstopsrainingwethepicnic"
  },
  {
    "id": "grammar-t3-q14",
    "pdfNumber": 64,
    "testNumber": 3,
    "questionNumber": 14,
    "category": "Passive",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "These shirts __________ in Turkey.",
    "options": [
      "are making",
      "make",
      "are made"
    ],
    "correctIndex": 2,
    "englishExplanation": "These shirts are made in Turkey. Passive: present simple passive. Not: make / are making.",
    "urduExplanation": "مجہول (Passive) جملے میں بی کی مناسب شکل کے بعد تیسری فارم (past participle) آتی ہے۔",
    "baseSentenceKey": "theseshirtsinturkey"
  },
  {
    "id": "grammar-t3-q15",
    "pdfNumber": 65,
    "testNumber": 3,
    "questionNumber": 15,
    "category": "Reported speech",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She told me she __________ never been to Paris.",
    "options": [
      "had",
      "have",
      "has"
    ],
    "correctIndex": 0,
    "englishExplanation": "She told me she had never been to Paris. Reported speech: backshift to past perfect. Not: has / have.",
    "urduExplanation": "اصول: Reported speech کے قواعد کے مطابق درست جواب \"had\" ہے۔",
    "baseSentenceKey": "shetoldmesheneverbeentoparis"
  },
  {
    "id": "grammar-t3-q16",
    "pdfNumber": 66,
    "testNumber": 3,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The boy __________ was crying was lost.",
    "options": [
      "which",
      "whom",
      "who"
    ],
    "correctIndex": 2,
    "englishExplanation": "The boy who was crying was lost. Relative clauses: subject pronoun for people. Not: whom / which.",
    "urduExplanation": "صلہ والے جملے میں انسانوں کے لیے who/whom اور اشیاء کے لیے which/that آتا ہے۔",
    "baseSentenceKey": "theboywascryingwaslost"
  },
  {
    "id": "grammar-t3-q17",
    "pdfNumber": 67,
    "testNumber": 3,
    "questionNumber": 17,
    "category": "Prepositions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He's responsible __________ the accounts.",
    "options": [
      "of",
      "to",
      "for"
    ],
    "correctIndex": 2,
    "englishExplanation": "He's responsible for the accounts. Prepositions: responsible for. Not: of / to.",
    "urduExplanation": "اس لفظ کے ساتھ مخصوص پریپوزیشن \"for\" استعمال ہوتی ہے۔",
    "baseSentenceKey": "hesresponsibletheaccounts"
  },
  {
    "id": "grammar-t3-q18",
    "pdfNumber": 68,
    "testNumber": 3,
    "questionNumber": 18,
    "category": "So / neither",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I love pizza. - So __________ I.",
    "options": [
      "have",
      "do",
      "am"
    ],
    "correctIndex": 1,
    "englishExplanation": "I love pizza. - So do I. So / neither: the auxiliary matches the present simple. Not: am / have.",
    "urduExplanation": "اصول: So / neither کے قواعد کے مطابق درست جواب \"do\" ہے۔",
    "baseSentenceKey": "ilovepizzasoi"
  },
  {
    "id": "grammar-t3-q19",
    "pdfNumber": 69,
    "testNumber": 3,
    "questionNumber": 19,
    "category": "Modals",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "You __________ smoke here. It's against the rules.",
    "options": [
      "can't",
      "hadn't",
      "needn't"
    ],
    "correctIndex": 0,
    "englishExplanation": "You can't smoke here. It's against the rules. Modals: can't for prohibition. Not: needn't / hadn't.",
    "urduExplanation": "موڈل فعل \"can't\" سیاق و سباق کے مفہوم کو درست ادا کرتا ہے۔",
    "baseSentenceKey": "yousmokehereitsagainsttherules"
  },
  {
    "id": "grammar-t3-q20",
    "pdfNumber": 70,
    "testNumber": 3,
    "questionNumber": 20,
    "category": "Result clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He drove __________ carefully that he avoided the accident.",
    "options": [
      "such",
      "so",
      "too"
    ],
    "correctIndex": 1,
    "englishExplanation": "He drove so carefully that he avoided the accident. Result clauses: so + adverb + that. Not: such / too.",
    "urduExplanation": "اصول: Result clauses کے قواعد کے مطابق درست جواب \"so\" ہے۔",
    "baseSentenceKey": "hedrovecarefullythatheavoidedtheaccident"
  },
  {
    "id": "grammar-t3-q21",
    "pdfNumber": 71,
    "testNumber": 3,
    "questionNumber": 21,
    "category": "Would rather",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I'd rather you __________ me the truth yesterday.",
    "options": [
      "had told",
      "told",
      "tell"
    ],
    "correctIndex": 0,
    "englishExplanation": "I'd rather you had told me the truth yesterday. Would rather: would rather + past perfect for the past. Not: told / tell.",
    "urduExplanation": "اصول: Would rather کے قواعد کے مطابق درست جواب \"had told\" ہے۔",
    "baseSentenceKey": "idratheryoumethetruthyesterday"
  },
  {
    "id": "grammar-t3-q22",
    "pdfNumber": 72,
    "testNumber": 3,
    "questionNumber": 22,
    "category": "Participle clauses",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Not having eaten all day, he __________ very hungry.",
    "options": [
      "had",
      "being",
      "was"
    ],
    "correctIndex": 2,
    "englishExplanation": "Not having eaten all day, he was very hungry. Participle clauses: main verb after a participle clause. Not: being / had.",
    "urduExplanation": "اصول: Participle clauses کے قواعد کے مطابق درست جواب \"was\" ہے۔",
    "baseSentenceKey": "nothavingeatenalldayheveryhungry"
  },
  {
    "id": "grammar-t3-q23",
    "pdfNumber": 73,
    "testNumber": 3,
    "questionNumber": 23,
    "category": "Cleft sentences",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "It was not until midnight __________ he came home.",
    "options": [
      "that",
      "than",
      "when"
    ],
    "correctIndex": 0,
    "englishExplanation": "It was not until midnight that he came home. Cleft sentences: not until ... that. Not: when / than.",
    "urduExplanation": "اصول: Cleft sentences کے قواعد کے مطابق درست جواب \"that\" ہے۔",
    "baseSentenceKey": "itwasnotuntilmidnighthecamehome"
  },
  {
    "id": "grammar-t3-q24",
    "pdfNumber": 74,
    "testNumber": 3,
    "questionNumber": 24,
    "category": "Verb patterns",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "She's too proud __________ for help.",
    "options": [
      "asking",
      "to ask",
      "ask"
    ],
    "correctIndex": 1,
    "englishExplanation": "She's too proud to ask for help. Verb patterns: too + adjective + to-infinitive. Not: asking / ask.",
    "urduExplanation": "اصول: Verb patterns کے قواعد کے مطابق درست جواب \"to ask\" ہے۔",
    "baseSentenceKey": "shestooproudforhelp"
  },
  {
    "id": "grammar-t3-q25",
    "pdfNumber": 75,
    "testNumber": 3,
    "questionNumber": 25,
    "category": "Clauses",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Whatever __________, we will support you.",
    "options": [
      "happens",
      "will happen",
      "happened"
    ],
    "correctIndex": 0,
    "englishExplanation": "Whatever happens, we will support you. Clauses: whatever + present simple for the future. Not: will happen / happened.",
    "urduExplanation": "اصول: Clauses کے قواعد کے مطابق درست جواب \"happens\" ہے۔",
    "baseSentenceKey": "whateverwewillsupportyou"
  },
  {
    "id": "grammar-t4-q1",
    "pdfNumber": 76,
    "testNumber": 4,
    "questionNumber": 1,
    "category": "Present simple",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "My mother __________ in a hospital.",
    "options": [
      "work",
      "works",
      "working"
    ],
    "correctIndex": 1,
    "englishExplanation": "My mother works in a hospital. Present simple: 3rd person singular -s. Not: work / working.",
    "urduExplanation": "تیسرے شخص واحد کے ساتھ Present simple میں فعل میں -s یا -es کا اضافہ ہوتا ہے۔",
    "baseSentenceKey": "mymotherinahospital"
  },
  {
    "id": "grammar-t4-q2",
    "pdfNumber": 77,
    "testNumber": 4,
    "questionNumber": 2,
    "category": "Possessives",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "This is __________ book.",
    "options": [
      "my",
      "me",
      "I"
    ],
    "correctIndex": 0,
    "englishExplanation": "This is my book. Possessives: possessive adjective. Not: me / I.",
    "urduExplanation": "اصول: Possessives کے قواعد کے مطابق درست جواب \"my\" ہے۔",
    "baseSentenceKey": "thisisbook"
  },
  {
    "id": "grammar-t4-q3",
    "pdfNumber": 78,
    "testNumber": 4,
    "questionNumber": 3,
    "category": "Have",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "I __________ a headache.",
    "options": [
      "am",
      "have",
      "has"
    ],
    "correctIndex": 1,
    "englishExplanation": "I have a headache. Have: have for illness with I. Not: am / has.",
    "urduExplanation": "اصول: Have کے قواعد کے مطابق درست جواب \"have\" ہے۔",
    "baseSentenceKey": "iaheadache"
  },
  {
    "id": "grammar-t4-q4",
    "pdfNumber": 79,
    "testNumber": 4,
    "questionNumber": 4,
    "category": "Question forms",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "How old __________ your brother?",
    "options": [
      "does",
      "is",
      "are"
    ],
    "correctIndex": 1,
    "englishExplanation": "How old is your brother? Question forms: be with singular noun. Not: are / does.",
    "urduExplanation": "اصول: Question forms کے قواعد کے مطابق درست جواب \"is\" ہے۔",
    "baseSentenceKey": "howoldyourbrother"
  },
  {
    "id": "grammar-t4-q5",
    "pdfNumber": 80,
    "testNumber": 4,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I __________ my aunt last weekend.",
    "options": [
      "visited",
      "visiting",
      "visit"
    ],
    "correctIndex": 0,
    "englishExplanation": "I visited my aunt last weekend. Past simple: regular past with -ed. Not: visit / visiting.",
    "urduExplanation": "ماضی کے مکمل ہونے والے عمل کے لیے Past simple فعل آتا ہے۔",
    "baseSentenceKey": "imyauntlastweekend"
  },
  {
    "id": "grammar-t4-q6",
    "pdfNumber": 81,
    "testNumber": 4,
    "questionNumber": 6,
    "category": "Comparatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Today is __________ than yesterday.",
    "options": [
      "more warm",
      "warmest",
      "warmer"
    ],
    "correctIndex": 2,
    "englishExplanation": "Today is warmer than yesterday. Comparatives: short adjective + -er. Not: warmest / more warm.",
    "urduExplanation": "دو چیزوں کے موازنے کے لیے کمپیریٹو ڈگری (-er / more) استعمال ہوتی ہے۔",
    "baseSentenceKey": "todayisthanyesterday"
  },
  {
    "id": "grammar-t4-q7",
    "pdfNumber": 82,
    "testNumber": 4,
    "questionNumber": 7,
    "category": "Present continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Don't make noise; Dad __________.",
    "options": [
      "is working",
      "work",
      "works"
    ],
    "correctIndex": 0,
    "englishExplanation": "Don't make noise; Dad is working. Present continuous: action happening now. Not: works / work.",
    "urduExplanation": "اس وقت جاری عمل کے لیے Present continuous استعمال ہوتا ہے۔",
    "baseSentenceKey": "dontmakenoisedad"
  },
  {
    "id": "grammar-t4-q8",
    "pdfNumber": 83,
    "testNumber": 4,
    "questionNumber": 8,
    "category": "Present perfect",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Tom and I __________ friends since school.",
    "options": [
      "are",
      "were",
      "have been"
    ],
    "correctIndex": 2,
    "englishExplanation": "Tom and I have been friends since school. Present perfect: state continuing to now. Not: are / were.",
    "urduExplanation": "ماضی سے حال تک جاری یا حال پر اثر انداز ہونے والے کام کے لیے Present perfect آتا ہے۔",
    "baseSentenceKey": "tomandifriendssinceschool"
  },
  {
    "id": "grammar-t4-q9",
    "pdfNumber": 84,
    "testNumber": 4,
    "questionNumber": 9,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She has __________ homework today.",
    "options": [
      "a few",
      "many",
      "a lot of"
    ],
    "correctIndex": 2,
    "englishExplanation": "She has a lot of homework today. Quantifiers: a lot of with uncountable nouns. Not: many / a few.",
    "urduExplanation": "اصول: Quantifiers کے قواعد کے مطابق درست جواب \"a lot of\" ہے۔",
    "baseSentenceKey": "shehashomeworktoday"
  },
  {
    "id": "grammar-t4-q10",
    "pdfNumber": 85,
    "testNumber": 4,
    "questionNumber": 10,
    "category": "Prepositions",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I live __________ a small flat.",
    "options": [
      "in",
      "on",
      "at"
    ],
    "correctIndex": 0,
    "englishExplanation": "I live in a small flat. Prepositions: in for enclosed places. Not: at / on.",
    "urduExplanation": "اس لفظ کے ساتھ مخصوص پریپوزیشن \"in\" استعمال ہوتی ہے۔",
    "baseSentenceKey": "iliveasmallflat"
  },
  {
    "id": "grammar-t4-q11",
    "pdfNumber": 86,
    "testNumber": 4,
    "questionNumber": 11,
    "category": "Comparison",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "My phone is not __________ expensive as yours.",
    "options": [
      "like",
      "than",
      "as"
    ],
    "correctIndex": 2,
    "englishExplanation": "My phone is not as expensive as yours. Comparison: not as ... as. Not: than / like.",
    "urduExplanation": "اصول: Comparison کے قواعد کے مطابق درست جواب \"as\" ہے۔",
    "baseSentenceKey": "myphoneisnotexpensiveasyours"
  },
  {
    "id": "grammar-t4-q12",
    "pdfNumber": 87,
    "testNumber": 4,
    "questionNumber": 12,
    "category": "Present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I __________ to Italy three times.",
    "options": [
      "was being",
      "has been",
      "have been"
    ],
    "correctIndex": 2,
    "englishExplanation": "I have been to Italy three times. Present perfect: experience up to now. Not: has been / was being.",
    "urduExplanation": "ماضی سے حال تک جاری یا حال پر اثر انداز ہونے والے کام کے لیے Present perfect آتا ہے۔",
    "baseSentenceKey": "itoitalythreetimes"
  },
  {
    "id": "grammar-t4-q13",
    "pdfNumber": 88,
    "testNumber": 4,
    "questionNumber": 13,
    "category": "Zero conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If you mix red and blue, you __________ purple.",
    "options": [
      "get",
      "would get",
      "will got"
    ],
    "correctIndex": 0,
    "englishExplanation": "If you mix red and blue, you get purple. Zero conditional: general truth. Not: will got / would get.",
    "urduExplanation": "شرطیہ جملے کے قواعد کے مطابق افعال کی مناسب ترتیب استعمال ہوتی ہے۔",
    "baseSentenceKey": "ifyoumixredandblueyoupurple"
  },
  {
    "id": "grammar-t4-q14",
    "pdfNumber": 89,
    "testNumber": 4,
    "questionNumber": 14,
    "category": "Passive",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "A new road __________ built near the school.",
    "options": [
      "is being",
      "has being",
      "are being"
    ],
    "correctIndex": 0,
    "englishExplanation": "A new road is being built near the school. Passive: present continuous passive. Not: are being / has being.",
    "urduExplanation": "اس وقت جاری عمل کے لیے Present continuous استعمال ہوتا ہے۔",
    "baseSentenceKey": "anewroadbuiltneartheschool"
  },
  {
    "id": "grammar-t4-q15",
    "pdfNumber": 90,
    "testNumber": 4,
    "questionNumber": 15,
    "category": "Reported speech",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He told me he __________ come to the party.",
    "options": [
      "can't",
      "hasn't",
      "couldn't"
    ],
    "correctIndex": 2,
    "englishExplanation": "He told me he couldn't come to the party. Reported speech: backshift of can. Not: can't / hasn't.",
    "urduExplanation": "اصول: Reported speech کے قواعد کے مطابق درست جواب \"couldn't\" ہے۔",
    "baseSentenceKey": "hetoldmehecometotheparty"
  },
  {
    "id": "grammar-t4-q16",
    "pdfNumber": 91,
    "testNumber": 4,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I met a man __________ job is to train dogs.",
    "options": [
      "who",
      "whose",
      "which"
    ],
    "correctIndex": 1,
    "englishExplanation": "I met a man whose job is to train dogs. Relative clauses: whose shows possession. Not: who / which.",
    "urduExplanation": "صلہ والے جملے میں انسانوں کے لیے who/whom اور اشیاء کے لیے which/that آتا ہے۔",
    "baseSentenceKey": "imetamanjobistotraindogs"
  },
  {
    "id": "grammar-t4-q17",
    "pdfNumber": 92,
    "testNumber": 4,
    "questionNumber": 17,
    "category": "Prepositions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He is not used __________ the cold weather.",
    "options": [
      "with",
      "to",
      "for"
    ],
    "correctIndex": 1,
    "englishExplanation": "He is not used to the cold weather. Prepositions: be used to. Not: for / with.",
    "urduExplanation": "اس لفظ کے ساتھ مخصوص پریپوزیشن \"to\" استعمال ہوتی ہے۔",
    "baseSentenceKey": "heisnotusedthecoldweather"
  },
  {
    "id": "grammar-t4-q18",
    "pdfNumber": 93,
    "testNumber": 4,
    "questionNumber": 18,
    "category": "Prepositions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She is fond __________ chocolate.",
    "options": [
      "from",
      "for",
      "of"
    ],
    "correctIndex": 2,
    "englishExplanation": "She is fond of chocolate. Prepositions: fond of. Not: for / from.",
    "urduExplanation": "اس لفظ کے ساتھ مخصوص پریپوزیشن \"of\" استعمال ہوتی ہے۔",
    "baseSentenceKey": "sheisfondchocolate"
  },
  {
    "id": "grammar-t4-q19",
    "pdfNumber": 94,
    "testNumber": 4,
    "questionNumber": 19,
    "category": "Modals",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "__________ I borrow your pen, please?",
    "options": [
      "Should",
      "Must",
      "May"
    ],
    "correctIndex": 2,
    "englishExplanation": "May I borrow your pen, please? Modals: may for polite permission. Not: Must / Should.",
    "urduExplanation": "موڈل فعل \"May\" سیاق و سباق کے مفہوم کو درست ادا کرتا ہے۔",
    "baseSentenceKey": "iborrowyourpenplease"
  },
  {
    "id": "grammar-t4-q20",
    "pdfNumber": 95,
    "testNumber": 4,
    "questionNumber": 20,
    "category": "Present perfect continuous",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She __________ here since 9 a.m. and is still waiting.",
    "options": [
      "waits",
      "is waiting",
      "has been waiting"
    ],
    "correctIndex": 2,
    "englishExplanation": "She has been waiting here since 9 a.m. and is still waiting. Present perfect continuous: since + point in time. Not: waits / is waiting.",
    "urduExplanation": "ماضی سے حال تک جاری یا حال پر اثر انداز ہونے والے کام کے لیے Present perfect آتا ہے۔",
    "baseSentenceKey": "sheheresince9amandisstillwaiting"
  },
  {
    "id": "grammar-t4-q21",
    "pdfNumber": 96,
    "testNumber": 4,
    "questionNumber": 21,
    "category": "Verb patterns",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I regret __________ you that the flight is cancelled.",
    "options": [
      "tell",
      "telling",
      "to tell"
    ],
    "correctIndex": 2,
    "englishExplanation": "I regret to tell you that the flight is cancelled. Verb patterns: regret to + verb for bad news. Not: telling / tell.",
    "urduExplanation": "اصول: Verb patterns کے قواعد کے مطابق درست جواب \"to tell\" ہے۔",
    "baseSentenceKey": "iregretyouthattheflightiscancelled"
  },
  {
    "id": "grammar-t4-q22",
    "pdfNumber": 97,
    "testNumber": 4,
    "questionNumber": 22,
    "category": "Third conditional",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "If she had left earlier, she __________ the train.",
    "options": [
      "would catch",
      "had caught",
      "would have caught"
    ],
    "correctIndex": 2,
    "englishExplanation": "If she had left earlier, she would have caught the train. Third conditional: if + past perfect, would have + participle. Not: would catch / had caught.",
    "urduExplanation": "شرطیہ جملے کے قواعد کے مطابق افعال کی مناسب ترتیب استعمال ہوتی ہے۔",
    "baseSentenceKey": "ifshehadleftearliershethetrain"
  },
  {
    "id": "grammar-t4-q23",
    "pdfNumber": 98,
    "testNumber": 4,
    "questionNumber": 23,
    "category": "Fixed expressions",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "The meeting is __________ to start at nine.",
    "options": [
      "due",
      "should",
      "ought"
    ],
    "correctIndex": 0,
    "englishExplanation": "The meeting is due to start at nine. Fixed expressions: be due to + verb. Not: ought / should.",
    "urduExplanation": "اصول: Fixed expressions کے قواعد کے مطابق درست جواب \"due\" ہے۔",
    "baseSentenceKey": "themeetingistostartatnine"
  },
  {
    "id": "grammar-t4-q24",
    "pdfNumber": 99,
    "testNumber": 4,
    "questionNumber": 24,
    "category": "Wishes and preferences",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I'd prefer it if you __________ the music down.",
    "options": [
      "will turn",
      "turn",
      "turned"
    ],
    "correctIndex": 2,
    "englishExplanation": "I'd prefer it if you turned the music down. Wishes and preferences: it if + past simple. Not: turn / will turn.",
    "urduExplanation": "ماضی کے مکمل ہونے والے عمل کے لیے Past simple فعل آتا ہے۔",
    "baseSentenceKey": "idpreferitifyouthemusicdown"
  },
  {
    "id": "grammar-t4-q25",
    "pdfNumber": 100,
    "testNumber": 4,
    "questionNumber": 25,
    "category": "Inversion",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "So tired __________ that he fell asleep at once.",
    "options": [
      "he was",
      "was he",
      "is he"
    ],
    "correctIndex": 1,
    "englishExplanation": "So tired was he that he fell asleep at once. Inversion: so + adjective + inversion. Not: he was / is he.",
    "urduExplanation": "منفی یا تاکیدی الفاظ سے شروع ہونے والے جملوں میں فعل فاعل سے پہلے آ جاتا ہے۔",
    "baseSentenceKey": "sotiredthathefellasleepatonce"
  },
  {
    "id": "grammar-t5-q1",
    "pdfNumber": 101,
    "testNumber": 5,
    "questionNumber": 1,
    "category": "Present simple",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "We __________ eggs for breakfast.",
    "options": [
      "eat",
      "eating",
      "eats"
    ],
    "correctIndex": 0,
    "englishExplanation": "We eat eggs for breakfast. Present simple: plural subject, base verb. Not: eats / eating.",
    "urduExplanation": "جمع فاعل کے ساتھ جمع فعل کا استعمال ہوتا ہے۔",
    "baseSentenceKey": "weeggsforbreakfast"
  },
  {
    "id": "grammar-t5-q2",
    "pdfNumber": 102,
    "testNumber": 5,
    "questionNumber": 2,
    "category": "Question words",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "__________ is the station? - It's near the park.",
    "options": [
      "Where",
      "Who",
      "When"
    ],
    "correctIndex": 0,
    "englishExplanation": "Where is the station? - It's near the park. Question words: where asks about place. Not: Who / When.",
    "urduExplanation": "اصول: Question words کے قواعد کے مطابق درست جواب \"Where\" ہے۔",
    "baseSentenceKey": "isthestationitsnearthepark"
  },
  {
    "id": "grammar-t5-q3",
    "pdfNumber": 103,
    "testNumber": 5,
    "questionNumber": 3,
    "category": "Have",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "He __________ a motorbike.",
    "options": [
      "is",
      "have",
      "has"
    ],
    "correctIndex": 2,
    "englishExplanation": "He has a motorbike. Have: have, 3rd person singular. Not: have / is.",
    "urduExplanation": "تیسرے شخص واحد کے ساتھ Present simple میں فعل میں -s یا -es کا اضافہ ہوتا ہے۔",
    "baseSentenceKey": "heamotorbike"
  },
  {
    "id": "grammar-t5-q4",
    "pdfNumber": 104,
    "testNumber": 5,
    "questionNumber": 4,
    "category": "Articles",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "I have __________ orange.",
    "options": [
      "the",
      "an",
      "a"
    ],
    "correctIndex": 1,
    "englishExplanation": "I have an orange. Articles: an before a vowel sound. Not: a / the.",
    "urduExplanation": "اصول: Articles کے قواعد کے مطابق درست جواب \"an\" ہے۔",
    "baseSentenceKey": "ihaveorange"
  },
  {
    "id": "grammar-t5-q5",
    "pdfNumber": 105,
    "testNumber": 5,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "He __________ a new bike for his birthday.",
    "options": [
      "gets",
      "got",
      "get"
    ],
    "correctIndex": 1,
    "englishExplanation": "He got a new bike for his birthday. Past simple: irregular past of get. Not: get / gets.",
    "urduExplanation": "ماضی کے مکمل ہونے والے عمل کے لیے Past simple فعل آتا ہے۔",
    "baseSentenceKey": "heanewbikeforhisbirthday"
  },
  {
    "id": "grammar-t5-q6",
    "pdfNumber": 106,
    "testNumber": 5,
    "questionNumber": 6,
    "category": "Superlatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "This is the __________ book I've read.",
    "options": [
      "better",
      "most good",
      "best"
    ],
    "correctIndex": 2,
    "englishExplanation": "This is the best book I've read. Superlatives: irregular superlative of good. Not: better / most good.",
    "urduExplanation": "سپرلیٹو ڈگری کے ساتھ \"the\" کا استعمال ضروری ہے۔",
    "baseSentenceKey": "thisisthebookiveread"
  },
  {
    "id": "grammar-t5-q7",
    "pdfNumber": 107,
    "testNumber": 5,
    "questionNumber": 7,
    "category": "Word forms",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I'm __________ to see you again.",
    "options": [
      "gladly",
      "glad",
      "gladden"
    ],
    "correctIndex": 1,
    "englishExplanation": "I'm glad to see you again. Word forms: adjective after be. Not: gladly / gladden.",
    "urduExplanation": "اصول: Word forms کے قواعد کے مطابق درست جواب \"glad\" ہے۔",
    "baseSentenceKey": "imtoseeyouagain"
  },
  {
    "id": "grammar-t5-q8",
    "pdfNumber": 108,
    "testNumber": 5,
    "questionNumber": 8,
    "category": "Past simple negative",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "We __________ go out because it was raining.",
    "options": [
      "weren't",
      "didn't",
      "don't"
    ],
    "correctIndex": 1,
    "englishExplanation": "We didn't go out because it was raining. Past simple negative: did not + base verb. Not: don't / weren't.",
    "urduExplanation": "ماضی کے مکمل ہونے والے عمل کے لیے Past simple فعل آتا ہے۔",
    "baseSentenceKey": "wegooutbecauseitwasraining"
  },
  {
    "id": "grammar-t5-q9",
    "pdfNumber": 109,
    "testNumber": 5,
    "questionNumber": 9,
    "category": "Agreement",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Both of my parents __________ English.",
    "options": [
      "speak",
      "speaking",
      "speaks"
    ],
    "correctIndex": 0,
    "englishExplanation": "Both of my parents speak English. Agreement: both takes a plural verb. Not: speaks / speaking.",
    "urduExplanation": "اصول: Agreement کے قواعد کے مطابق درست جواب \"speak\" ہے۔",
    "baseSentenceKey": "bothofmyparentsenglish"
  },
  {
    "id": "grammar-t5-q10",
    "pdfNumber": 110,
    "testNumber": 5,
    "questionNumber": 10,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I have __________ money in my wallet. Can I borrow some?",
    "options": [
      "none",
      "any",
      "no"
    ],
    "correctIndex": 2,
    "englishExplanation": "I have no money in my wallet. Can I borrow some? Quantifiers: no + noun. Not: any / none.",
    "urduExplanation": "اصول: Quantifiers کے قواعد کے مطابق درست جواب \"no\" ہے۔",
    "baseSentenceKey": "ihavemoneyinmywalletcaniborrowsome"
  },
  {
    "id": "grammar-t5-q11",
    "pdfNumber": 111,
    "testNumber": 5,
    "questionNumber": 11,
    "category": "Present simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She __________ her hair every morning.",
    "options": [
      "brushes",
      "brushing",
      "brush"
    ],
    "correctIndex": 0,
    "englishExplanation": "She brushes her hair every morning. Present simple: 3rd person -es. Not: brush / brushing.",
    "urduExplanation": "اصول: Present simple کے قواعد کے مطابق درست جواب \"brushes\" ہے۔",
    "baseSentenceKey": "sheherhaireverymorning"
  },
  {
    "id": "grammar-t5-q12",
    "pdfNumber": 112,
    "testNumber": 5,
    "questionNumber": 12,
    "category": "Present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "How long __________ you known each other?",
    "options": [
      "did",
      "are",
      "have"
    ],
    "correctIndex": 2,
    "englishExplanation": "How long have you known each other? Present perfect: have in questions. Not: did / are.",
    "urduExplanation": "ماضی سے حال تک جاری یا حال پر اثر انداز ہونے والے کام کے لیے Present perfect آتا ہے۔",
    "baseSentenceKey": "howlongyouknowneachother"
  },
  {
    "id": "grammar-t5-q13",
    "pdfNumber": 113,
    "testNumber": 5,
    "questionNumber": 13,
    "category": "Time clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I will call you as soon as I __________.",
    "options": [
      "arrived",
      "will arrive",
      "arrive"
    ],
    "correctIndex": 2,
    "englishExplanation": "I will call you as soon as I arrive. Time clauses: present simple for future after as soon as. Not: will arrive / arrived.",
    "urduExplanation": "اصول: Time clauses کے قواعد کے مطابق درست جواب \"arrive\" ہے۔",
    "baseSentenceKey": "iwillcallyouassoonasi"
  },
  {
    "id": "grammar-t5-q14",
    "pdfNumber": 114,
    "testNumber": 5,
    "questionNumber": 14,
    "category": "Passive",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The cake __________ eaten before we arrived.",
    "options": [
      "has been",
      "was being",
      "had been"
    ],
    "correctIndex": 2,
    "englishExplanation": "The cake had been eaten before we arrived. Passive: past perfect passive. Not: was being / has been.",
    "urduExplanation": "مجہول (Passive) جملے میں بی کی مناسب شکل کے بعد تیسری فارم (past participle) آتی ہے۔",
    "baseSentenceKey": "thecakeeatenbeforewearrived"
  },
  {
    "id": "grammar-t5-q15",
    "pdfNumber": 115,
    "testNumber": 5,
    "questionNumber": 15,
    "category": "Verb patterns",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He asked her to __________ him.",
    "options": [
      "helping",
      "help",
      "helped"
    ],
    "correctIndex": 1,
    "englishExplanation": "He asked her to help him. Verb patterns: ask + object + to-infinitive. Not: helping / helped.",
    "urduExplanation": "اصول: Verb patterns کے قواعد کے مطابق درست جواب \"help\" ہے۔",
    "baseSentenceKey": "heaskedhertohim"
  },
  {
    "id": "grammar-t5-q16",
    "pdfNumber": 116,
    "testNumber": 5,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "Everything __________ he said was true.",
    "options": [
      "who",
      "that",
      "what"
    ],
    "correctIndex": 1,
    "englishExplanation": "Everything that he said was true. Relative clauses: that after everything. Not: what / who.",
    "urduExplanation": "صلہ والے جملے میں انسانوں کے لیے who/whom اور اشیاء کے لیے which/that آتا ہے۔",
    "baseSentenceKey": "everythinghesaidwastrue"
  },
  {
    "id": "grammar-t5-q17",
    "pdfNumber": 117,
    "testNumber": 5,
    "questionNumber": 17,
    "category": "Prepositions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "They congratulated her __________ her success.",
    "options": [
      "at",
      "on",
      "for"
    ],
    "correctIndex": 1,
    "englishExplanation": "They congratulated her on her success. Prepositions: congratulate on. Not: for / at.",
    "urduExplanation": "اس لفظ کے ساتھ مخصوص پریپوزیشن \"on\" استعمال ہوتی ہے۔",
    "baseSentenceKey": "theycongratulatedherhersuccess"
  },
  {
    "id": "grammar-t5-q18",
    "pdfNumber": 118,
    "testNumber": 5,
    "questionNumber": 18,
    "category": "Question tags",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "You haven't seen my keys, __________?",
    "options": [
      "haven't you",
      "have you",
      "did you"
    ],
    "correctIndex": 1,
    "englishExplanation": "You haven't seen my keys, have you? Question tags: a negative statement takes a positive tag. Not: haven't you / did you.",
    "urduExplanation": "اصول: Question tags کے قواعد کے مطابق درست جواب \"have you\" ہے۔",
    "baseSentenceKey": "youhaventseenmykeys"
  },
  {
    "id": "grammar-t5-q19",
    "pdfNumber": 119,
    "testNumber": 5,
    "questionNumber": 19,
    "category": "Modals",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "You had __________ see a doctor.",
    "options": [
      "good",
      "better",
      "best"
    ],
    "correctIndex": 1,
    "englishExplanation": "You had better see a doctor. Modals: had better + base verb. Not: best / good.",
    "urduExplanation": "موڈل فعل \"better\" سیاق و سباق کے مفہوم کو درست ادا کرتا ہے۔",
    "baseSentenceKey": "youhadseeadoctor"
  },
  {
    "id": "grammar-t5-q20",
    "pdfNumber": 120,
    "testNumber": 5,
    "questionNumber": 20,
    "category": "Modals of deduction",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He __________ have forgotten; he never forgets.",
    "options": [
      "mustn't",
      "can't",
      "needn't"
    ],
    "correctIndex": 1,
    "englishExplanation": "He can't have forgotten; he never forgets. Modals of deduction: can't have + participle. Not: mustn't / needn't.",
    "urduExplanation": "موڈل فعل \"can't\" سیاق و سباق کے مفہوم کو درست ادا کرتا ہے۔",
    "baseSentenceKey": "hehaveforgottenheneverforgets"
  },
  {
    "id": "grammar-t5-q21",
    "pdfNumber": 121,
    "testNumber": 5,
    "questionNumber": 21,
    "category": "Conditionals",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I'd be grateful __________ you could send the form.",
    "options": [
      "unless",
      "when",
      "if"
    ],
    "correctIndex": 2,
    "englishExplanation": "I'd be grateful if you could send the form. Conditionals: would be grateful if. Not: when / unless.",
    "urduExplanation": "شرطیہ جملے کے قواعد کے مطابق افعال کی مناسب ترتیب استعمال ہوتی ہے۔",
    "baseSentenceKey": "idbegratefulyoucouldsendtheform"
  },
  {
    "id": "grammar-t5-q22",
    "pdfNumber": 122,
    "testNumber": 5,
    "questionNumber": 22,
    "category": "Relative clauses",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "He turned the offer down, __________ was a pity.",
    "options": [
      "which",
      "what",
      "that"
    ],
    "correctIndex": 0,
    "englishExplanation": "He turned the offer down, which was a pity. Relative clauses: which refers to a whole clause. Not: what / that.",
    "urduExplanation": "صلہ والے جملے میں انسانوں کے لیے who/whom اور اشیاء کے لیے which/that آتا ہے۔",
    "baseSentenceKey": "heturnedtheofferdownwasapity"
  },
  {
    "id": "grammar-t5-q23",
    "pdfNumber": 123,
    "testNumber": 5,
    "questionNumber": 23,
    "category": "Linkers",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Despite the fact __________ it rained, we enjoyed the day.",
    "options": [
      "what",
      "that",
      "which"
    ],
    "correctIndex": 1,
    "englishExplanation": "Despite the fact that it rained, we enjoyed the day. Linkers: despite the fact that. Not: which / what.",
    "urduExplanation": "اصول: Linkers کے قواعد کے مطابق درست جواب \"that\" ہے۔",
    "baseSentenceKey": "despitethefactitrainedweenjoyedtheday"
  },
  {
    "id": "grammar-t5-q24",
    "pdfNumber": 124,
    "testNumber": 5,
    "questionNumber": 24,
    "category": "Verb patterns",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "He pretended __________ asleep.",
    "options": [
      "being",
      "be",
      "to be"
    ],
    "correctIndex": 2,
    "englishExplanation": "He pretended to be asleep. Verb patterns: pretend + to-infinitive. Not: being / be.",
    "urduExplanation": "اصول: Verb patterns کے قواعد کے مطابق درست جواب \"to be\" ہے۔",
    "baseSentenceKey": "hepretendedasleep"
  },
  {
    "id": "grammar-t5-q25",
    "pdfNumber": 125,
    "testNumber": 5,
    "questionNumber": 25,
    "category": "Conditionals",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Should it rain, the event __________ indoors.",
    "options": [
      "will be held",
      "held",
      "is holding"
    ],
    "correctIndex": 0,
    "englishExplanation": "Should it rain, the event will be held indoors. Conditionals: inverted first conditional. Not: is holding / held.",
    "urduExplanation": "شرطیہ جملے کے قواعد کے مطابق افعال کی مناسب ترتیب استعمال ہوتی ہے۔",
    "baseSentenceKey": "shoulditraintheeventindoors"
  },
  {
    "id": "grammar-t6-q1",
    "pdfNumber": 126,
    "testNumber": 6,
    "questionNumber": 1,
    "category": "Have",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "My sister __________ long hair.",
    "options": [
      "have",
      "has",
      "is"
    ],
    "correctIndex": 1,
    "englishExplanation": "My sister has long hair. Have: have, 3rd person singular. Not: have / is.",
    "urduExplanation": "تیسرے شخص واحد کے ساتھ Present simple میں فعل میں -s یا -es کا اضافہ ہوتا ہے۔",
    "baseSentenceKey": "mysisterlonghair"
  },
  {
    "id": "grammar-t6-q2",
    "pdfNumber": 127,
    "testNumber": 6,
    "questionNumber": 2,
    "category": "Present simple negative",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "We don't __________ breakfast at home.",
    "options": [
      "have",
      "has",
      "having"
    ],
    "correctIndex": 0,
    "englishExplanation": "We don't have breakfast at home. Present simple negative: base verb after don't. Not: has / having.",
    "urduExplanation": "اصول: Present simple negative کے قواعد کے مطابق درست جواب \"have\" ہے۔",
    "baseSentenceKey": "wedontbreakfastathome"
  },
  {
    "id": "grammar-t6-q3",
    "pdfNumber": 128,
    "testNumber": 6,
    "questionNumber": 3,
    "category": "Question words",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "__________ is your favourite colour?",
    "options": [
      "When",
      "What",
      "Who"
    ],
    "correctIndex": 1,
    "englishExplanation": "What is your favourite colour? Question words: what for things. Not: Who / When.",
    "urduExplanation": "اصول: Question words کے قواعد کے مطابق درست جواب \"What\" ہے۔",
    "baseSentenceKey": "isyourfavouritecolour"
  },
  {
    "id": "grammar-t6-q4",
    "pdfNumber": 129,
    "testNumber": 6,
    "questionNumber": 4,
    "category": "Prepositions",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "The cat is __________ the box.",
    "options": [
      "at",
      "to",
      "in"
    ],
    "correctIndex": 2,
    "englishExplanation": "The cat is in the box. Prepositions: in for inside. Not: at / to.",
    "urduExplanation": "اس لفظ کے ساتھ مخصوص پریپوزیشن \"in\" استعمال ہوتی ہے۔",
    "baseSentenceKey": "thecatisthebox"
  },
  {
    "id": "grammar-t6-q5",
    "pdfNumber": 130,
    "testNumber": 6,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She __________ a long email to her boss.",
    "options": [
      "written",
      "write",
      "wrote"
    ],
    "correctIndex": 2,
    "englishExplanation": "She wrote a long email to her boss. Past simple: irregular past of write. Not: write / written.",
    "urduExplanation": "ماضی کے مکمل ہونے والے عمل کے لیے Past simple فعل آتا ہے۔",
    "baseSentenceKey": "shealongemailtoherboss"
  },
  {
    "id": "grammar-t6-q6",
    "pdfNumber": 131,
    "testNumber": 6,
    "questionNumber": 6,
    "category": "Comparatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "The weather is __________ in summer than in winter.",
    "options": [
      "more hot",
      "hotter",
      "hottest"
    ],
    "correctIndex": 1,
    "englishExplanation": "The weather is hotter in summer than in winter. Comparatives: double the consonant + -er. Not: hottest / more hot.",
    "urduExplanation": "دو چیزوں کے موازنے کے لیے کمپیریٹو ڈگری (-er / more) استعمال ہوتی ہے۔",
    "baseSentenceKey": "theweatherisinsummerthaninwinter"
  },
  {
    "id": "grammar-t6-q7",
    "pdfNumber": 132,
    "testNumber": 6,
    "questionNumber": 7,
    "category": "Present continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "What __________ you doing tomorrow evening?",
    "options": [
      "are",
      "did",
      "do"
    ],
    "correctIndex": 0,
    "englishExplanation": "What are you doing tomorrow evening? Present continuous: future arrangement. Not: do / did.",
    "urduExplanation": "اس وقت جاری عمل کے لیے Present continuous استعمال ہوتا ہے۔",
    "baseSentenceKey": "whatyoudoingtomorrowevening"
  },
  {
    "id": "grammar-t6-q8",
    "pdfNumber": 133,
    "testNumber": 6,
    "questionNumber": 8,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "He __________ his leg while playing football.",
    "options": [
      "break",
      "breaks",
      "broke"
    ],
    "correctIndex": 2,
    "englishExplanation": "He broke his leg while playing football. Past simple: irregular past of break. Not: break / breaks.",
    "urduExplanation": "ماضی کے مکمل ہونے والے عمل کے لیے Past simple فعل آتا ہے۔",
    "baseSentenceKey": "hehislegwhileplayingfootball"
  },
  {
    "id": "grammar-t6-q9",
    "pdfNumber": 134,
    "testNumber": 6,
    "questionNumber": 9,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I've got __________ friends in London.",
    "options": [
      "a little",
      "much",
      "a few"
    ],
    "correctIndex": 2,
    "englishExplanation": "I've got a few friends in London. Quantifiers: a few with countable nouns. Not: a little / much.",
    "urduExplanation": "اصول: Quantifiers کے قواعد کے مطابق درست جواب \"a few\" ہے۔",
    "baseSentenceKey": "ivegotfriendsinlondon"
  },
  {
    "id": "grammar-t6-q10",
    "pdfNumber": 135,
    "testNumber": 6,
    "questionNumber": 10,
    "category": "Linkers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I was ill, __________ I stayed at home.",
    "options": [
      "so",
      "because",
      "but"
    ],
    "correctIndex": 0,
    "englishExplanation": "I was ill, so I stayed at home. Linkers: so introduces a result. Not: because / but.",
    "urduExplanation": "اصول: Linkers کے قواعد کے مطابق درست جواب \"so\" ہے۔",
    "baseSentenceKey": "iwasillistayedathome"
  },
  {
    "id": "grammar-t6-q11",
    "pdfNumber": 136,
    "testNumber": 6,
    "questionNumber": 11,
    "category": "Present simple negative",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Can I use your phone? Mine __________ work.",
    "options": [
      "don't",
      "isn't",
      "doesn't"
    ],
    "correctIndex": 2,
    "englishExplanation": "Can I use your phone? Mine doesn't work. Present simple negative: does not with 3rd person. Not: don't / isn't.",
    "urduExplanation": "اصول: Present simple negative کے قواعد کے مطابق درست جواب \"doesn't\" ہے۔",
    "baseSentenceKey": "caniuseyourphoneminework"
  },
  {
    "id": "grammar-t6-q12",
    "pdfNumber": 137,
    "testNumber": 6,
    "questionNumber": 12,
    "category": "Passive",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The work __________ finished yet.",
    "options": [
      "isn't",
      "hasn't been",
      "wasn't"
    ],
    "correctIndex": 1,
    "englishExplanation": "The work hasn't been finished yet. Passive: present perfect passive. Not: isn't / wasn't.",
    "urduExplanation": "ماضی سے حال تک جاری یا حال پر اثر انداز ہونے والے کام کے لیے Present perfect آتا ہے۔",
    "baseSentenceKey": "theworkfinishedyet"
  },
  {
    "id": "grammar-t6-q13",
    "pdfNumber": 138,
    "testNumber": 6,
    "questionNumber": 13,
    "category": "Second conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If I were taller, I __________ basketball.",
    "options": [
      "would play",
      "played",
      "will play"
    ],
    "correctIndex": 0,
    "englishExplanation": "If I were taller, I would play basketball. Second conditional: if + were, would + base verb. Not: will play / played.",
    "urduExplanation": "شرطیہ جملے کے قواعد کے مطابق افعال کی مناسب ترتیب استعمال ہوتی ہے۔",
    "baseSentenceKey": "ifiweretalleribasketball"
  },
  {
    "id": "grammar-t6-q14",
    "pdfNumber": 139,
    "testNumber": 6,
    "questionNumber": 14,
    "category": "Passive",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "Smoking __________ in this building.",
    "options": [
      "is not allowed",
      "not allow",
      "isn't allowing"
    ],
    "correctIndex": 0,
    "englishExplanation": "Smoking is not allowed in this building. Passive: present simple passive. Not: not allow / isn't allowing.",
    "urduExplanation": "مجہول (Passive) جملے میں بی کی مناسب شکل کے بعد تیسری فارم (past participle) آتی ہے۔",
    "baseSentenceKey": "smokinginthisbuilding"
  },
  {
    "id": "grammar-t6-q15",
    "pdfNumber": 140,
    "testNumber": 6,
    "questionNumber": 15,
    "category": "Reported speech",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The teacher told us __________ quiet.",
    "options": [
      "being",
      "be",
      "to be"
    ],
    "correctIndex": 2,
    "englishExplanation": "The teacher told us to be quiet. Reported speech: tell + object + to-infinitive. Not: being / be.",
    "urduExplanation": "اصول: Reported speech کے قواعد کے مطابق درست جواب \"to be\" ہے۔",
    "baseSentenceKey": "theteachertoldusquiet"
  },
  {
    "id": "grammar-t6-q16",
    "pdfNumber": 141,
    "testNumber": 6,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "Is there anyone __________ can help me?",
    "options": [
      "whom",
      "whose",
      "who"
    ],
    "correctIndex": 2,
    "englishExplanation": "Is there anyone who can help me? Relative clauses: subject pronoun for people. Not: whose / whom.",
    "urduExplanation": "صلہ والے جملے میں انسانوں کے لیے who/whom اور اشیاء کے لیے which/that آتا ہے۔",
    "baseSentenceKey": "isthereanyonecanhelpme"
  },
  {
    "id": "grammar-t6-q17",
    "pdfNumber": 142,
    "testNumber": 6,
    "questionNumber": 17,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "We're looking for a hotel __________ is near the beach.",
    "options": [
      "that",
      "what",
      "who"
    ],
    "correctIndex": 0,
    "englishExplanation": "We're looking for a hotel that is near the beach. Relative clauses: that for things. Not: what / who.",
    "urduExplanation": "صلہ والے جملے میں انسانوں کے لیے who/whom اور اشیاء کے لیے which/that آتا ہے۔",
    "baseSentenceKey": "werelookingforahotelisnearthebeach"
  },
  {
    "id": "grammar-t6-q18",
    "pdfNumber": 143,
    "testNumber": 6,
    "questionNumber": 18,
    "category": "Verb patterns",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He's too young __________ a car.",
    "options": [
      "drive",
      "to drive",
      "driving"
    ],
    "correctIndex": 1,
    "englishExplanation": "He's too young to drive a car. Verb patterns: too + adjective + to-infinitive. Not: driving / drive.",
    "urduExplanation": "اصول: Verb patterns کے قواعد کے مطابق درست جواب \"to drive\" ہے۔",
    "baseSentenceKey": "hestooyoungacar"
  },
  {
    "id": "grammar-t6-q19",
    "pdfNumber": 144,
    "testNumber": 6,
    "questionNumber": 19,
    "category": "Polite requests",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "__________ you mind closing the door?",
    "options": [
      "Would",
      "Will",
      "Can"
    ],
    "correctIndex": 0,
    "englishExplanation": "Would you mind closing the door? Polite requests: would you mind + -ing. Not: Will / Can.",
    "urduExplanation": "اصول: Polite requests کے قواعد کے مطابق درست جواب \"Would\" ہے۔",
    "baseSentenceKey": "youmindclosingthedoor"
  },
  {
    "id": "grammar-t6-q20",
    "pdfNumber": 145,
    "testNumber": 6,
    "questionNumber": 20,
    "category": "Present perfect continuous",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I __________ a good book this week, so I haven't watched TV.",
    "options": [
      "am reading",
      "had read",
      "have been reading"
    ],
    "correctIndex": 2,
    "englishExplanation": "I have been reading a good book this week, so I haven't watched TV. Present perfect continuous: activity over a recent period. Not: am reading / had read.",
    "urduExplanation": "ماضی سے حال تک جاری یا حال پر اثر انداز ہونے والے کام کے لیے Present perfect آتا ہے۔",
    "baseSentenceKey": "iagoodbookthisweeksoihaventwatchedtv"
  },
  {
    "id": "grammar-t6-q21",
    "pdfNumber": 146,
    "testNumber": 6,
    "questionNumber": 21,
    "category": "So / neither",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I'd rather not go. - Neither __________ I.",
    "options": [
      "would",
      "will",
      "did"
    ],
    "correctIndex": 0,
    "englishExplanation": "I'd rather not go. - Neither would I. So / neither: auxiliary echoes would rather. Not: will / did.",
    "urduExplanation": "اصول: So / neither کے قواعد کے مطابق درست جواب \"would\" ہے۔",
    "baseSentenceKey": "idrathernotgoneitheri"
  },
  {
    "id": "grammar-t6-q22",
    "pdfNumber": 147,
    "testNumber": 6,
    "questionNumber": 22,
    "category": "Comparison",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "She is not as young __________ she looks.",
    "options": [
      "than",
      "like",
      "as"
    ],
    "correctIndex": 2,
    "englishExplanation": "She is not as young as she looks. Comparison: not as ... as. Not: than / like.",
    "urduExplanation": "اصول: Comparison کے قواعد کے مطابق درست جواب \"as\" ہے۔",
    "baseSentenceKey": "sheisnotasyoungshelooks"
  },
  {
    "id": "grammar-t6-q23",
    "pdfNumber": 148,
    "testNumber": 6,
    "questionNumber": 23,
    "category": "Past perfect continuous",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "The company __________ money for years before it went bankrupt.",
    "options": [
      "had been losing",
      "has been losing",
      "was losing"
    ],
    "correctIndex": 0,
    "englishExplanation": "The company had been losing money for years before it went bankrupt. Past perfect continuous: long action before a past event. Not: has been losing / was losing.",
    "urduExplanation": "اصول: Past perfect continuous کے قواعد کے مطابق درست جواب \"had been losing\" ہے۔",
    "baseSentenceKey": "thecompanymoneyforyearsbeforeitwentbankrupt"
  },
  {
    "id": "grammar-t6-q24",
    "pdfNumber": 149,
    "testNumber": 6,
    "questionNumber": 24,
    "category": "Participle clauses",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "__________ the exam, he left the room.",
    "options": [
      "Having finished",
      "To finishing",
      "Finish"
    ],
    "correctIndex": 0,
    "englishExplanation": "Having finished the exam, he left the room. Participle clauses: perfect participle for an earlier action. Not: Finish / To finishing.",
    "urduExplanation": "اصول: Participle clauses کے قواعد کے مطابق درست جواب \"Having finished\" ہے۔",
    "baseSentenceKey": "theexamhelefttheroom"
  },
  {
    "id": "grammar-t6-q25",
    "pdfNumber": 150,
    "testNumber": 6,
    "questionNumber": 25,
    "category": "Linkers",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "In case __________ lost, take a map.",
    "options": [
      "you get",
      "will you get",
      "you will get"
    ],
    "correctIndex": 0,
    "englishExplanation": "In case you get lost, take a map. Linkers: in case + present simple. Not: will you get / you will get.",
    "urduExplanation": "اصول: Linkers کے قواعد کے مطابق درست جواب \"you get\" ہے۔",
    "baseSentenceKey": "incaselosttakeamap"
  },
  {
    "id": "grammar-t7-q1",
    "pdfNumber": 151,
    "testNumber": 7,
    "questionNumber": 1,
    "category": "Verb be",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "He __________ twenty years old.",
    "options": [
      "has",
      "does",
      "is"
    ],
    "correctIndex": 2,
    "englishExplanation": "He is twenty years old. Verb be: age uses be. Not: has / does.",
    "urduExplanation": "اصول: Verb be کے قواعد کے مطابق درست جواب \"is\" ہے۔",
    "baseSentenceKey": "hetwentyyearsold"
  },
  {
    "id": "grammar-t7-q2",
    "pdfNumber": 152,
    "testNumber": 7,
    "questionNumber": 2,
    "category": "Have",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "My parents __________ a big house.",
    "options": [
      "have",
      "is",
      "has"
    ],
    "correctIndex": 0,
    "englishExplanation": "My parents have a big house. Have: plural subject. Not: has / is.",
    "urduExplanation": "جمع فاعل کے ساتھ جمع فعل کا استعمال ہوتا ہے۔",
    "baseSentenceKey": "myparentsabighouse"
  },
  {
    "id": "grammar-t7-q3",
    "pdfNumber": 153,
    "testNumber": 7,
    "questionNumber": 3,
    "category": "Question forms",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Where __________ she live?",
    "options": [
      "does",
      "is",
      "do"
    ],
    "correctIndex": 0,
    "englishExplanation": "Where does she live? Question forms: does with 3rd person. Not: do / is.",
    "urduExplanation": "اصول: Question forms کے قواعد کے مطابق درست جواب \"does\" ہے۔",
    "baseSentenceKey": "whereshelive"
  },
  {
    "id": "grammar-t7-q4",
    "pdfNumber": 154,
    "testNumber": 7,
    "questionNumber": 4,
    "category": "Articles",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "There is __________ egg in the fridge.",
    "options": [
      "a",
      "any",
      "an"
    ],
    "correctIndex": 2,
    "englishExplanation": "There is an egg in the fridge. Articles: an before a vowel sound. Not: a / any.",
    "urduExplanation": "اصول: Articles کے قواعد کے مطابق درست جواب \"an\" ہے۔",
    "baseSentenceKey": "thereisegginthefridge"
  },
  {
    "id": "grammar-t7-q5",
    "pdfNumber": 155,
    "testNumber": 7,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "We __________ in Dubai two years ago.",
    "options": [
      "have lived",
      "live",
      "lived"
    ],
    "correctIndex": 2,
    "englishExplanation": "We lived in Dubai two years ago. Past simple: finished time marker ago. Not: live / have lived.",
    "urduExplanation": "ماضی کے مکمل ہونے والے عمل کے لیے Past simple فعل آتا ہے۔",
    "baseSentenceKey": "weindubaitwoyearsago"
  },
  {
    "id": "grammar-t7-q6",
    "pdfNumber": 156,
    "testNumber": 7,
    "questionNumber": 6,
    "category": "Superlatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Ali is the __________ boy in the family.",
    "options": [
      "young",
      "youngest",
      "younger"
    ],
    "correctIndex": 1,
    "englishExplanation": "Ali is the youngest boy in the family. Superlatives: the + superlative. Not: younger / young.",
    "urduExplanation": "سپرلیٹو ڈگری کے ساتھ \"the\" کا استعمال ضروری ہے۔",
    "baseSentenceKey": "aliistheboyinthefamily"
  },
  {
    "id": "grammar-t7-q7",
    "pdfNumber": 157,
    "testNumber": 7,
    "questionNumber": 7,
    "category": "Future forms",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Look at the sky! It __________ to rain.",
    "options": [
      "going",
      "goes",
      "is going"
    ],
    "correctIndex": 2,
    "englishExplanation": "Look at the sky! It is going to rain. Future forms: going to for evidence-based prediction. Not: going / goes.",
    "urduExplanation": "اصول: Future forms کے قواعد کے مطابق درست جواب \"is going\" ہے۔",
    "baseSentenceKey": "lookattheskyittorain"
  },
  {
    "id": "grammar-t7-q8",
    "pdfNumber": 158,
    "testNumber": 7,
    "questionNumber": 8,
    "category": "Modals",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "You __________ wear a helmet; it's the rule.",
    "options": [
      "must to",
      "have to",
      "has to"
    ],
    "correctIndex": 1,
    "englishExplanation": "You have to wear a helmet; it's the rule. Modals: have to with you. Not: must to / has to.",
    "urduExplanation": "موڈل فعل \"have to\" سیاق و سباق کے مفہوم کو درست ادا کرتا ہے۔",
    "baseSentenceKey": "youwearahelmetitstherule"
  },
  {
    "id": "grammar-t7-q9",
    "pdfNumber": 159,
    "testNumber": 7,
    "questionNumber": 9,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She doesn't have __________ time to talk.",
    "options": [
      "much",
      "many",
      "few"
    ],
    "correctIndex": 0,
    "englishExplanation": "She doesn't have much time to talk. Quantifiers: much with uncountable nouns. Not: many / few.",
    "urduExplanation": "اصول: Quantifiers کے قواعد کے مطابق درست جواب \"much\" ہے۔",
    "baseSentenceKey": "shedoesnthavetimetotalk"
  },
  {
    "id": "grammar-t7-q10",
    "pdfNumber": 160,
    "testNumber": 7,
    "questionNumber": 10,
    "category": "Prepositions",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I'm waiting __________ my friend.",
    "options": [
      "at",
      "for",
      "to"
    ],
    "correctIndex": 1,
    "englishExplanation": "I'm waiting for my friend. Prepositions: wait for. Not: to / at.",
    "urduExplanation": "اس لفظ کے ساتھ مخصوص پریپوزیشن \"for\" استعمال ہوتی ہے۔",
    "baseSentenceKey": "imwaitingmyfriend"
  },
  {
    "id": "grammar-t7-q11",
    "pdfNumber": 161,
    "testNumber": 7,
    "questionNumber": 11,
    "category": "Present perfect",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I __________ lunch yet.",
    "options": [
      "haven't had",
      "didn't have",
      "don't have"
    ],
    "correctIndex": 0,
    "englishExplanation": "I haven't had lunch yet. Present perfect: negative with yet. Not: didn't have / don't have.",
    "urduExplanation": "ماضی سے حال تک جاری یا حال پر اثر انداز ہونے والے کام کے لیے Present perfect آتا ہے۔",
    "baseSentenceKey": "ilunchyet"
  },
  {
    "id": "grammar-t7-q12",
    "pdfNumber": 162,
    "testNumber": 7,
    "questionNumber": 12,
    "category": "Present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "This is the best pizza I __________ eaten.",
    "options": [
      "ever have",
      "had ever",
      "have ever"
    ],
    "correctIndex": 2,
    "englishExplanation": "This is the best pizza I have ever eaten. Present perfect: have + ever + participle. Not: ever have / had ever.",
    "urduExplanation": "ماضی سے حال تک جاری یا حال پر اثر انداز ہونے والے کام کے لیے Present perfect آتا ہے۔",
    "baseSentenceKey": "thisisthebestpizzaieaten"
  },
  {
    "id": "grammar-t7-q13",
    "pdfNumber": 163,
    "testNumber": 7,
    "questionNumber": 13,
    "category": "Second conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "What would you do if you __________ the match?",
    "options": [
      "lost",
      "will lose",
      "lose"
    ],
    "correctIndex": 0,
    "englishExplanation": "What would you do if you lost the match? Second conditional: if + past simple. Not: lose / will lose.",
    "urduExplanation": "ماضی کے مکمل ہونے والے عمل کے لیے Past simple فعل آتا ہے۔",
    "baseSentenceKey": "whatwouldyoudoifyouthematch"
  },
  {
    "id": "grammar-t7-q14",
    "pdfNumber": 164,
    "testNumber": 7,
    "questionNumber": 14,
    "category": "Passive",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "English __________ in many countries.",
    "options": [
      "teaching",
      "teaches",
      "is taught"
    ],
    "correctIndex": 2,
    "englishExplanation": "English is taught in many countries. Passive: present simple passive. Not: teaches / teaching.",
    "urduExplanation": "مجہول (Passive) جملے میں بی کی مناسب شکل کے بعد تیسری فارم (past participle) آتی ہے۔",
    "baseSentenceKey": "englishinmanycountries"
  },
  {
    "id": "grammar-t7-q15",
    "pdfNumber": 165,
    "testNumber": 7,
    "questionNumber": 15,
    "category": "Verb patterns",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He promised __________ me.",
    "options": [
      "call",
      "calling",
      "to call"
    ],
    "correctIndex": 2,
    "englishExplanation": "He promised to call me. Verb patterns: promise + to-infinitive. Not: calling / call.",
    "urduExplanation": "اصول: Verb patterns کے قواعد کے مطابق درست جواب \"to call\" ہے۔",
    "baseSentenceKey": "hepromisedme"
  },
  {
    "id": "grammar-t7-q16",
    "pdfNumber": 166,
    "testNumber": 7,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The reason __________ he left is unknown.",
    "options": [
      "why",
      "who",
      "what"
    ],
    "correctIndex": 0,
    "englishExplanation": "The reason why he left is unknown. Relative clauses: reason + why. Not: what / who.",
    "urduExplanation": "صلہ والے جملے میں انسانوں کے لیے who/whom اور اشیاء کے لیے which/that آتا ہے۔",
    "baseSentenceKey": "thereasonheleftisunknown"
  },
  {
    "id": "grammar-t7-q17",
    "pdfNumber": 167,
    "testNumber": 7,
    "questionNumber": 17,
    "category": "Prepositions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He is jealous __________ his brother.",
    "options": [
      "of",
      "with",
      "from"
    ],
    "correctIndex": 0,
    "englishExplanation": "He is jealous of his brother. Prepositions: jealous of. Not: from / with.",
    "urduExplanation": "اس لفظ کے ساتھ مخصوص پریپوزیشن \"of\" استعمال ہوتی ہے۔",
    "baseSentenceKey": "heisjealoushisbrother"
  },
  {
    "id": "grammar-t7-q18",
    "pdfNumber": 168,
    "testNumber": 7,
    "questionNumber": 18,
    "category": "Question tags",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "It's a lovely day, __________?",
    "options": [
      "isn't it",
      "is it",
      "doesn't it"
    ],
    "correctIndex": 0,
    "englishExplanation": "It's a lovely day, isn't it? Question tags: a positive statement takes a negative tag. Not: is it / doesn't it.",
    "urduExplanation": "اصول: Question tags کے قواعد کے مطابق درست جواب \"isn't it\" ہے۔",
    "baseSentenceKey": "itsalovelyday"
  },
  {
    "id": "grammar-t7-q19",
    "pdfNumber": 169,
    "testNumber": 7,
    "questionNumber": 19,
    "category": "Polite offers",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "__________ you like some tea?",
    "options": [
      "Must",
      "Would",
      "Shall"
    ],
    "correctIndex": 1,
    "englishExplanation": "Would you like some tea? Polite offers: would you like for offers. Not: Shall / Must.",
    "urduExplanation": "اصول: Polite offers کے قواعد کے مطابق درست جواب \"Would\" ہے۔",
    "baseSentenceKey": "youlikesometea"
  },
  {
    "id": "grammar-t7-q20",
    "pdfNumber": 170,
    "testNumber": 7,
    "questionNumber": 20,
    "category": "Future perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "They __________ married for twenty years next month.",
    "options": [
      "have been",
      "will have been",
      "will be"
    ],
    "correctIndex": 1,
    "englishExplanation": "They will have been married for twenty years next month. Future perfect: duration up to a future point. Not: will be / have been.",
    "urduExplanation": "اصول: Future perfect کے قواعد کے مطابق درست جواب \"will have been\" ہے۔",
    "baseSentenceKey": "theymarriedfortwentyyearsnextmonth"
  },
  {
    "id": "grammar-t7-q21",
    "pdfNumber": 171,
    "testNumber": 7,
    "questionNumber": 21,
    "category": "Verb patterns",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I was about __________ when the phone rang.",
    "options": [
      "to leave",
      "leaving",
      "leave"
    ],
    "correctIndex": 0,
    "englishExplanation": "I was about to leave when the phone rang. Verb patterns: be about to + base verb. Not: leaving / leave.",
    "urduExplanation": "اصول: Verb patterns کے قواعد کے مطابق درست جواب \"to leave\" ہے۔",
    "baseSentenceKey": "iwasaboutwhenthephonerang"
  },
  {
    "id": "grammar-t7-q22",
    "pdfNumber": 172,
    "testNumber": 7,
    "questionNumber": 22,
    "category": "Correlatives",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "He's not only talented __________ also very hard-working.",
    "options": [
      "and",
      "but",
      "than"
    ],
    "correctIndex": 1,
    "englishExplanation": "He's not only talented but also very hard-working. Correlatives: not only ... but also. Not: and / than.",
    "urduExplanation": "صلہ والے جملے میں انسانوں کے لیے who/whom اور اشیاء کے لیے which/that آتا ہے۔",
    "baseSentenceKey": "hesnotonlytalentedalsoveryhardworking"
  },
  {
    "id": "grammar-t7-q23",
    "pdfNumber": 173,
    "testNumber": 7,
    "questionNumber": 23,
    "category": "Verb patterns",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "We object __________ treated like children.",
    "options": [
      "to being",
      "to be",
      "being"
    ],
    "correctIndex": 0,
    "englishExplanation": "We object to being treated like children. Verb patterns: object to + -ing. Not: to be / being.",
    "urduExplanation": "اصول: Verb patterns کے قواعد کے مطابق درست جواب \"to being\" ہے۔",
    "baseSentenceKey": "weobjecttreatedlikechildren"
  },
  {
    "id": "grammar-t7-q24",
    "pdfNumber": 174,
    "testNumber": 7,
    "questionNumber": 24,
    "category": "Verb patterns",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "It's worth __________ the museum.",
    "options": [
      "to visit",
      "visit",
      "visiting"
    ],
    "correctIndex": 2,
    "englishExplanation": "It's worth visiting the museum. Verb patterns: worth + -ing. Not: to visit / visit.",
    "urduExplanation": "اصول: Verb patterns کے قواعد کے مطابق درست جواب \"visiting\" ہے۔",
    "baseSentenceKey": "itsworththemuseum"
  },
  {
    "id": "grammar-t7-q25",
    "pdfNumber": 175,
    "testNumber": 7,
    "questionNumber": 25,
    "category": "Inversion",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Not only did he lose his job, __________ his house.",
    "options": [
      "but he also lost",
      "he lost also but",
      "and also lost he"
    ],
    "correctIndex": 0,
    "englishExplanation": "Not only did he lose his job, but he also lost his house. Inversion: not only ... but also. Not: and also lost he / he lost also but.",
    "urduExplanation": "منفی یا تاکیدی الفاظ سے شروع ہونے والے جملوں میں فعل فاعل سے پہلے آ جاتا ہے۔",
    "baseSentenceKey": "notonlydidhelosehisjobhishouse"
  },
  {
    "id": "grammar-t8-q1",
    "pdfNumber": 176,
    "testNumber": 8,
    "questionNumber": 1,
    "category": "Present simple",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "I __________ a taxi to work.",
    "options": [
      "takes",
      "take",
      "taking"
    ],
    "correctIndex": 1,
    "englishExplanation": "I take a taxi to work. Present simple: base verb with I. Not: takes / taking.",
    "urduExplanation": "اصول: Present simple کے قواعد کے مطابق درست جواب \"take\" ہے۔",
    "baseSentenceKey": "iataxitowork"
  },
  {
    "id": "grammar-t8-q2",
    "pdfNumber": 177,
    "testNumber": 8,
    "questionNumber": 2,
    "category": "Modals",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "__________ you speak English?",
    "options": [
      "Does",
      "Is",
      "Can"
    ],
    "correctIndex": 2,
    "englishExplanation": "Can you speak English? Modals: can in questions. Not: Does / Is.",
    "urduExplanation": "موڈل فعل \"Can\" سیاق و سباق کے مفہوم کو درست ادا کرتا ہے۔",
    "baseSentenceKey": "youspeakenglish"
  },
  {
    "id": "grammar-t8-q3",
    "pdfNumber": 178,
    "testNumber": 8,
    "questionNumber": 3,
    "category": "Possessives",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Those are __________ books.",
    "options": [
      "he",
      "his",
      "him"
    ],
    "correctIndex": 1,
    "englishExplanation": "Those are his books. Possessives: possessive adjective. Not: he / him.",
    "urduExplanation": "اصول: Possessives کے قواعد کے مطابق درست جواب \"his\" ہے۔",
    "baseSentenceKey": "thosearebooks"
  },
  {
    "id": "grammar-t8-q4",
    "pdfNumber": 179,
    "testNumber": 8,
    "questionNumber": 4,
    "category": "Articles",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "We have __________ English class on Monday.",
    "options": [
      "a",
      "an",
      "any"
    ],
    "correctIndex": 1,
    "englishExplanation": "We have an English class on Monday. Articles: an before a vowel sound. Not: a / any.",
    "urduExplanation": "اصول: Articles کے قواعد کے مطابق درست جواب \"an\" ہے۔",
    "baseSentenceKey": "wehaveenglishclassonmonday"
  },
  {
    "id": "grammar-t8-q5",
    "pdfNumber": 180,
    "testNumber": 8,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "He __________ his car yesterday.",
    "options": [
      "washing",
      "washes",
      "washed"
    ],
    "correctIndex": 2,
    "englishExplanation": "He washed his car yesterday. Past simple: regular past with -ed. Not: washes / washing.",
    "urduExplanation": "ماضی کے مکمل ہونے والے عمل کے لیے Past simple فعل آتا ہے۔",
    "baseSentenceKey": "hehiscaryesterday"
  },
  {
    "id": "grammar-t8-q6",
    "pdfNumber": 181,
    "testNumber": 8,
    "questionNumber": 6,
    "category": "Superlatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "This is __________ book I've ever read.",
    "options": [
      "longest",
      "the longest",
      "longer"
    ],
    "correctIndex": 1,
    "englishExplanation": "This is the longest book I've ever read. Superlatives: the + superlative. Not: longer / longest.",
    "urduExplanation": "سپرلیٹو ڈگری کے ساتھ \"the\" کا استعمال ضروری ہے۔",
    "baseSentenceKey": "thisisbookiveeverread"
  },
  {
    "id": "grammar-t8-q7",
    "pdfNumber": 182,
    "testNumber": 8,
    "questionNumber": 7,
    "category": "Present continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I __________ a letter at the moment.",
    "options": [
      "wrote",
      "write",
      "am writing"
    ],
    "correctIndex": 2,
    "englishExplanation": "I am writing a letter at the moment. Present continuous: action happening now. Not: write / wrote.",
    "urduExplanation": "اس وقت جاری عمل کے لیے Present continuous استعمال ہوتا ہے۔",
    "baseSentenceKey": "ialetteratthemoment"
  },
  {
    "id": "grammar-t8-q8",
    "pdfNumber": 183,
    "testNumber": 8,
    "questionNumber": 8,
    "category": "Modals",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Ali __________ go to the party; he's too busy.",
    "options": [
      "isn't",
      "doesn't can",
      "can't"
    ],
    "correctIndex": 2,
    "englishExplanation": "Ali can't go to the party; he's too busy. Modals: can't for impossibility. Not: doesn't can / isn't.",
    "urduExplanation": "موڈل فعل \"can't\" سیاق و سباق کے مفہوم کو درست ادا کرتا ہے۔",
    "baseSentenceKey": "aligotothepartyhestoobusy"
  },
  {
    "id": "grammar-t8-q9",
    "pdfNumber": 184,
    "testNumber": 8,
    "questionNumber": 9,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "There is __________ sugar in my tea.",
    "options": [
      "a few",
      "too many",
      "too much"
    ],
    "correctIndex": 2,
    "englishExplanation": "There is too much sugar in my tea. Quantifiers: too much with uncountable nouns. Not: too many / a few.",
    "urduExplanation": "اصول: Quantifiers کے قواعد کے مطابق درست جواب \"too much\" ہے۔",
    "baseSentenceKey": "thereissugarinmytea"
  },
  {
    "id": "grammar-t8-q10",
    "pdfNumber": 185,
    "testNumber": 8,
    "questionNumber": 10,
    "category": "Linkers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I'll wait __________ you come.",
    "options": [
      "since",
      "until",
      "during"
    ],
    "correctIndex": 1,
    "englishExplanation": "I'll wait until you come. Linkers: until for the end point. Not: during / since.",
    "urduExplanation": "اصول: Linkers کے قواعد کے مطابق درست جواب \"until\" ہے۔",
    "baseSentenceKey": "illwaityoucome"
  },
  {
    "id": "grammar-t8-q11",
    "pdfNumber": 186,
    "testNumber": 8,
    "questionNumber": 11,
    "category": "Adjective order",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She's wearing a __________ dress.",
    "options": [
      "beautifully red",
      "red beautiful",
      "beautiful red"
    ],
    "correctIndex": 2,
    "englishExplanation": "She's wearing a beautiful red dress. Adjective order: opinion before colour. Not: red beautiful / beautifully red.",
    "urduExplanation": "اصول: Adjective order کے قواعد کے مطابق درست جواب \"beautiful red\" ہے۔",
    "baseSentenceKey": "sheswearingadress"
  },
  {
    "id": "grammar-t8-q12",
    "pdfNumber": 187,
    "testNumber": 8,
    "questionNumber": 12,
    "category": "Present perfect continuous",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "They __________ tennis since morning.",
    "options": [
      "have been playing",
      "are playing",
      "play"
    ],
    "correctIndex": 0,
    "englishExplanation": "They have been playing tennis since morning. Present perfect continuous: since + activity. Not: are playing / play.",
    "urduExplanation": "ماضی سے حال تک جاری یا حال پر اثر انداز ہونے والے کام کے لیے Present perfect آتا ہے۔",
    "baseSentenceKey": "theytennissincemorning"
  },
  {
    "id": "grammar-t8-q13",
    "pdfNumber": 188,
    "testNumber": 8,
    "questionNumber": 13,
    "category": "First conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She will be angry if you __________ late.",
    "options": [
      "will be",
      "are",
      "were"
    ],
    "correctIndex": 1,
    "englishExplanation": "She will be angry if you are late. First conditional: if + present simple. Not: will be / were.",
    "urduExplanation": "شرطیہ جملے کے قواعد کے مطابق افعال کی مناسب ترتیب استعمال ہوتی ہے۔",
    "baseSentenceKey": "shewillbeangryifyoulate"
  },
  {
    "id": "grammar-t8-q14",
    "pdfNumber": 189,
    "testNumber": 8,
    "questionNumber": 14,
    "category": "Passive",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The windows __________ yesterday.",
    "options": [
      "cleaned",
      "are cleaned",
      "were cleaned"
    ],
    "correctIndex": 2,
    "englishExplanation": "The windows were cleaned yesterday. Passive: past simple passive. Not: cleaned / are cleaned.",
    "urduExplanation": "ماضی کے مکمل ہونے والے عمل کے لیے Past simple فعل آتا ہے۔",
    "baseSentenceKey": "thewindowsyesterday"
  },
  {
    "id": "grammar-t8-q15",
    "pdfNumber": 190,
    "testNumber": 8,
    "questionNumber": 15,
    "category": "Reported speech",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She asked me __________ the door.",
    "options": [
      "opening",
      "open",
      "to open"
    ],
    "correctIndex": 2,
    "englishExplanation": "She asked me to open the door. Reported speech: ask + object + to-infinitive. Not: opening / open.",
    "urduExplanation": "اصول: Reported speech کے قواعد کے مطابق درست جواب \"to open\" ہے۔",
    "baseSentenceKey": "sheaskedmethedoor"
  },
  {
    "id": "grammar-t8-q16",
    "pdfNumber": 191,
    "testNumber": 8,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The book __________ I told you about is here.",
    "options": [
      "who",
      "what",
      "that"
    ],
    "correctIndex": 2,
    "englishExplanation": "The book that I told you about is here. Relative clauses: that for things. Not: what / who.",
    "urduExplanation": "صلہ والے جملے میں انسانوں کے لیے who/whom اور اشیاء کے لیے which/that آتا ہے۔",
    "baseSentenceKey": "thebookitoldyouaboutishere"
  },
  {
    "id": "grammar-t8-q17",
    "pdfNumber": 192,
    "testNumber": 8,
    "questionNumber": 17,
    "category": "Prepositions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "Pakistan is famous __________ its mangoes.",
    "options": [
      "of",
      "at",
      "for"
    ],
    "correctIndex": 2,
    "englishExplanation": "Pakistan is famous for its mangoes. Prepositions: famous for. Not: of / at.",
    "urduExplanation": "اس لفظ کے ساتھ مخصوص پریپوزیشن \"for\" استعمال ہوتی ہے۔",
    "baseSentenceKey": "pakistanisfamousitsmangoes"
  },
  {
    "id": "grammar-t8-q18",
    "pdfNumber": 193,
    "testNumber": 8,
    "questionNumber": 18,
    "category": "Used to",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "When I was young, I __________ play in the river every day.",
    "options": [
      "use to",
      "was used to",
      "used to"
    ],
    "correctIndex": 2,
    "englishExplanation": "When I was young, I used to play in the river every day. Used to: used to + base verb for past habits. Not: use to / was used to.",
    "urduExplanation": "اصول: Used to کے قواعد کے مطابق درست جواب \"used to\" ہے۔",
    "baseSentenceKey": "wheniwasyoungiplayintherivereveryday"
  },
  {
    "id": "grammar-t8-q19",
    "pdfNumber": 194,
    "testNumber": 8,
    "questionNumber": 19,
    "category": "Modals",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "You __________ to see the doctor.",
    "options": [
      "ought",
      "should",
      "must"
    ],
    "correctIndex": 0,
    "englishExplanation": "You ought to see the doctor. Modals: ought to. Not: must / should.",
    "urduExplanation": "موڈل فعل \"ought\" سیاق و سباق کے مفہوم کو درست ادا کرتا ہے۔",
    "baseSentenceKey": "youtoseethedoctor"
  },
  {
    "id": "grammar-t8-q20",
    "pdfNumber": 195,
    "testNumber": 8,
    "questionNumber": 20,
    "category": "Past perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I was late because the bus __________.",
    "options": [
      "was break down",
      "has broken down",
      "had broken down"
    ],
    "correctIndex": 2,
    "englishExplanation": "I was late because the bus had broken down. Past perfect: earlier cause. Not: has broken down / was break down.",
    "urduExplanation": "اصول: Past perfect کے قواعد کے مطابق درست جواب \"had broken down\" ہے۔",
    "baseSentenceKey": "iwaslatebecausethebus"
  },
  {
    "id": "grammar-t8-q21",
    "pdfNumber": 196,
    "testNumber": 8,
    "questionNumber": 21,
    "category": "Clauses",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Wherever you __________, I'll find you.",
    "options": [
      "went",
      "will go",
      "go"
    ],
    "correctIndex": 2,
    "englishExplanation": "Wherever you go, I'll find you. Clauses: wherever + present simple. Not: will go / went.",
    "urduExplanation": "اصول: Clauses کے قواعد کے مطابق درست جواب \"go\" ہے۔",
    "baseSentenceKey": "whereveryouillfindyou"
  },
  {
    "id": "grammar-t8-q22",
    "pdfNumber": 197,
    "testNumber": 8,
    "questionNumber": 22,
    "category": "Passive",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "She was made __________ the room.",
    "options": [
      "to leave",
      "leaving",
      "leave"
    ],
    "correctIndex": 0,
    "englishExplanation": "She was made to leave the room. Passive: passive of make + to-infinitive. Not: leave / leaving.",
    "urduExplanation": "مجہول (Passive) جملے میں بی کی مناسب شکل کے بعد تیسری فارم (past participle) آتی ہے۔",
    "baseSentenceKey": "shewasmadetheroom"
  },
  {
    "id": "grammar-t8-q23",
    "pdfNumber": 198,
    "testNumber": 8,
    "questionNumber": 23,
    "category": "Wishes",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I wish I __________ so much last night.",
    "options": [
      "hadn't eaten",
      "haven't eaten",
      "didn't eat"
    ],
    "correctIndex": 0,
    "englishExplanation": "I wish I hadn't eaten so much last night. Wishes: wish + past perfect. Not: didn't eat / haven't eaten.",
    "urduExplanation": "اصول: Wishes کے قواعد کے مطابق درست جواب \"hadn't eaten\" ہے۔",
    "baseSentenceKey": "iwishisomuchlastnight"
  },
  {
    "id": "grammar-t8-q24",
    "pdfNumber": 199,
    "testNumber": 8,
    "questionNumber": 24,
    "category": "Result clauses",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "It was such __________ good film that I saw it twice.",
    "options": [
      "the",
      "a",
      "an"
    ],
    "correctIndex": 1,
    "englishExplanation": "It was such a good film that I saw it twice. Result clauses: such a + noun. Not: an / the.",
    "urduExplanation": "اصول: Result clauses کے قواعد کے مطابق درست جواب \"a\" ہے۔",
    "baseSentenceKey": "itwassuchgoodfilmthatisawittwice"
  },
  {
    "id": "grammar-t8-q25",
    "pdfNumber": 200,
    "testNumber": 8,
    "questionNumber": 25,
    "category": "Fixed expressions",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "__________ I know, he's still abroad.",
    "options": [
      "As well as",
      "As much as",
      "As far as"
    ],
    "correctIndex": 2,
    "englishExplanation": "As far as I know, he's still abroad. Fixed expressions: as far as I know. Not: As much as / As well as.",
    "urduExplanation": "اصول: Fixed expressions کے قواعد کے مطابق درست جواب \"As far as\" ہے۔",
    "baseSentenceKey": "iknowhesstillabroad"
  },
  {
    "id": "grammar-t9-q1",
    "pdfNumber": 201,
    "testNumber": 9,
    "questionNumber": 1,
    "category": "Verb be",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "The children __________ asleep.",
    "options": [
      "is",
      "are",
      "am"
    ],
    "correctIndex": 1,
    "englishExplanation": "The children are asleep. Verb be: plural subject. Not: is / am.",
    "urduExplanation": "جمع فاعل کے ساتھ جمع فعل کا استعمال ہوتا ہے۔",
    "baseSentenceKey": "thechildrenasleep"
  },
  {
    "id": "grammar-t9-q2",
    "pdfNumber": 202,
    "testNumber": 9,
    "questionNumber": 2,
    "category": "Present simple negative",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "He __________ not like coffee.",
    "options": [
      "does",
      "do",
      "is"
    ],
    "correctIndex": 0,
    "englishExplanation": "He does not like coffee. Present simple negative: does with 3rd person. Not: do / is.",
    "urduExplanation": "اصول: Present simple negative کے قواعد کے مطابق درست جواب \"does\" ہے۔",
    "baseSentenceKey": "henotlikecoffee"
  },
  {
    "id": "grammar-t9-q3",
    "pdfNumber": 203,
    "testNumber": 9,
    "questionNumber": 3,
    "category": "Possessives",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "This is __________ house.",
    "options": [
      "our",
      "we",
      "us"
    ],
    "correctIndex": 0,
    "englishExplanation": "This is our house. Possessives: possessive adjective. Not: we / us.",
    "urduExplanation": "اصول: Possessives کے قواعد کے مطابق درست جواب \"our\" ہے۔",
    "baseSentenceKey": "thisishouse"
  },
  {
    "id": "grammar-t9-q4",
    "pdfNumber": 204,
    "testNumber": 9,
    "questionNumber": 4,
    "category": "Prepositions",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "I put the keys __________ my bag.",
    "options": [
      "in",
      "at",
      "to"
    ],
    "correctIndex": 0,
    "englishExplanation": "I put the keys in my bag. Prepositions: in for inside. Not: at / to.",
    "urduExplanation": "اس لفظ کے ساتھ مخصوص پریپوزیشن \"in\" استعمال ہوتی ہے۔",
    "baseSentenceKey": "iputthekeysmybag"
  },
  {
    "id": "grammar-t9-q5",
    "pdfNumber": 205,
    "testNumber": 9,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I __________ my wallet on the bus.",
    "options": [
      "leave",
      "leaving",
      "left"
    ],
    "correctIndex": 2,
    "englishExplanation": "I left my wallet on the bus. Past simple: irregular past of leave. Not: leave / leaving.",
    "urduExplanation": "ماضی کے مکمل ہونے والے عمل کے لیے Past simple فعل آتا ہے۔",
    "baseSentenceKey": "imywalletonthebus"
  },
  {
    "id": "grammar-t9-q6",
    "pdfNumber": 206,
    "testNumber": 9,
    "questionNumber": 6,
    "category": "Superlatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Who is the __________ person in your family?",
    "options": [
      "older",
      "old",
      "oldest"
    ],
    "correctIndex": 2,
    "englishExplanation": "Who is the oldest person in your family? Superlatives: the + superlative. Not: older / old.",
    "urduExplanation": "سپرلیٹو ڈگری کے ساتھ \"the\" کا استعمال ضروری ہے۔",
    "baseSentenceKey": "whoisthepersoninyourfamily"
  },
  {
    "id": "grammar-t9-q7",
    "pdfNumber": 207,
    "testNumber": 9,
    "questionNumber": 7,
    "category": "Future forms",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I think I __________ stay at home.",
    "options": [
      "am",
      "will",
      "do"
    ],
    "correctIndex": 1,
    "englishExplanation": "I think I will stay at home. Future forms: will for a decision. Not: am / do.",
    "urduExplanation": "اصول: Future forms کے قواعد کے مطابق درست جواب \"will\" ہے۔",
    "baseSentenceKey": "ithinkistayathome"
  },
  {
    "id": "grammar-t9-q8",
    "pdfNumber": 208,
    "testNumber": 9,
    "questionNumber": 8,
    "category": "Modals",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "You __________ drive fast in the city.",
    "options": [
      "aren't",
      "shouldn't",
      "needn't"
    ],
    "correctIndex": 1,
    "englishExplanation": "You shouldn't drive fast in the city. Modals: shouldn't for advice. Not: needn't / aren't.",
    "urduExplanation": "موڈل فعل \"shouldn't\" سیاق و سباق کے مفہوم کو درست ادا کرتا ہے۔",
    "baseSentenceKey": "youdrivefastinthecity"
  },
  {
    "id": "grammar-t9-q9",
    "pdfNumber": 209,
    "testNumber": 9,
    "questionNumber": 9,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Is there __________ bread left?",
    "options": [
      "some",
      "many",
      "any"
    ],
    "correctIndex": 2,
    "englishExplanation": "Is there any bread left? Quantifiers: any in questions. Not: some / many.",
    "urduExplanation": "اصول: Quantifiers کے قواعد کے مطابق درست جواب \"any\" ہے۔",
    "baseSentenceKey": "istherebreadleft"
  },
  {
    "id": "grammar-t9-q10",
    "pdfNumber": 210,
    "testNumber": 9,
    "questionNumber": 10,
    "category": "Prepositions",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "He's waiting __________ the bus stop.",
    "options": [
      "in",
      "at",
      "to"
    ],
    "correctIndex": 1,
    "englishExplanation": "He's waiting at the bus stop. Prepositions: at a point. Not: in / to.",
    "urduExplanation": "اس لفظ کے ساتھ مخصوص پریپوزیشن \"at\" استعمال ہوتی ہے۔",
    "baseSentenceKey": "heswaitingthebusstop"
  },
  {
    "id": "grammar-t9-q11",
    "pdfNumber": 211,
    "testNumber": 9,
    "questionNumber": 11,
    "category": "Question forms",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "How __________ is your hotel from here?",
    "options": [
      "long",
      "far",
      "much"
    ],
    "correctIndex": 1,
    "englishExplanation": "How far is your hotel from here? Question forms: how far for distance. Not: long / much.",
    "urduExplanation": "اصول: Question forms کے قواعد کے مطابق درست جواب \"far\" ہے۔",
    "baseSentenceKey": "howisyourhotelfromhere"
  },
  {
    "id": "grammar-t9-q12",
    "pdfNumber": 212,
    "testNumber": 9,
    "questionNumber": 12,
    "category": "Present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "It's the third time he __________ late this week.",
    "options": [
      "was",
      "has been",
      "is"
    ],
    "correctIndex": 1,
    "englishExplanation": "It's the third time he has been late this week. Present perfect: after it's the ... time. Not: was / is.",
    "urduExplanation": "ماضی سے حال تک جاری یا حال پر اثر انداز ہونے والے کام کے لیے Present perfect آتا ہے۔",
    "baseSentenceKey": "itsthethirdtimehelatethisweek"
  },
  {
    "id": "grammar-t9-q13",
    "pdfNumber": 213,
    "testNumber": 9,
    "questionNumber": 13,
    "category": "Second conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I would travel more if I __________ more money.",
    "options": [
      "had",
      "would have",
      "have"
    ],
    "correctIndex": 0,
    "englishExplanation": "I would travel more if I had more money. Second conditional: if + past simple. Not: have / would have.",
    "urduExplanation": "ماضی کے مکمل ہونے والے عمل کے لیے Past simple فعل آتا ہے۔",
    "baseSentenceKey": "iwouldtravelmoreifimoremoney"
  },
  {
    "id": "grammar-t9-q14",
    "pdfNumber": 214,
    "testNumber": 9,
    "questionNumber": 14,
    "category": "Passive",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "Dinner __________ at eight.",
    "options": [
      "will serve",
      "serves",
      "will be served"
    ],
    "correctIndex": 2,
    "englishExplanation": "Dinner will be served at eight. Passive: future passive. Not: will serve / serves.",
    "urduExplanation": "مجہول (Passive) جملے میں بی کی مناسب شکل کے بعد تیسری فارم (past participle) آتی ہے۔",
    "baseSentenceKey": "dinnerateight"
  },
  {
    "id": "grammar-t9-q15",
    "pdfNumber": 215,
    "testNumber": 9,
    "questionNumber": 15,
    "category": "Reported speech",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I asked him where he __________.",
    "options": [
      "was going",
      "goes",
      "is going"
    ],
    "correctIndex": 0,
    "englishExplanation": "I asked him where he was going. Reported speech: backshift to past continuous. Not: is going / goes.",
    "urduExplanation": "اصول: Reported speech کے قواعد کے مطابق درست جواب \"was going\" ہے۔",
    "baseSentenceKey": "iaskedhimwherehe"
  },
  {
    "id": "grammar-t9-q16",
    "pdfNumber": 216,
    "testNumber": 9,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The house __________ has a red door is mine.",
    "options": [
      "that",
      "who",
      "whose"
    ],
    "correctIndex": 0,
    "englishExplanation": "The house that has a red door is mine. Relative clauses: that for things. Not: who / whose.",
    "urduExplanation": "صلہ والے جملے میں انسانوں کے لیے who/whom اور اشیاء کے لیے which/that آتا ہے۔",
    "baseSentenceKey": "thehousehasareddoorismine"
  },
  {
    "id": "grammar-t9-q17",
    "pdfNumber": 217,
    "testNumber": 9,
    "questionNumber": 17,
    "category": "Phrasal verbs",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I'm looking __________ my keys.",
    "options": [
      "after",
      "at",
      "for"
    ],
    "correctIndex": 2,
    "englishExplanation": "I'm looking for my keys. Phrasal verbs: look for = search. Not: at / after.",
    "urduExplanation": "اصول: Phrasal verbs کے قواعد کے مطابق درست جواب \"for\" ہے۔",
    "baseSentenceKey": "imlookingmykeys"
  },
  {
    "id": "grammar-t9-q18",
    "pdfNumber": 218,
    "testNumber": 9,
    "questionNumber": 18,
    "category": "Used to",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "My grandfather __________ smoke, but he gave up years ago.",
    "options": [
      "used to",
      "uses to",
      "is used to"
    ],
    "correctIndex": 0,
    "englishExplanation": "My grandfather used to smoke, but he gave up years ago. Used to: used to for past habits. Not: is used to / uses to.",
    "urduExplanation": "اصول: Used to کے قواعد کے مطابق درست جواب \"used to\" ہے۔",
    "baseSentenceKey": "mygrandfathersmokebuthegaveupyearsago"
  },
  {
    "id": "grammar-t9-q19",
    "pdfNumber": 219,
    "testNumber": 9,
    "questionNumber": 19,
    "category": "Modals",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "__________ I help you?",
    "options": [
      "Must",
      "Ought",
      "Shall"
    ],
    "correctIndex": 2,
    "englishExplanation": "Shall I help you? Modals: shall I for offers. Not: Must / Ought.",
    "urduExplanation": "موڈل فعل \"Shall\" سیاق و سباق کے مفہوم کو درست ادا کرتا ہے۔",
    "baseSentenceKey": "ihelpyou"
  },
  {
    "id": "grammar-t9-q20",
    "pdfNumber": 220,
    "testNumber": 9,
    "questionNumber": 20,
    "category": "Present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She __________ in the same job for ten years and still loves it.",
    "options": [
      "is",
      "has been",
      "was"
    ],
    "correctIndex": 1,
    "englishExplanation": "She has been in the same job for ten years and still loves it. Present perfect: unfinished time up to now. Not: is / was.",
    "urduExplanation": "ماضی سے حال تک جاری یا حال پر اثر انداز ہونے والے کام کے لیے Present perfect آتا ہے۔",
    "baseSentenceKey": "sheinthesamejobfortenyearsandstilllovesit"
  },
  {
    "id": "grammar-t9-q21",
    "pdfNumber": 221,
    "testNumber": 9,
    "questionNumber": 21,
    "category": "Modals",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "It's a pity you __________ come to the party last night.",
    "options": [
      "won't",
      "can't",
      "couldn't"
    ],
    "correctIndex": 2,
    "englishExplanation": "It's a pity you couldn't come to the party last night. Modals: could for past ability. Not: can't / won't.",
    "urduExplanation": "موڈل فعل \"couldn't\" سیاق و سباق کے مفہوم کو درست ادا کرتا ہے۔",
    "baseSentenceKey": "itsapityyoucometothepartylastnight"
  },
  {
    "id": "grammar-t9-q22",
    "pdfNumber": 222,
    "testNumber": 9,
    "questionNumber": 22,
    "category": "Linkers",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "In spite __________ the rain, they played.",
    "options": [
      "of",
      "from",
      "for"
    ],
    "correctIndex": 0,
    "englishExplanation": "In spite of the rain, they played. Linkers: in spite of + noun. Not: from / for.",
    "urduExplanation": "اصول: Linkers کے قواعد کے مطابق درست جواب \"of\" ہے۔",
    "baseSentenceKey": "inspitetheraintheyplayed"
  },
  {
    "id": "grammar-t9-q23",
    "pdfNumber": 223,
    "testNumber": 9,
    "questionNumber": 23,
    "category": "Verb patterns",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I'm sorry __________ you waiting.",
    "options": [
      "to keeping",
      "for keeping",
      "for keep"
    ],
    "correctIndex": 1,
    "englishExplanation": "I'm sorry for keeping you waiting. Verb patterns: preposition + -ing. Not: to keeping / for keep.",
    "urduExplanation": "اس لفظ کے ساتھ مخصوص پریپوزیشن \"for keeping\" استعمال ہوتی ہے۔",
    "baseSentenceKey": "imsorryyouwaiting"
  },
  {
    "id": "grammar-t9-q24",
    "pdfNumber": 224,
    "testNumber": 9,
    "questionNumber": 24,
    "category": "Negatives",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Hardly anyone __________ to the meeting.",
    "options": [
      "came",
      "didn't come",
      "hadn't come"
    ],
    "correctIndex": 0,
    "englishExplanation": "Hardly anyone came to the meeting. Negatives: hardly is already negative. Not: didn't come / hadn't come.",
    "urduExplanation": "اصول: Negatives کے قواعد کے مطابق درست جواب \"came\" ہے۔",
    "baseSentenceKey": "hardlyanyonetothemeeting"
  },
  {
    "id": "grammar-t9-q25",
    "pdfNumber": 225,
    "testNumber": 9,
    "questionNumber": 25,
    "category": "Agreement",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "A number of students __________ absent today.",
    "options": [
      "was",
      "are",
      "is"
    ],
    "correctIndex": 1,
    "englishExplanation": "A number of students are absent today. Agreement: a number of + plural verb. Not: is / was.",
    "urduExplanation": "اصول: Agreement کے قواعد کے مطابق درست جواب \"are\" ہے۔",
    "baseSentenceKey": "anumberofstudentsabsenttoday"
  },
  {
    "id": "grammar-t10-q1",
    "pdfNumber": 226,
    "testNumber": 10,
    "questionNumber": 1,
    "category": "Present simple",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "She __________ to music every day.",
    "options": [
      "listen",
      "listens",
      "listening"
    ],
    "correctIndex": 1,
    "englishExplanation": "She listens to music every day. Present simple: 3rd person -s. Not: listen / listening.",
    "urduExplanation": "اصول: Present simple کے قواعد کے مطابق درست جواب \"listens\" ہے۔",
    "baseSentenceKey": "shetomusiceveryday"
  },
  {
    "id": "grammar-t10-q2",
    "pdfNumber": 227,
    "testNumber": 10,
    "questionNumber": 2,
    "category": "Question forms",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "__________ he your brother?",
    "options": [
      "Do",
      "Is",
      "Are"
    ],
    "correctIndex": 1,
    "englishExplanation": "Is he your brother? Question forms: be with he. Not: Are / Do.",
    "urduExplanation": "اصول: Question forms کے قواعد کے مطابق درست جواب \"Is\" ہے۔",
    "baseSentenceKey": "heyourbrother"
  },
  {
    "id": "grammar-t10-q3",
    "pdfNumber": 228,
    "testNumber": 10,
    "questionNumber": 3,
    "category": "Prepositions",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Her bag is __________ the chair.",
    "options": [
      "and",
      "for",
      "under"
    ],
    "correctIndex": 2,
    "englishExplanation": "Her bag is under the chair. Prepositions: under for position. Not: for / and.",
    "urduExplanation": "اس لفظ کے ساتھ مخصوص پریپوزیشن \"under\" استعمال ہوتی ہے۔",
    "baseSentenceKey": "herbagisthechair"
  },
  {
    "id": "grammar-t10-q4",
    "pdfNumber": 229,
    "testNumber": 10,
    "questionNumber": 4,
    "category": "Pronouns",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Can you help __________, please?",
    "options": [
      "I",
      "me",
      "my"
    ],
    "correctIndex": 1,
    "englishExplanation": "Can you help me, please? Pronouns: object pronoun. Not: I / my.",
    "urduExplanation": "اصول: Pronouns کے قواعد کے مطابق درست جواب \"me\" ہے۔",
    "baseSentenceKey": "canyouhelpplease"
  },
  {
    "id": "grammar-t10-q5",
    "pdfNumber": 230,
    "testNumber": 10,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "He __________ breakfast at seven this morning.",
    "options": [
      "has",
      "had",
      "have"
    ],
    "correctIndex": 1,
    "englishExplanation": "He had breakfast at seven this morning. Past simple: past of have. Not: has / have.",
    "urduExplanation": "ماضی کے مکمل ہونے والے عمل کے لیے Past simple فعل آتا ہے۔",
    "baseSentenceKey": "hebreakfastatseventhismorning"
  },
  {
    "id": "grammar-t10-q6",
    "pdfNumber": 231,
    "testNumber": 10,
    "questionNumber": 6,
    "category": "Comparison",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "My car is not __________ fast as yours.",
    "options": [
      "that",
      "as",
      "than"
    ],
    "correctIndex": 1,
    "englishExplanation": "My car is not as fast as yours. Comparison: not as ... as. Not: than / that.",
    "urduExplanation": "اصول: Comparison کے قواعد کے مطابق درست جواب \"as\" ہے۔",
    "baseSentenceKey": "mycarisnotfastasyours"
  },
  {
    "id": "grammar-t10-q7",
    "pdfNumber": 232,
    "testNumber": 10,
    "questionNumber": 7,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I __________ a message to you an hour ago.",
    "options": [
      "sent",
      "sending",
      "send"
    ],
    "correctIndex": 0,
    "englishExplanation": "I sent a message to you an hour ago. Past simple: irregular past of send. Not: send / sending.",
    "urduExplanation": "ماضی کے مکمل ہونے والے عمل کے لیے Past simple فعل آتا ہے۔",
    "baseSentenceKey": "iamessagetoyouanhourago"
  },
  {
    "id": "grammar-t10-q8",
    "pdfNumber": 233,
    "testNumber": 10,
    "questionNumber": 8,
    "category": "Present simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "My teacher __________ us a lot of homework.",
    "options": [
      "giving",
      "give",
      "gives"
    ],
    "correctIndex": 2,
    "englishExplanation": "My teacher gives us a lot of homework. Present simple: 3rd person -s. Not: give / giving.",
    "urduExplanation": "اصول: Present simple کے قواعد کے مطابق درست جواب \"gives\" ہے۔",
    "baseSentenceKey": "myteacherusalotofhomework"
  },
  {
    "id": "grammar-t10-q9",
    "pdfNumber": 234,
    "testNumber": 10,
    "questionNumber": 9,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Are there __________ apples in the basket?",
    "options": [
      "much",
      "some",
      "any"
    ],
    "correctIndex": 2,
    "englishExplanation": "Are there any apples in the basket? Quantifiers: any in questions. Not: some / much.",
    "urduExplanation": "اصول: Quantifiers کے قواعد کے مطابق درست جواب \"any\" ہے۔",
    "baseSentenceKey": "arethereapplesinthebasket"
  },
  {
    "id": "grammar-t10-q10",
    "pdfNumber": 235,
    "testNumber": 10,
    "questionNumber": 10,
    "category": "Prepositions",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She lives __________ her aunt.",
    "options": [
      "at",
      "with",
      "on"
    ],
    "correctIndex": 1,
    "englishExplanation": "She lives with her aunt. Prepositions: live with. Not: at / on.",
    "urduExplanation": "اس لفظ کے ساتھ مخصوص پریپوزیشن \"with\" استعمال ہوتی ہے۔",
    "baseSentenceKey": "shelivesheraunt"
  },
  {
    "id": "grammar-t10-q11",
    "pdfNumber": 236,
    "testNumber": 10,
    "questionNumber": 11,
    "category": "Linkers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I like swimming, __________ I don't like running.",
    "options": [
      "so",
      "because",
      "but"
    ],
    "correctIndex": 2,
    "englishExplanation": "I like swimming, but I don't like running. Linkers: but for contrast. Not: because / so.",
    "urduExplanation": "اصول: Linkers کے قواعد کے مطابق درست جواب \"but\" ہے۔",
    "baseSentenceKey": "ilikeswimmingidontlikerunning"
  },
  {
    "id": "grammar-t10-q12",
    "pdfNumber": 237,
    "testNumber": 10,
    "questionNumber": 12,
    "category": "Present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He __________ lost his job, so he's looking for work.",
    "options": [
      "has just",
      "just has",
      "did just"
    ],
    "correctIndex": 0,
    "englishExplanation": "He has just lost his job, so he's looking for work. Present perfect: has just + participle. Not: just has / did just.",
    "urduExplanation": "ماضی سے حال تک جاری یا حال پر اثر انداز ہونے والے کام کے لیے Present perfect آتا ہے۔",
    "baseSentenceKey": "helosthisjobsoheslookingforwork"
  },
  {
    "id": "grammar-t10-q13",
    "pdfNumber": 238,
    "testNumber": 10,
    "questionNumber": 13,
    "category": "First conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If I __________ time tomorrow, I'll visit you.",
    "options": [
      "have",
      "will have",
      "had"
    ],
    "correctIndex": 0,
    "englishExplanation": "If I have time tomorrow, I'll visit you. First conditional: if + present simple. Not: will have / had.",
    "urduExplanation": "شرطیہ جملے کے قواعد کے مطابق افعال کی مناسب ترتیب استعمال ہوتی ہے۔",
    "baseSentenceKey": "ifitimetomorrowillvisityou"
  },
  {
    "id": "grammar-t10-q14",
    "pdfNumber": 239,
    "testNumber": 10,
    "questionNumber": 14,
    "category": "Passive",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "My bike __________ last week.",
    "options": [
      "has stolen",
      "stole",
      "was stolen"
    ],
    "correctIndex": 2,
    "englishExplanation": "My bike was stolen last week. Passive: past simple passive. Not: stole / has stolen.",
    "urduExplanation": "ماضی کے مکمل ہونے والے عمل کے لیے Past simple فعل آتا ہے۔",
    "baseSentenceKey": "mybikelastweek"
  },
  {
    "id": "grammar-t10-q15",
    "pdfNumber": 240,
    "testNumber": 10,
    "questionNumber": 15,
    "category": "Reported speech",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She said, 'I live here.' She said she __________ there.",
    "options": [
      "has lived",
      "lived",
      "lives"
    ],
    "correctIndex": 1,
    "englishExplanation": "She said, 'I live here.' She said she lived there. Reported speech: backshift of present simple. Not: lives / has lived.",
    "urduExplanation": "اصول: Reported speech کے قواعد کے مطابق درست جواب \"lived\" ہے۔",
    "baseSentenceKey": "shesaidilivehereshesaidshethere"
  },
  {
    "id": "grammar-t10-q16",
    "pdfNumber": 241,
    "testNumber": 10,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I know a place __________ you can buy cheap books.",
    "options": [
      "who",
      "where",
      "whose"
    ],
    "correctIndex": 1,
    "englishExplanation": "I know a place where you can buy cheap books. Relative clauses: where for places. Not: who / whose.",
    "urduExplanation": "صلہ والے جملے میں انسانوں کے لیے who/whom اور اشیاء کے لیے which/that آتا ہے۔",
    "baseSentenceKey": "iknowaplaceyoucanbuycheapbooks"
  },
  {
    "id": "grammar-t10-q17",
    "pdfNumber": 242,
    "testNumber": 10,
    "questionNumber": 17,
    "category": "Prepositions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She is married __________ a doctor.",
    "options": [
      "with",
      "by",
      "to"
    ],
    "correctIndex": 2,
    "englishExplanation": "She is married to a doctor. Prepositions: married to. Not: with / by.",
    "urduExplanation": "اس لفظ کے ساتھ مخصوص پریپوزیشن \"to\" استعمال ہوتی ہے۔",
    "baseSentenceKey": "sheismarriedadoctor"
  },
  {
    "id": "grammar-t10-q18",
    "pdfNumber": 243,
    "testNumber": 10,
    "questionNumber": 18,
    "category": "Third conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If I had known about the traffic, I __________ earlier.",
    "options": [
      "would have left",
      "would leave",
      "had left"
    ],
    "correctIndex": 0,
    "englishExplanation": "If I had known about the traffic, I would have left earlier. Third conditional: if + past perfect, would have + participle. Not: would leave / had left.",
    "urduExplanation": "شرطیہ جملے کے قواعد کے مطابق افعال کی مناسب ترتیب استعمال ہوتی ہے۔",
    "baseSentenceKey": "ifihadknownaboutthetrafficiearlier"
  },
  {
    "id": "grammar-t10-q19",
    "pdfNumber": 244,
    "testNumber": 10,
    "questionNumber": 19,
    "category": "Modals",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He __________ to be at school at eight.",
    "options": [
      "must",
      "should",
      "has"
    ],
    "correctIndex": 2,
    "englishExplanation": "He has to be at school at eight. Modals: has to + base verb. Not: must / should.",
    "urduExplanation": "موڈل فعل \"has\" سیاق و سباق کے مفہوم کو درست ادا کرتا ہے۔",
    "baseSentenceKey": "hetobeatschoolateight"
  },
  {
    "id": "grammar-t10-q20",
    "pdfNumber": 245,
    "testNumber": 10,
    "questionNumber": 20,
    "category": "Agreement",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "Neither of us __________ the answer yesterday.",
    "options": [
      "knew",
      "knows",
      "know"
    ],
    "correctIndex": 0,
    "englishExplanation": "Neither of us knew the answer yesterday. Agreement: past tense with yesterday. Not: know / knows.",
    "urduExplanation": "اصول: Agreement کے قواعد کے مطابق درست جواب \"knew\" ہے۔",
    "baseSentenceKey": "neitherofustheansweryesterday"
  },
  {
    "id": "grammar-t10-q21",
    "pdfNumber": 246,
    "testNumber": 10,
    "questionNumber": 21,
    "category": "Wishes",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "If only she __________ listen!",
    "options": [
      "would",
      "will",
      "had"
    ],
    "correctIndex": 0,
    "englishExplanation": "If only she would listen! Wishes: if only + would for annoyance. Not: will / had.",
    "urduExplanation": "اصول: Wishes کے قواعد کے مطابق درست جواب \"would\" ہے۔",
    "baseSentenceKey": "ifonlyshelisten"
  },
  {
    "id": "grammar-t10-q22",
    "pdfNumber": 247,
    "testNumber": 10,
    "questionNumber": 22,
    "category": "Linkers",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "He talked __________ he knew everything.",
    "options": [
      "so if",
      "like if",
      "as if"
    ],
    "correctIndex": 2,
    "englishExplanation": "He talked as if he knew everything. Linkers: as if for comparison. Not: like if / so if.",
    "urduExplanation": "اصول: Linkers کے قواعد کے مطابق درست جواب \"as if\" ہے۔",
    "baseSentenceKey": "hetalkedhekneweverything"
  },
  {
    "id": "grammar-t10-q23",
    "pdfNumber": 248,
    "testNumber": 10,
    "questionNumber": 23,
    "category": "Indirect questions",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I'd like to know __________ she is coming or not.",
    "options": [
      "whether",
      "what",
      "that"
    ],
    "correctIndex": 0,
    "englishExplanation": "I'd like to know whether she is coming or not. Indirect questions: whether ... or not. Not: that / what.",
    "urduExplanation": "اصول: Indirect questions کے قواعد کے مطابق درست جواب \"whether\" ہے۔",
    "baseSentenceKey": "idliketoknowsheiscomingornot"
  },
  {
    "id": "grammar-t10-q24",
    "pdfNumber": 249,
    "testNumber": 10,
    "questionNumber": 24,
    "category": "Verb patterns",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "The suspect denied __________ been there.",
    "options": [
      "having",
      "has",
      "to have"
    ],
    "correctIndex": 0,
    "englishExplanation": "The suspect denied having been there. Verb patterns: deny + having + participle. Not: to have / has.",
    "urduExplanation": "اصول: Verb patterns کے قواعد کے مطابق درست جواب \"having\" ہے۔",
    "baseSentenceKey": "thesuspectdeniedbeenthere"
  },
  {
    "id": "grammar-t10-q25",
    "pdfNumber": 250,
    "testNumber": 10,
    "questionNumber": 25,
    "category": "Word forms",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "She is __________ to be the next president.",
    "options": [
      "possible",
      "probably",
      "likely"
    ],
    "correctIndex": 2,
    "englishExplanation": "She is likely to be the next president. Word forms: be likely to + verb. Not: probably / possible.",
    "urduExplanation": "اصول: Word forms کے قواعد کے مطابق درست جواب \"likely\" ہے۔",
    "baseSentenceKey": "sheistobethenextpresident"
  },
  {
    "id": "grammar-t11-q1",
    "pdfNumber": 251,
    "testNumber": 11,
    "questionNumber": 1,
    "category": "Present simple",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "My father __________ a newspaper every morning.",
    "options": [
      "read",
      "reading",
      "reads"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present simple: 3rd person singular takes -s. Not: read / reading.",
    "urduExplanation": "تیسرے شخص واحد کے ساتھ فعل میں -s کا اضافہ ہوتا ہے۔",
    "baseSentenceKey": "myfatheranewspapereverymorning"
  },
  {
    "id": "grammar-t11-q2",
    "pdfNumber": 252,
    "testNumber": 11,
    "questionNumber": 2,
    "category": "Question forms",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Where __________ your keys?",
    "options": [
      "are",
      "does",
      "is"
    ],
    "correctIndex": 0,
    "englishExplanation": "Question forms: be with plural subject keys. Not: is / does.",
    "urduExplanation": "جمع فاعل (your keys) کے ساتھ \"are\" آتا ہے۔",
    "baseSentenceKey": "whereyourkeys"
  },
  {
    "id": "grammar-t11-q3",
    "pdfNumber": 253,
    "testNumber": 11,
    "questionNumber": 3,
    "category": "Verb be",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "My little brother __________ afraid of dogs.",
    "options": [
      "is",
      "are",
      "has"
    ],
    "correctIndex": 0,
    "englishExplanation": "Verb be: singular subject takes is with adjective afraid. Not: are / has.",
    "urduExplanation": "واحد فاعل کے ساتھ \"is afraid\" آتا ہے۔",
    "baseSentenceKey": "mylittlebrotherafraidofdogs"
  },
  {
    "id": "grammar-t11-q4",
    "pdfNumber": 254,
    "testNumber": 11,
    "questionNumber": 4,
    "category": "Verb be",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "The shops __________ closed on Sundays.",
    "options": [
      "am",
      "are",
      "is"
    ],
    "correctIndex": 1,
    "englishExplanation": "Verb be: plural subject shops takes are. Not: is / am.",
    "urduExplanation": "جمع اسم (shops) کے ساتھ \"are\" آتا ہے۔",
    "baseSentenceKey": "theshopsclosedonsundays"
  },
  {
    "id": "grammar-t11-q5",
    "pdfNumber": 255,
    "testNumber": 11,
    "questionNumber": 5,
    "category": "Present simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Hina __________ her grandmother on Sundays.",
    "options": [
      "visiting",
      "visit",
      "visits"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present simple: 3rd person singular takes -s for regular routine. Not: visit / visiting.",
    "urduExplanation": "معمول کے کام کے لیے Present simple میں visits آتا ہے۔",
    "baseSentenceKey": "hinahergrandmotheronsundays"
  },
  {
    "id": "grammar-t11-q6",
    "pdfNumber": 256,
    "testNumber": 11,
    "questionNumber": 6,
    "category": "Present continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I __________ my lunch at the moment.",
    "options": [
      "am eating",
      "eat",
      "eats"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present continuous: be + -ing for action happening at the moment. Not: eat / eats.",
    "urduExplanation": "اس وقت جاری کام کے لیے Present continuous (\"am eating\") آتا ہے۔",
    "baseSentenceKey": "imylunchatthemoment"
  },
  {
    "id": "grammar-t11-q7",
    "pdfNumber": 257,
    "testNumber": 11,
    "questionNumber": 7,
    "category": "Comparatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Karachi is __________ than Hyderabad.",
    "options": [
      "more big",
      "bigger",
      "biggest"
    ],
    "correctIndex": 1,
    "englishExplanation": "Comparatives: one-syllable adjective doubles consonant + -er. Not: more big / biggest.",
    "urduExplanation": "موازنہ کرنے کے لیے bigger درست ہے۔",
    "baseSentenceKey": "karachiisthanhyderabad"
  },
  {
    "id": "grammar-t11-q8",
    "pdfNumber": 258,
    "testNumber": 11,
    "questionNumber": 8,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Bilal __________ his homework before dinner.",
    "options": [
      "finish",
      "finished",
      "finishes"
    ],
    "correctIndex": 1,
    "englishExplanation": "Past simple: completed action before dinner in the past. Not: finish / finishes.",
    "urduExplanation": "ماضی میں مکمل ہونے والے کام کے لیے finished آتا ہے۔",
    "baseSentenceKey": "bilalhishomeworkbeforedinner"
  },
  {
    "id": "grammar-t11-q9",
    "pdfNumber": 259,
    "testNumber": 11,
    "questionNumber": 9,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I don't have __________ brothers or sisters.",
    "options": [
      "some",
      "a",
      "any"
    ],
    "correctIndex": 2,
    "englishExplanation": "Quantifiers: any in negative sentences with plural nouns. Not: some / a.",
    "urduExplanation": "منفی جملے میں کثرت کے لیے \"any\" استعمال ہوتا ہے۔",
    "baseSentenceKey": "idonthavebrothersorsisters"
  },
  {
    "id": "grammar-t11-q10",
    "pdfNumber": 260,
    "testNumber": 11,
    "questionNumber": 10,
    "category": "Prepositions of time",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "The meeting starts __________ ten o'clock.",
    "options": [
      "on",
      "in",
      "at"
    ],
    "correctIndex": 2,
    "englishExplanation": "Prepositions of time: at for clock times. Not: on / in.",
    "urduExplanation": "گھڑی کے وقت کے ساتھ \"at\" آتا ہے۔",
    "baseSentenceKey": "themeetingstartstenoclock"
  },
  {
    "id": "grammar-t11-q11",
    "pdfNumber": 261,
    "testNumber": 11,
    "questionNumber": 11,
    "category": "Modals",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "You __________ talk loudly in the hospital.",
    "options": [
      "mustn't",
      "don't",
      "needn't"
    ],
    "correctIndex": 0,
    "englishExplanation": "Modals: mustn't for prohibition in formal contexts. Not: don't / needn't.",
    "urduExplanation": "ممانعت کے لیے \"mustn't\" استعمال ہوتا ہے۔",
    "baseSentenceKey": "youtalkloudlyinthehospital"
  },
  {
    "id": "grammar-t11-q12",
    "pdfNumber": 262,
    "testNumber": 11,
    "questionNumber": 12,
    "category": "Present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I __________ him since last year.",
    "options": [
      "don't see",
      "haven't seen",
      "didn't see"
    ],
    "correctIndex": 1,
    "englishExplanation": "Present perfect: haven't seen with since + time point. Not: didn't see / don't see.",
    "urduExplanation": "چونکہ \"since\" موجود ہے اس لیے Present perfect منفی شکل آتی ہے۔",
    "baseSentenceKey": "ihimsincelastyear"
  },
  {
    "id": "grammar-t11-q13",
    "pdfNumber": 263,
    "testNumber": 11,
    "questionNumber": 13,
    "category": "First conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If it snows tonight, the school __________ closed.",
    "options": [
      "was",
      "will be",
      "would be"
    ],
    "correctIndex": 1,
    "englishExplanation": "First conditional: if + present, will + base verb. Not: was / would be.",
    "urduExplanation": "پہلی شرط میں نتیجے کے حصے میں \"will be\" آتا ہے۔",
    "baseSentenceKey": "ifitsnowstonighttheschoolclosed"
  },
  {
    "id": "grammar-t11-q14",
    "pdfNumber": 264,
    "testNumber": 11,
    "questionNumber": 14,
    "category": "Passive voice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The new stadium __________ next month.",
    "options": [
      "is opening",
      "will be opened",
      "will opened"
    ],
    "correctIndex": 1,
    "englishExplanation": "Passive voice: future passive will be + past participle. Not: is opening / will opened.",
    "urduExplanation": "مستقبل کے مجہول (passive) جملے میں \"will be opened\" آتا ہے۔",
    "baseSentenceKey": "thenewstadiumnextmonth"
  },
  {
    "id": "grammar-t11-q15",
    "pdfNumber": 265,
    "testNumber": 11,
    "questionNumber": 15,
    "category": "Reported speech",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She told me she __________ late that evening.",
    "options": [
      "has worked",
      "is working",
      "was working"
    ],
    "correctIndex": 2,
    "englishExplanation": "Reported speech: backshift to past continuous was working for that evening. Not: has worked / is working.",
    "urduExplanation": "بالواسطہ گفتگو میں ماضی استمراری \"was working\" آتا ہے۔",
    "baseSentenceKey": "shetoldmeshelatethatevening"
  },
  {
    "id": "grammar-t11-q16",
    "pdfNumber": 266,
    "testNumber": 11,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The player __________ scored the goal is my cousin.",
    "options": [
      "whose",
      "who",
      "whom"
    ],
    "correctIndex": 1,
    "englishExplanation": "Relative clauses: who for people as subject pronoun. Not: whose / whom.",
    "urduExplanation": "انسانوں کے لیے فاعلی حالت میں \"who\" آتا ہے۔",
    "baseSentenceKey": "theplayerscoredthegoalismycousin"
  },
  {
    "id": "grammar-t11-q17",
    "pdfNumber": 267,
    "testNumber": 11,
    "questionNumber": 17,
    "category": "Prepositions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I'm worried __________ my exam results.",
    "options": [
      "of",
      "about",
      "at"
    ],
    "correctIndex": 1,
    "englishExplanation": "Prepositions: worried about something. Not: of / at.",
    "urduExplanation": "\"worried\" کے بعد \"about\" آتا ہے۔",
    "baseSentenceKey": "imworriedmyexamresults"
  },
  {
    "id": "grammar-t11-q18",
    "pdfNumber": 268,
    "testNumber": 11,
    "questionNumber": 18,
    "category": "Verb patterns",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He promised __________ on time.",
    "options": [
      "arriving",
      "to arrive",
      "arrive"
    ],
    "correctIndex": 1,
    "englishExplanation": "Verb patterns: promise + to-infinitive. Not: arriving / arrive.",
    "urduExplanation": "\"promise\" کے بعد ہمیشہ \"to + verb\" آتا ہے۔",
    "baseSentenceKey": "hepromisedontime"
  },
  {
    "id": "grammar-t11-q19",
    "pdfNumber": 269,
    "testNumber": 11,
    "questionNumber": 19,
    "category": "Modals",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "You __________ wear a tie; it's optional.",
    "options": [
      "can't",
      "mustn't",
      "don't have to"
    ],
    "correctIndex": 2,
    "englishExplanation": "Modals: don't have to expresses lack of obligation (optional). Not: can't / mustn't.",
    "urduExplanation": "اختیاری چیز کے لیے \"don't have to\" آتا ہے۔",
    "baseSentenceKey": "youwearatieitsoptional"
  },
  {
    "id": "grammar-t11-q20",
    "pdfNumber": 270,
    "testNumber": 11,
    "questionNumber": 20,
    "category": "Past perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "By the time I got to the station, the train __________.",
    "options": [
      "has left",
      "had left",
      "was leaving"
    ],
    "correctIndex": 1,
    "englishExplanation": "Past perfect: had left for action completed before another past event. Not: has left / was leaving.",
    "urduExplanation": "ماضی سے پہلے مکمل ہونے والے کام کے لیے Past perfect آتا ہے۔",
    "baseSentenceKey": "bythetimeigottothestationthetrain"
  },
  {
    "id": "grammar-t11-q21",
    "pdfNumber": 271,
    "testNumber": 11,
    "questionNumber": 21,
    "category": "Unreal past",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "It's time you __________ to bed.",
    "options": [
      "go",
      "will go",
      "went"
    ],
    "correctIndex": 2,
    "englishExplanation": "Unreal past: it's time + subject + past simple. Not: go / will go.",
    "urduExplanation": "\"It's time\" کے بعد فاعل آئے تو Past simple فعل آتا ہے۔",
    "baseSentenceKey": "itstimeyoutobed"
  },
  {
    "id": "grammar-t11-q22",
    "pdfNumber": 272,
    "testNumber": 11,
    "questionNumber": 22,
    "category": "Inversion",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Never before __________ such a huge crowd.",
    "options": [
      "did I saw",
      "had I seen",
      "I had seen"
    ],
    "correctIndex": 1,
    "englishExplanation": "Inversion: negative adverbial Never before requires auxiliary inversion had I seen. Not: did I saw / I had seen.",
    "urduExplanation": "منفی لفظ سے شروع ہونے والے جملے میں Inversion (had I seen) ہوتی ہے۔",
    "baseSentenceKey": "neverbeforesuchahugecrowd"
  },
  {
    "id": "grammar-t11-q23",
    "pdfNumber": 273,
    "testNumber": 11,
    "questionNumber": 23,
    "category": "Relative clauses",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "The manager, __________ I spoke to yesterday, was very polite.",
    "options": [
      "whose",
      "whom",
      "which"
    ],
    "correctIndex": 1,
    "englishExplanation": "Relative clauses: whom as object pronoun for people with preposition. Not: whose / which.",
    "urduExplanation": "حرف جار کے ساتھ مفعولی حالت میں \"whom\" آتا ہے۔",
    "baseSentenceKey": "themanagerispoketoyesterdaywasverypolite"
  },
  {
    "id": "grammar-t11-q24",
    "pdfNumber": 274,
    "testNumber": 11,
    "questionNumber": 24,
    "category": "Passive reporting",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "He is said __________ a fortune.",
    "options": [
      "having made",
      "have made",
      "to have made"
    ],
    "correctIndex": 2,
    "englishExplanation": "Passive reporting verbs: be said + to-infinitive (to have made). Not: having made / have made.",
    "urduExplanation": "رپورٹنگ پیریڈ میں \"to have made\" آتا ہے۔",
    "baseSentenceKey": "heissaidafortune"
  },
  {
    "id": "grammar-t11-q25",
    "pdfNumber": 275,
    "testNumber": 11,
    "questionNumber": 25,
    "category": "Concession and past ability",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "No matter how hard he tried, he __________ pass the test.",
    "options": [
      "couldn't",
      "can't",
      "won't"
    ],
    "correctIndex": 0,
    "englishExplanation": "Concession and past ability: couldn't matches past tried. Not: can't / won't.",
    "urduExplanation": "ماضی کے جملے کے ساتھ \"couldn't\" آئے گا۔",
    "baseSentenceKey": "nomatterhowhardhetriedhepassthetest"
  },
  {
    "id": "grammar-t12-q1",
    "pdfNumber": 276,
    "testNumber": 12,
    "questionNumber": 1,
    "category": "Present continuous",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Sana __________ a red scarf today.",
    "options": [
      "wear",
      "is wearing",
      "wears"
    ],
    "correctIndex": 1,
    "englishExplanation": "Present continuous: is wearing for temporary action today. Not: wear / wears.",
    "urduExplanation": "عارضی حالت (\"today\") کے لیے Present continuous آتا ہے۔",
    "baseSentenceKey": "sanaaredscarftoday"
  },
  {
    "id": "grammar-t12-q2",
    "pdfNumber": 277,
    "testNumber": 12,
    "questionNumber": 2,
    "category": "Question forms",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "__________ your brother at home?",
    "options": [
      "Are",
      "Do",
      "Is"
    ],
    "correctIndex": 2,
    "englishExplanation": "Question forms: Is with singular subject your brother. Not: Are / Do.",
    "urduExplanation": "واحد فاعل (your brother) کے سوال کے لیے \"Is\" آتا ہے۔",
    "baseSentenceKey": "yourbrotherathome"
  },
  {
    "id": "grammar-t12-q3",
    "pdfNumber": 278,
    "testNumber": 12,
    "questionNumber": 3,
    "category": "Have / Has",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "My uncle __________ a small farm.",
    "options": [
      "is",
      "has",
      "have"
    ],
    "correctIndex": 1,
    "englishExplanation": "Have / Has: has with singular 3rd person subject. Not: is / have.",
    "urduExplanation": "واحد اسم (My uncle) کے ساتھ \"has\" آتا ہے۔",
    "baseSentenceKey": "myuncleasmallfarm"
  },
  {
    "id": "grammar-t12-q4",
    "pdfNumber": 279,
    "testNumber": 12,
    "questionNumber": 4,
    "category": "Prepositions of place",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "The books are __________ the shelf.",
    "options": [
      "on",
      "at",
      "to"
    ],
    "correctIndex": 0,
    "englishExplanation": "Prepositions of place: on the shelf for surfaces. Not: at / to.",
    "urduExplanation": "سطح کے لیے \"on the shelf\" درست ہے۔",
    "baseSentenceKey": "thebooksaretheshelf"
  },
  {
    "id": "grammar-t12-q5",
    "pdfNumber": 280,
    "testNumber": 12,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "We __________ our cousins in Multan last Eid.",
    "options": [
      "visiting",
      "visit",
      "visited"
    ],
    "correctIndex": 2,
    "englishExplanation": "Past simple: visited for finished time last Eid. Not: visit / visiting.",
    "urduExplanation": "ماضی کے وقت کے لیے Past simple (\"visited\") آتا ہے۔",
    "baseSentenceKey": "weourcousinsinmultanlasteid"
  },
  {
    "id": "grammar-t12-q6",
    "pdfNumber": 281,
    "testNumber": 12,
    "questionNumber": 6,
    "category": "Superlatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "This is the __________ road in the city.",
    "options": [
      "busiest",
      "busier",
      "busy"
    ],
    "correctIndex": 0,
    "englishExplanation": "Superlatives: the busiest for short adjective ending in -y. Not: busier / busy.",
    "urduExplanation": "سپرلیٹو ڈگری میں \"the busiest\" آتا ہے۔",
    "baseSentenceKey": "thisistheroadinthecity"
  },
  {
    "id": "grammar-t12-q7",
    "pdfNumber": 282,
    "testNumber": 12,
    "questionNumber": 7,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Do you want __________ more tea?",
    "options": [
      "some",
      "many",
      "a"
    ],
    "correctIndex": 0,
    "englishExplanation": "Quantifiers: some in polite offers and requests. Not: many / a.",
    "urduExplanation": "پیشکش اور شائستہ سوال میں \"some\" آتا ہے۔",
    "baseSentenceKey": "doyouwantmoretea"
  },
  {
    "id": "grammar-t12-q8",
    "pdfNumber": 283,
    "testNumber": 12,
    "questionNumber": 8,
    "category": "Linkers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "It was cold, __________ I wore my coat.",
    "options": [
      "but",
      "so",
      "because"
    ],
    "correctIndex": 1,
    "englishExplanation": "Linkers: so introduces a consequence/result. Not: but / because.",
    "urduExplanation": "نتیجہ بتانے کے لیے \"so\" آتا ہے۔",
    "baseSentenceKey": "itwascoldiworemycoat"
  },
  {
    "id": "grammar-t12-q9",
    "pdfNumber": 284,
    "testNumber": 12,
    "questionNumber": 9,
    "category": "Comparatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "He's __________ than his sister, but not by much.",
    "options": [
      "more tall",
      "taller",
      "tallest"
    ],
    "correctIndex": 1,
    "englishExplanation": "Comparatives: short adjective + -er (taller). Not: more tall / tallest.",
    "urduExplanation": "موازنے کے لیے \"taller\" درست ہے۔",
    "baseSentenceKey": "hesthanhissisterbutnotbymuch"
  },
  {
    "id": "grammar-t12-q10",
    "pdfNumber": 285,
    "testNumber": 12,
    "questionNumber": 10,
    "category": "Prepositions of movement",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She walked __________ the room and sat down.",
    "options": [
      "at",
      "on",
      "into"
    ],
    "correctIndex": 2,
    "englishExplanation": "Prepositions of movement: into for entering an enclosed space. Not: at / on.",
    "urduExplanation": "اندر داخل ہونے کی حرکت کے لیے \"into\" آتا ہے۔",
    "baseSentenceKey": "shewalkedtheroomandsatdown"
  },
  {
    "id": "grammar-t12-q11",
    "pdfNumber": 286,
    "testNumber": 12,
    "questionNumber": 11,
    "category": "Present continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Why __________ you laughing at me?",
    "options": [
      "is",
      "do",
      "are"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present continuous: are you laughing with subject you. Not: is / do.",
    "urduExplanation": "فاعل \"you\" کے ساتھ استمراری سوال میں \"are\" آتا ہے۔",
    "baseSentenceKey": "whyyoulaughingatme"
  },
  {
    "id": "grammar-t12-q12",
    "pdfNumber": 287,
    "testNumber": 12,
    "questionNumber": 12,
    "category": "Present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "We __________ here since eight o'clock.",
    "options": [
      "have been",
      "were",
      "are"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present perfect: have been with since + time. Not: were / are.",
    "urduExplanation": "\"since\" کے ساتھ حالت کے تسلسل کے لیے \"have been\" آتا ہے۔",
    "baseSentenceKey": "weheresinceeightoclock"
  },
  {
    "id": "grammar-t12-q13",
    "pdfNumber": 288,
    "testNumber": 12,
    "questionNumber": 13,
    "category": "Zero conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If you __________ the button, the machine starts.",
    "options": [
      "will press",
      "pressed",
      "press"
    ],
    "correctIndex": 2,
    "englishExplanation": "Zero conditional: if + present simple, present simple for general facts. Not: will press / pressed.",
    "urduExplanation": "عام حقائق کے لیے If کے بعد Present simple آتا ہے۔",
    "baseSentenceKey": "ifyouthebuttonthemachinestarts"
  },
  {
    "id": "grammar-t12-q14",
    "pdfNumber": 289,
    "testNumber": 12,
    "questionNumber": 14,
    "category": "Passive voice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "My laptop __________ at the moment.",
    "options": [
      "repairs",
      "is repairing",
      "is being repaired"
    ],
    "correctIndex": 2,
    "englishExplanation": "Passive voice: present continuous passive is being repaired. Not: repairs / is repairing.",
    "urduExplanation": "اس وقت جاری کام کے مجہول کے لیے \"is being repaired\" آتا ہے۔",
    "baseSentenceKey": "mylaptopatthemoment"
  },
  {
    "id": "grammar-t12-q15",
    "pdfNumber": 290,
    "testNumber": 12,
    "questionNumber": 15,
    "category": "Reported questions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He asked whether I __________ any help.",
    "options": [
      "need",
      "needed",
      "needing"
    ],
    "correctIndex": 1,
    "englishExplanation": "Reported questions: backshift to past simple needed. Not: need / needing.",
    "urduExplanation": "بالواسطہ سوال میں Past simple (\"needed\") آتا ہے۔",
    "baseSentenceKey": "heaskedwhetherianyhelp"
  },
  {
    "id": "grammar-t12-q16",
    "pdfNumber": 291,
    "testNumber": 12,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The book __________ cover is blue is mine.",
    "options": [
      "who",
      "whose",
      "which"
    ],
    "correctIndex": 1,
    "englishExplanation": "Relative clauses: whose indicates possession for things/nouns. Not: who / which.",
    "urduExplanation": "ملکیت ظاہر کرنے کے لیے \"whose\" آتا ہے۔",
    "baseSentenceKey": "thebookcoverisblueismine"
  },
  {
    "id": "grammar-t12-q17",
    "pdfNumber": 292,
    "testNumber": 12,
    "questionNumber": 17,
    "category": "Prepositions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She is angry __________ her brother.",
    "options": [
      "of",
      "with",
      "to"
    ],
    "correctIndex": 1,
    "englishExplanation": "Prepositions: angry with a person. Not: of / to.",
    "urduExplanation": "کسی شخص سے ناراضگی کے لیے \"angry with\" آتا ہے۔",
    "baseSentenceKey": "sheisangryherbrother"
  },
  {
    "id": "grammar-t12-q18",
    "pdfNumber": 293,
    "testNumber": 12,
    "questionNumber": 18,
    "category": "Verb patterns",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I hate __________ the dishes after dinner.",
    "options": [
      "to washing",
      "washing",
      "wash"
    ],
    "correctIndex": 1,
    "englishExplanation": "Verb patterns: hate + gerund (-ing). Not: to washing / wash.",
    "urduExplanation": "\"hate\" کے بعد عام ترجیح کے لیے gerund (\"washing\") آتا ہے۔",
    "baseSentenceKey": "ihatethedishesafterdinner"
  },
  {
    "id": "grammar-t12-q19",
    "pdfNumber": 294,
    "testNumber": 12,
    "questionNumber": 19,
    "category": "Modals / Idioms",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "You __________ better start now, or you'll be late.",
    "options": [
      "were",
      "would",
      "had"
    ],
    "correctIndex": 2,
    "englishExplanation": "Modals / Idioms: had better + base verb for strong advice. Not: were / would.",
    "urduExplanation": "مشورے کی ترکیب میں \"had better\" آتا ہے۔",
    "baseSentenceKey": "youbetterstartnoworyoullbelate"
  },
  {
    "id": "grammar-t12-q20",
    "pdfNumber": 295,
    "testNumber": 12,
    "questionNumber": 20,
    "category": "Past perfect continuous",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "We __________ for two hours when the rain stopped.",
    "options": [
      "were walked",
      "had been walking",
      "have been walking"
    ],
    "correctIndex": 1,
    "englishExplanation": "Past perfect continuous: had been walking for activity in progress before past event. Not: were walked / have been walking.",
    "urduExplanation": "ماضی کے واقعے سے قبل جاری مدت کے لیے Past perfect continuous آتا ہے۔",
    "baseSentenceKey": "wefortwohourswhentherainstopped"
  },
  {
    "id": "grammar-t12-q21",
    "pdfNumber": 296,
    "testNumber": 12,
    "questionNumber": 21,
    "category": "Third conditional",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "If I had saved more money, I __________ a house by now.",
    "options": [
      "would have bought",
      "had bought",
      "would buy"
    ],
    "correctIndex": 0,
    "englishExplanation": "Third conditional: if + past perfect, would have + past participle. Not: had bought / would buy.",
    "urduExplanation": "ماضی کی غیر حقیقی شرط میں \"would have bought\" آتا ہے۔",
    "baseSentenceKey": "ifihadsavedmoremoneyiahousebynow"
  },
  {
    "id": "grammar-t12-q22",
    "pdfNumber": 297,
    "testNumber": 12,
    "questionNumber": 22,
    "category": "Inversion",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Not only __________ the exam, but she also got the top mark.",
    "options": [
      "did she pass",
      "she passed",
      "passed she"
    ],
    "correctIndex": 0,
    "englishExplanation": "Inversion: Not only + auxiliary + subject (did she pass). Not: she passed / passed she.",
    "urduExplanation": "\"Not only\" سے شروع ہونے پر سوالیہ ترتیب \"did she pass\" آتی ہے۔",
    "baseSentenceKey": "notonlytheexambutshealsogotthetopmark"
  },
  {
    "id": "grammar-t12-q23",
    "pdfNumber": 298,
    "testNumber": 12,
    "questionNumber": 23,
    "category": "Passive modals",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "The documents __________ by Friday, or we will lose the contract.",
    "options": [
      "must sign",
      "must be sign",
      "must be signed"
    ],
    "correctIndex": 2,
    "englishExplanation": "Passive modals: must be + past participle (signed). Not: must sign / must be sign.",
    "urduExplanation": "مجہول لازمیت کے لیے \"must be signed\" آتا ہے۔",
    "baseSentenceKey": "thedocumentsbyfridayorwewilllosethecontract"
  },
  {
    "id": "grammar-t12-q24",
    "pdfNumber": 299,
    "testNumber": 12,
    "questionNumber": 24,
    "category": "Subjunctive",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "She suggested that we __________ the meeting.",
    "options": [
      "postpone",
      "postpones",
      "postponed"
    ],
    "correctIndex": 0,
    "englishExplanation": "Subjunctive: suggest that + subject + base form (postpone). Not: postpones / postponed.",
    "urduExplanation": "تجویز کے بعد سبجنکٹیو بیس فارم \"postpone\" آتی ہے۔",
    "baseSentenceKey": "shesuggestedthatwethemeeting"
  },
  {
    "id": "grammar-t12-q25",
    "pdfNumber": 300,
    "testNumber": 12,
    "questionNumber": 25,
    "category": "Subject-verb agreement / Past",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Neither the manager nor his assistants __________ the answer.",
    "options": [
      "has known",
      "knows",
      "knew"
    ],
    "correctIndex": 2,
    "englishExplanation": "Past tense agreement: knew matches the context of past question. Not: has known / knows.",
    "urduExplanation": "ماضی کے سیاق و سباق میں \"knew\" درست جواب ہے۔",
    "baseSentenceKey": "neitherthemanagernorhisassistantstheanswer"
  },
  {
    "id": "grammar-t13-q1",
    "pdfNumber": 301,
    "testNumber": 13,
    "questionNumber": 1,
    "category": "Verb be",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "My teacher __________ from Lahore.",
    "options": [
      "is",
      "are",
      "have"
    ],
    "correctIndex": 0,
    "englishExplanation": "Verb be: singular 3rd person subject takes is. Not: are / have.",
    "urduExplanation": "واحد فاعل کے ساتھ \"is\" آتا ہے۔",
    "baseSentenceKey": "myteacherfromlahore"
  },
  {
    "id": "grammar-t13-q2",
    "pdfNumber": 302,
    "testNumber": 13,
    "questionNumber": 2,
    "category": "Present simple",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "I __________ tea, not coffee.",
    "options": [
      "like",
      "liking",
      "likes"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present simple: base verb like with I. Not: liking / likes.",
    "urduExplanation": "فاعل \"I\" کے ساتھ فعل کی پہلی شکل \"like\" آتی ہے۔",
    "baseSentenceKey": "iteanotcoffee"
  },
  {
    "id": "grammar-t13-q3",
    "pdfNumber": 303,
    "testNumber": 13,
    "questionNumber": 3,
    "category": "There is / There are",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "How many students __________ there in your class?",
    "options": [
      "do",
      "are",
      "is"
    ],
    "correctIndex": 1,
    "englishExplanation": "There is / There are: are there with plural noun students. Not: is / do.",
    "urduExplanation": "جمع اسم (students) کے سوال میں \"are there\" آتا ہے۔",
    "baseSentenceKey": "howmanystudentsthereinyourclass"
  },
  {
    "id": "grammar-t13-q4",
    "pdfNumber": 304,
    "testNumber": 13,
    "questionNumber": 4,
    "category": "Articles",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Please give me __________ glass of water.",
    "options": [
      "a",
      "any",
      "an"
    ],
    "correctIndex": 0,
    "englishExplanation": "Articles: indefinite article a before consonant sound glass. Not: any / an.",
    "urduExplanation": "حرف تنکیر \"a\" آتا ہے۔",
    "baseSentenceKey": "pleasegivemeglassofwater"
  },
  {
    "id": "grammar-t13-q5",
    "pdfNumber": 305,
    "testNumber": 13,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "They __________ a football match on TV last night.",
    "options": [
      "watched",
      "watch",
      "watching"
    ],
    "correctIndex": 0,
    "englishExplanation": "Past simple: watched for finished time last night. Not: watch / watching.",
    "urduExplanation": "گزشتہ رات کے لیے Past simple (\"watched\") آتا ہے۔",
    "baseSentenceKey": "theyafootballmatchontvlastnight"
  },
  {
    "id": "grammar-t13-q6",
    "pdfNumber": 306,
    "testNumber": 13,
    "questionNumber": 6,
    "category": "Comparatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "My cat is __________ than your dog.",
    "options": [
      "more lazy",
      "lazier",
      "laziest"
    ],
    "correctIndex": 1,
    "englishExplanation": "Comparatives: short adjective ending in -y changes to -ier (lazier). Not: more lazy / laziest.",
    "urduExplanation": "موازنے کے لیے \"lazier\" درست ہے۔",
    "baseSentenceKey": "mycatisthanyourdog"
  },
  {
    "id": "grammar-t13-q7",
    "pdfNumber": 307,
    "testNumber": 13,
    "questionNumber": 7,
    "category": "Present continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I can't talk now. I __________ for an exam.",
    "options": [
      "am studying",
      "studied",
      "study"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present continuous: am studying for action happening now. Not: studied / study.",
    "urduExplanation": "اب جاری کام کے لیے \"am studying\" آتا ہے۔",
    "baseSentenceKey": "icanttalknowiforanexam"
  },
  {
    "id": "grammar-t13-q8",
    "pdfNumber": 308,
    "testNumber": 13,
    "questionNumber": 8,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "There wasn't __________ traffic this morning.",
    "options": [
      "much",
      "many",
      "a few"
    ],
    "correctIndex": 0,
    "englishExplanation": "Quantifiers: much with uncountable noun traffic in negative. Not: many / a few.",
    "urduExplanation": "غیر معدود اسم (traffic) کے ساتھ \"much\" آتا ہے۔",
    "baseSentenceKey": "therewasnttrafficthismorning"
  },
  {
    "id": "grammar-t13-q9",
    "pdfNumber": 309,
    "testNumber": 13,
    "questionNumber": 9,
    "category": "Present simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She never __________ late for work.",
    "options": [
      "arriving",
      "arrive",
      "arrives"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present simple: 3rd person singular takes -s (arrives) with frequency adverb never. Not: arrive / arriving.",
    "urduExplanation": "فاعل \"She\" کے ساتھ \"arrives\" آتا ہے۔",
    "baseSentenceKey": "sheneverlateforwork"
  },
  {
    "id": "grammar-t13-q10",
    "pdfNumber": 310,
    "testNumber": 13,
    "questionNumber": 10,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "We __________ a lovely holiday in Murree last year.",
    "options": [
      "had",
      "have",
      "has"
    ],
    "correctIndex": 0,
    "englishExplanation": "Past simple: irregular past had with last year. Not: have / has.",
    "urduExplanation": "گزشتہ سال کے لیے Past simple (\"had\") آتا ہے۔",
    "baseSentenceKey": "wealovelyholidayinmurreelastyear"
  },
  {
    "id": "grammar-t13-q11",
    "pdfNumber": 311,
    "testNumber": 13,
    "questionNumber": 11,
    "category": "Present continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "My phone __________ on the table.",
    "options": [
      "lies",
      "is lying",
      "lie"
    ],
    "correctIndex": 1,
    "englishExplanation": "Present continuous: is lying describes temporary current position. Not: lies / lie.",
    "urduExplanation": "میز پر رکھے ہونے کی حالت کے لیے \"is lying\" آتا ہے۔",
    "baseSentenceKey": "myphoneonthetable"
  },
  {
    "id": "grammar-t13-q12",
    "pdfNumber": 312,
    "testNumber": 13,
    "questionNumber": 12,
    "category": "Present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She __________ for that company since she graduated.",
    "options": [
      "worked",
      "works",
      "has worked"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present perfect: has worked with since + clause. Not: worked / works.",
    "urduExplanation": "\"since\" کے ساتھ Present perfect (\"has worked\") آتا ہے۔",
    "baseSentenceKey": "sheforthatcompanysinceshegraduated"
  },
  {
    "id": "grammar-t13-q13",
    "pdfNumber": 313,
    "testNumber": 13,
    "questionNumber": 13,
    "category": "Second conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If you were more careful, you __________ so many mistakes.",
    "options": [
      "won't make",
      "wouldn't make",
      "didn't make"
    ],
    "correctIndex": 1,
    "englishExplanation": "Second conditional: if + were, would + base verb (wouldn't make). Not: won't make / didn't make.",
    "urduExplanation": "دوسری شرط میں \"wouldn't make\" آتا ہے۔",
    "baseSentenceKey": "ifyouweremorecarefulyousomanymistakes"
  },
  {
    "id": "grammar-t13-q14",
    "pdfNumber": 314,
    "testNumber": 13,
    "questionNumber": 14,
    "category": "Passive voice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The festival __________ every year in March.",
    "options": [
      "holds",
      "is held",
      "is holding"
    ],
    "correctIndex": 1,
    "englishExplanation": "Passive voice: is held for regular annual event. Not: holds / is holding.",
    "urduExplanation": "منعقد ہونے کے مجہول فعل کے لیے \"is held\" آتا ہے۔",
    "baseSentenceKey": "thefestivaleveryyearinmarch"
  },
  {
    "id": "grammar-t13-q15",
    "pdfNumber": 315,
    "testNumber": 13,
    "questionNumber": 15,
    "category": "Reported speech",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He said he __________ never met her before.",
    "options": [
      "have",
      "had",
      "has"
    ],
    "correctIndex": 1,
    "englishExplanation": "Reported speech: backshift to past perfect had never met. Not: have / has.",
    "urduExplanation": "ماضی سے قبل کے واقعے کے لیے Past perfect (\"had\") آتا ہے۔",
    "baseSentenceKey": "hesaidhenevermetherbefore"
  },
  {
    "id": "grammar-t13-q16",
    "pdfNumber": 316,
    "testNumber": 13,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She introduced me to a man __________ is a famous writer.",
    "options": [
      "who",
      "whose",
      "whom"
    ],
    "correctIndex": 0,
    "englishExplanation": "Relative clauses: who as subject pronoun for people. Not: whose / whom.",
    "urduExplanation": "انسان کے فاعلی صلے کے لیے \"who\" آتا ہے۔",
    "baseSentenceKey": "sheintroducedmetoamanisafamouswriter"
  },
  {
    "id": "grammar-t13-q17",
    "pdfNumber": 317,
    "testNumber": 13,
    "questionNumber": 17,
    "category": "Prepositions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He is afraid __________ losing his job.",
    "options": [
      "of",
      "from",
      "for"
    ],
    "correctIndex": 0,
    "englishExplanation": "Prepositions: afraid of + -ing. Not: from / for.",
    "urduExplanation": "\"afraid of\" درست ترکیب ہے۔",
    "baseSentenceKey": "heisafraidlosinghisjob"
  },
  {
    "id": "grammar-t13-q18",
    "pdfNumber": 318,
    "testNumber": 13,
    "questionNumber": 18,
    "category": "Verb patterns",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I'd like __________ you about a problem.",
    "options": [
      "ask",
      "asking",
      "to ask"
    ],
    "correctIndex": 2,
    "englishExplanation": "Verb patterns: would like + to-infinitive (to ask). Not: ask / asking.",
    "urduExplanation": "\"would like\" کے بعد \"to + verb\" آتا ہے۔",
    "baseSentenceKey": "idlikeyouaboutaproblem"
  },
  {
    "id": "grammar-t13-q19",
    "pdfNumber": 319,
    "testNumber": 13,
    "questionNumber": 19,
    "category": "Modals",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "You __________ park here; there's a sign saying no parking.",
    "options": [
      "don't have",
      "needn't",
      "can't"
    ],
    "correctIndex": 2,
    "englishExplanation": "Modals: can't expresses prohibition from rules/signs. Not: don't have / needn't.",
    "urduExplanation": "قانوناً ممانعت کے لیے \"can't\" آتا ہے۔",
    "baseSentenceKey": "youparkheretheresasignsayingnoparking"
  },
  {
    "id": "grammar-t13-q20",
    "pdfNumber": 320,
    "testNumber": 13,
    "questionNumber": 20,
    "category": "Past habits",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "When I was a child, we __________ go to the village every summer.",
    "options": [
      "would",
      "were used",
      "did use"
    ],
    "correctIndex": 0,
    "englishExplanation": "Past habits: would + base verb for repeated past actions. Not: were used / did use.",
    "urduExplanation": "ماضی کی تکراری عادت کے لیے \"would\" آتا ہے۔",
    "baseSentenceKey": "wheniwasachildwegotothevillageeverysummer"
  },
  {
    "id": "grammar-t13-q21",
    "pdfNumber": 321,
    "testNumber": 13,
    "questionNumber": 21,
    "category": "Wishes",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "She wishes she __________ in the countryside instead.",
    "options": [
      "lived",
      "lives",
      "will live"
    ],
    "correctIndex": 0,
    "englishExplanation": "Wishes: wish + past simple for present desire. Not: lives / will live.",
    "urduExplanation": "موجودہ تمنا کے لیے Past simple (\"lived\") آتا ہے۔",
    "baseSentenceKey": "shewishessheinthecountrysideinstead"
  },
  {
    "id": "grammar-t13-q22",
    "pdfNumber": 322,
    "testNumber": 13,
    "questionNumber": 22,
    "category": "Conditionals (Inversion)",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Had I realised the danger, I __________ there.",
    "options": [
      "won't go",
      "wouldn't have gone",
      "didn't go"
    ],
    "correctIndex": 1,
    "englishExplanation": "Inverted third conditional: Had I realised..., I wouldn't have gone. Not: won't go / didn't go.",
    "urduExplanation": "تیسری شرط کے الٹاؤ میں \"wouldn't have gone\" آتا ہے۔",
    "baseSentenceKey": "hadirealisedthedangerithere"
  },
  {
    "id": "grammar-t13-q23",
    "pdfNumber": 323,
    "testNumber": 13,
    "questionNumber": 23,
    "category": "Passive structures",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "The report is expected __________ published next week.",
    "options": [
      "be",
      "to be",
      "being"
    ],
    "correctIndex": 1,
    "englishExplanation": "Passive structures: be expected to be + past participle. Not: be / being.",
    "urduExplanation": "\"expected to be\" درست بناوٹ ہے۔",
    "baseSentenceKey": "thereportisexpectedpublishednextweek"
  },
  {
    "id": "grammar-t13-q24",
    "pdfNumber": 324,
    "testNumber": 13,
    "questionNumber": 24,
    "category": "Expressions + gerund",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "There's no point __________ for him; he has already left.",
    "options": [
      "to wait",
      "in waiting",
      "wait"
    ],
    "correctIndex": 1,
    "englishExplanation": "Expressions: there's no point in waiting (+ gerund). Not: to wait / wait.",
    "urduExplanation": "\"no point in waiting\" درست اصطلاح ہے۔",
    "baseSentenceKey": "theresnopointforhimhehasalreadyleft"
  },
  {
    "id": "grammar-t13-q25",
    "pdfNumber": 325,
    "testNumber": 13,
    "questionNumber": 25,
    "category": "Future perfect",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "By next month, he __________ in this office for ten years.",
    "options": [
      "will have worked",
      "will work",
      "has worked"
    ],
    "correctIndex": 0,
    "englishExplanation": "Future perfect: will have worked with by + future point. Not: will work / has worked.",
    "urduExplanation": "مستقبل کے وقت تک مکمل ہونے والی مدت کے لیے Future perfect آتا ہے۔",
    "baseSentenceKey": "bynextmonthheinthisofficefortenyears"
  },
  {
    "id": "grammar-t14-q1",
    "pdfNumber": 326,
    "testNumber": 14,
    "questionNumber": 1,
    "category": "Present simple",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "The sun __________ in the east.",
    "options": [
      "rises",
      "rise",
      "rising"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present simple: singular subject sun takes rises for universal truth. Not: rise / rising.",
    "urduExplanation": "آفاقی سچائی کے لیے Present simple (\"rises\") آتا ہے۔",
    "baseSentenceKey": "thesunintheeast"
  },
  {
    "id": "grammar-t14-q2",
    "pdfNumber": 327,
    "testNumber": 14,
    "questionNumber": 2,
    "category": "Question words",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "__________ time is the lesson? - At nine.",
    "options": [
      "What",
      "Who",
      "Where"
    ],
    "correctIndex": 0,
    "englishExplanation": "Question words: What time asks for specific time. Not: Who / Where.",
    "urduExplanation": "وقت پوچھنے کے لیے \"What time\" آتا ہے۔",
    "baseSentenceKey": "timeisthelessonatnine"
  },
  {
    "id": "grammar-t14-q3",
    "pdfNumber": 328,
    "testNumber": 14,
    "questionNumber": 3,
    "category": "Verb be",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Ayesha and I __________ good friends.",
    "options": [
      "are",
      "am",
      "is"
    ],
    "correctIndex": 0,
    "englishExplanation": "Verb be: compound subject Ayesha and I is plural, takes are. Not: am / is.",
    "urduExplanation": "مرکب فاعل (Ayesha and I) جمع ہے، اس لیے \"are\" آئے گا۔",
    "baseSentenceKey": "ayeshaandigoodfriends"
  },
  {
    "id": "grammar-t14-q4",
    "pdfNumber": 329,
    "testNumber": 14,
    "questionNumber": 4,
    "category": "Articles",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "I need __________ egg for the cake.",
    "options": [
      "any",
      "a",
      "an"
    ],
    "correctIndex": 2,
    "englishExplanation": "Articles: an before vowel sound egg. Not: any / a.",
    "urduExplanation": "حرف علت کی آواز سے پہلے \"an\" آتا ہے۔",
    "baseSentenceKey": "ineedeggforthecake"
  },
  {
    "id": "grammar-t14-q5",
    "pdfNumber": 330,
    "testNumber": 14,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "He __________ the door and went out.",
    "options": [
      "closes",
      "close",
      "closed"
    ],
    "correctIndex": 2,
    "englishExplanation": "Past simple: closed matches and went out. Not: closes / close.",
    "urduExplanation": "ماضی کے مربوط فعل کے لیے \"closed\" آتا ہے۔",
    "baseSentenceKey": "hethedoorandwentout"
  },
  {
    "id": "grammar-t14-q6",
    "pdfNumber": 331,
    "testNumber": 14,
    "questionNumber": 6,
    "category": "Superlatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "My grandfather is the __________ man I know.",
    "options": [
      "most kinder",
      "kinder",
      "kindest"
    ],
    "correctIndex": 2,
    "englishExplanation": "Superlatives: the kindest. Not: most kinder / kinder.",
    "urduExplanation": "سپرلیٹو ڈگری \"the kindest\" ہے۔",
    "baseSentenceKey": "mygrandfatheristhemaniknow"
  },
  {
    "id": "grammar-t14-q7",
    "pdfNumber": 332,
    "testNumber": 14,
    "questionNumber": 7,
    "category": "Past continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I __________ a shower when you called.",
    "options": [
      "was taking",
      "take",
      "am taking"
    ],
    "correctIndex": 0,
    "englishExplanation": "Past continuous: was taking for action in progress when interrupted. Not: take / am taking.",
    "urduExplanation": "ماضی میں جاری کام کے لیے \"was taking\" آتا ہے۔",
    "baseSentenceKey": "iashowerwhenyoucalled"
  },
  {
    "id": "grammar-t14-q8",
    "pdfNumber": 333,
    "testNumber": 14,
    "questionNumber": 8,
    "category": "Question forms",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Could you tell me how __________ it costs?",
    "options": [
      "much",
      "long",
      "many"
    ],
    "correctIndex": 0,
    "englishExplanation": "Question forms: how much it costs for price. Not: long / many.",
    "urduExplanation": "قیمت کے لیے \"how much\" آتا ہے۔",
    "baseSentenceKey": "couldyoutellmehowitcosts"
  },
  {
    "id": "grammar-t14-q9",
    "pdfNumber": 334,
    "testNumber": 14,
    "questionNumber": 9,
    "category": "Modals",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "We __________ walk to school; it's very near.",
    "options": [
      "have",
      "can",
      "are"
    ],
    "correctIndex": 1,
    "englishExplanation": "Modals: can express ability or possibility. Not: have / are.",
    "urduExplanation": "امکان اور استطاعت کے لیے \"can\" آتا ہے۔",
    "baseSentenceKey": "wewalktoschoolitsverynear"
  },
  {
    "id": "grammar-t14-q10",
    "pdfNumber": 335,
    "testNumber": 14,
    "questionNumber": 10,
    "category": "Prepositions of place",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She lives __________ Peshawar with her parents.",
    "options": [
      "in",
      "on",
      "at"
    ],
    "correctIndex": 0,
    "englishExplanation": "Prepositions of place: in for cities (in Peshawar). Not: on / at.",
    "urduExplanation": "شہروں کے لیے \"in\" آتا ہے۔",
    "baseSentenceKey": "shelivespeshawarwithherparents"
  },
  {
    "id": "grammar-t14-q11",
    "pdfNumber": 336,
    "testNumber": 14,
    "questionNumber": 11,
    "category": "Adverbs with present perfect",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I have __________ finished my project; I'll send it now.",
    "options": [
      "just",
      "since",
      "yet"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present perfect: just goes between have and finished. Not: since / yet.",
    "urduExplanation": "ابھی مکمل ہونے کے لیے \"just\" آتا ہے۔",
    "baseSentenceKey": "ihavefinishedmyprojectillsenditnow"
  },
  {
    "id": "grammar-t14-q12",
    "pdfNumber": 337,
    "testNumber": 14,
    "questionNumber": 12,
    "category": "Present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "How many books __________ you read this year?",
    "options": [
      "are",
      "did",
      "have"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present perfect: have you read with this year. Not: are / did.",
    "urduExplanation": "جاری سال میں مکمل تجربات کے لیے \"have you read\" آتا ہے۔",
    "baseSentenceKey": "howmanybooksyoureadthisyear"
  },
  {
    "id": "grammar-t14-q13",
    "pdfNumber": 338,
    "testNumber": 14,
    "questionNumber": 13,
    "category": "First conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If I find a cheap flight, I __________ to Dubai.",
    "options": [
      "would go",
      "went",
      "will go"
    ],
    "correctIndex": 2,
    "englishExplanation": "First conditional: if + present, will + base verb (will go). Not: would go / went.",
    "urduExplanation": "پہلی شرط میں \"will go\" آتا ہے۔",
    "baseSentenceKey": "ififindacheapflightitodubai"
  },
  {
    "id": "grammar-t14-q14",
    "pdfNumber": 339,
    "testNumber": 14,
    "questionNumber": 14,
    "category": "Passive voice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "These photos __________ last summer.",
    "options": [
      "are taking",
      "were taken",
      "took"
    ],
    "correctIndex": 1,
    "englishExplanation": "Passive voice: were taken for plural past passive. Not: are taking / took.",
    "urduExplanation": "ماضی کے جمع مجہول کے لیے \"were taken\" آتا ہے۔",
    "baseSentenceKey": "thesephotoslastsummer"
  },
  {
    "id": "grammar-t14-q15",
    "pdfNumber": 340,
    "testNumber": 14,
    "questionNumber": 15,
    "category": "Reported questions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She asked me where I __________ the night before.",
    "options": [
      "have been",
      "had been",
      "am"
    ],
    "correctIndex": 1,
    "englishExplanation": "Reported questions: backshift to past perfect had been. Not: have been / am.",
    "urduExplanation": "بالواسطہ سوال میں Past perfect (\"had been\") آتا ہے۔",
    "baseSentenceKey": "sheaskedmewhereithenightbefore"
  },
  {
    "id": "grammar-t14-q16",
    "pdfNumber": 341,
    "testNumber": 14,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The people __________ live upstairs are very quiet.",
    "options": [
      "which",
      "who",
      "whose"
    ],
    "correctIndex": 1,
    "englishExplanation": "Relative clauses: who for people. Not: which / whose.",
    "urduExplanation": "انسانوں کے لیے فاعلی حالت میں \"who\" آتا ہے۔",
    "baseSentenceKey": "thepeopleliveupstairsareveryquiet"
  },
  {
    "id": "grammar-t14-q17",
    "pdfNumber": 342,
    "testNumber": 14,
    "questionNumber": 17,
    "category": "Prepositions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He is not interested __________ sports.",
    "options": [
      "on",
      "at",
      "in"
    ],
    "correctIndex": 2,
    "englishExplanation": "Prepositions: interested in. Not: on / at.",
    "urduExplanation": "\"interested in\" درست پریپوزیشن ہے۔",
    "baseSentenceKey": "heisnotinterestedsports"
  },
  {
    "id": "grammar-t14-q18",
    "pdfNumber": 343,
    "testNumber": 14,
    "questionNumber": 18,
    "category": "Verb patterns",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "They decided __________ the trip because of the weather.",
    "options": [
      "cancel",
      "to cancel",
      "cancelling"
    ],
    "correctIndex": 1,
    "englishExplanation": "Verb patterns: decide + to-infinitive (to cancel). Not: cancel / cancelling.",
    "urduExplanation": "\"decided to cancel\" درست بناوٹ ہے۔",
    "baseSentenceKey": "theydecidedthetripbecauseoftheweather"
  },
  {
    "id": "grammar-t14-q19",
    "pdfNumber": 344,
    "testNumber": 14,
    "questionNumber": 19,
    "category": "Modals of deduction",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "There __________ be a mistake; the total is wrong.",
    "options": [
      "is",
      "has",
      "must"
    ],
    "correctIndex": 2,
    "englishExplanation": "Modals of deduction: must be for strong logical deduction. Not: is / has.",
    "urduExplanation": "یقینی نتیجے کے لیے \"must be\" آتا ہے۔",
    "baseSentenceKey": "therebeamistakethetotaliswrong"
  },
  {
    "id": "grammar-t14-q20",
    "pdfNumber": 345,
    "testNumber": 14,
    "questionNumber": 20,
    "category": "Past modals of deduction",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The lights were off, so they __________ already gone to bed.",
    "options": [
      "must have",
      "can't have",
      "needn't have"
    ],
    "correctIndex": 0,
    "englishExplanation": "Past modals of deduction: must have + past participle for certainty about the past. Not: can't have / needn't have.",
    "urduExplanation": "ماضی کے منطقی نتیجے کے لیے \"must have\" آتا ہے۔",
    "baseSentenceKey": "thelightswereoffsotheyalreadygonetobed"
  },
  {
    "id": "grammar-t14-q21",
    "pdfNumber": 346,
    "testNumber": 14,
    "questionNumber": 21,
    "category": "Wishes and preferences",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I'd rather you __________ your phone in class.",
    "options": [
      "won't use",
      "don't use",
      "didn't use"
    ],
    "correctIndex": 2,
    "englishExplanation": "Preferences: would rather you + past simple (didn't use). Not: won't use / don't use.",
    "urduExplanation": "\"would rather you\" کے بعد Past simple منفی آتا ہے۔",
    "baseSentenceKey": "idratheryouyourphoneinclass"
  },
  {
    "id": "grammar-t14-q22",
    "pdfNumber": 347,
    "testNumber": 14,
    "questionNumber": 22,
    "category": "Inversion with correlatives",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Hardly had the film started __________ the power went off.",
    "options": [
      "when",
      "than",
      "that"
    ],
    "correctIndex": 0,
    "englishExplanation": "Correlatives: Hardly had ... when. Not: than / that.",
    "urduExplanation": "\"Hardly had\" کے ساتھ \"when\" آتا ہے۔",
    "baseSentenceKey": "hardlyhadthefilmstartedthepowerwentoff"
  },
  {
    "id": "grammar-t14-q23",
    "pdfNumber": 348,
    "testNumber": 14,
    "questionNumber": 23,
    "category": "Parallel comparatives",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "The more she read, __________ she understood.",
    "options": [
      "better",
      "best",
      "the better"
    ],
    "correctIndex": 2,
    "englishExplanation": "Parallel comparatives: The more ..., the better .... Not: better / best.",
    "urduExplanation": "\"The more..., the better...\" درست جوڑا ہے۔",
    "baseSentenceKey": "themoreshereadsheunderstood"
  },
  {
    "id": "grammar-t14-q24",
    "pdfNumber": 349,
    "testNumber": 14,
    "questionNumber": 24,
    "category": "Prepositional verbs",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I object __________ being spoken to like that.",
    "options": [
      "to",
      "with",
      "at"
    ],
    "correctIndex": 0,
    "englishExplanation": "Prepositional verbs: object to + -ing. Not: with / at.",
    "urduExplanation": "\"object to\" کے بعد gerund آتا ہے۔",
    "baseSentenceKey": "iobjectbeingspokentolikethat"
  },
  {
    "id": "grammar-t14-q25",
    "pdfNumber": 350,
    "testNumber": 14,
    "questionNumber": 25,
    "category": "Cleft sentences",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "It was her kindness __________ impressed everyone.",
    "options": [
      "who's",
      "what",
      "that"
    ],
    "correctIndex": 2,
    "englishExplanation": "Cleft sentences: It was [noun] that impressed everyone. Not: who's / what.",
    "urduExplanation": "تاکیدی جملے میں \"It was ... that\" آتا ہے۔",
    "baseSentenceKey": "itwasherkindnessimpressedeveryone"
  },
  {
    "id": "grammar-t15-q1",
    "pdfNumber": 351,
    "testNumber": 15,
    "questionNumber": 1,
    "category": "Present simple",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "My cousin __________ in Karachi.",
    "options": [
      "live",
      "lives",
      "living"
    ],
    "correctIndex": 1,
    "englishExplanation": "Present simple: singular 3rd person subject takes lives. Not: live / living.",
    "urduExplanation": "واحد فاعل کے ساتھ \"lives\" آتا ہے۔",
    "baseSentenceKey": "mycousininkarachi"
  },
  {
    "id": "grammar-t15-q2",
    "pdfNumber": 352,
    "testNumber": 15,
    "questionNumber": 2,
    "category": "Question words",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "__________ do you go to school? - By bus.",
    "options": [
      "Who",
      "Where",
      "How"
    ],
    "correctIndex": 2,
    "englishExplanation": "Question words: How asks about means of transport. Not: Who / Where.",
    "urduExplanation": "ذرائع آمدورفت کے لیے \"How\" آتا ہے۔",
    "baseSentenceKey": "doyougotoschoolbybus"
  },
  {
    "id": "grammar-t15-q3",
    "pdfNumber": 353,
    "testNumber": 15,
    "questionNumber": 3,
    "category": "Verb be",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "My sister and I __________ the same age.",
    "options": [
      "are",
      "is",
      "am"
    ],
    "correctIndex": 0,
    "englishExplanation": "Verb be: plural compound subject takes are. Not: is / am.",
    "urduExplanation": "مرکب فاعل کے ساتھ \"are\" آتا ہے۔",
    "baseSentenceKey": "mysisterandithesameage"
  },
  {
    "id": "grammar-t15-q4",
    "pdfNumber": 354,
    "testNumber": 15,
    "questionNumber": 4,
    "category": "Demonstratives",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Look at __________ boy over there.",
    "options": [
      "these",
      "that",
      "those"
    ],
    "correctIndex": 1,
    "englishExplanation": "Demonstratives: that boy over there (singular, distant). Not: these / those.",
    "urduExplanation": "دور کے واحد اسم کے لیے \"that\" آتا ہے۔",
    "baseSentenceKey": "lookatboyoverthere"
  },
  {
    "id": "grammar-t15-q5",
    "pdfNumber": 355,
    "testNumber": 15,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I __________ him at the mall yesterday.",
    "options": [
      "meeting",
      "met",
      "meet"
    ],
    "correctIndex": 1,
    "englishExplanation": "Past simple: irregular past met with yesterday. Not: meeting / meet.",
    "urduExplanation": "ماضی کے وقت کے لیے \"met\" آتا ہے۔",
    "baseSentenceKey": "ihimatthemallyesterday"
  },
  {
    "id": "grammar-t15-q6",
    "pdfNumber": 356,
    "testNumber": 15,
    "questionNumber": 6,
    "category": "Comparatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She's __________ than me at swimming.",
    "options": [
      "faster",
      "more fast",
      "fastest"
    ],
    "correctIndex": 0,
    "englishExplanation": "Comparatives: one-syllable adjective takes -er (faster). Not: more fast / fastest.",
    "urduExplanation": "موازنے کے لیے \"faster\" آتا ہے۔",
    "baseSentenceKey": "shesthanmeatswimming"
  },
  {
    "id": "grammar-t15-q7",
    "pdfNumber": 357,
    "testNumber": 15,
    "questionNumber": 7,
    "category": "Present continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Don't call me now; I __________ dinner.",
    "options": [
      "am cooking",
      "cook",
      "cooks"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present continuous: am cooking for action happening now. Not: cook / cooks.",
    "urduExplanation": "جاری کام کے لیے \"am cooking\" آتا ہے۔",
    "baseSentenceKey": "dontcallmenowidinner"
  },
  {
    "id": "grammar-t15-q8",
    "pdfNumber": 358,
    "testNumber": 15,
    "questionNumber": 8,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "There are __________ eggs in the basket.",
    "options": [
      "some",
      "any",
      "a"
    ],
    "correctIndex": 0,
    "englishExplanation": "Quantifiers: some in affirmative sentences with countable plural eggs. Not: any / a.",
    "urduExplanation": "مثبت جملے میں \"some\" آتا ہے۔",
    "baseSentenceKey": "thereareeggsinthebasket"
  },
  {
    "id": "grammar-t15-q9",
    "pdfNumber": 359,
    "testNumber": 15,
    "questionNumber": 9,
    "category": "Prepositions of time",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "My birthday is __________ the fifth of May.",
    "options": [
      "at",
      "on",
      "in"
    ],
    "correctIndex": 1,
    "englishExplanation": "Prepositions of time: on for calendar dates. Not: at / in.",
    "urduExplanation": "تاریخ کے ساتھ \"on\" آتا ہے۔",
    "baseSentenceKey": "mybirthdayisthefifthofmay"
  },
  {
    "id": "grammar-t15-q10",
    "pdfNumber": 360,
    "testNumber": 15,
    "questionNumber": 10,
    "category": "Modals of obligation",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "We __________ finish this today; it's urgent.",
    "options": [
      "having to",
      "has to",
      "have to"
    ],
    "correctIndex": 2,
    "englishExplanation": "Modals of obligation: have to for plural subject we. Not: having to / has to.",
    "urduExplanation": "لازمیت کے لیے \"have to\" آتا ہے۔",
    "baseSentenceKey": "wefinishthistodayitsurgent"
  },
  {
    "id": "grammar-t15-q11",
    "pdfNumber": 361,
    "testNumber": 15,
    "questionNumber": 11,
    "category": "Past simple negative",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "They didn't __________ the news.",
    "options": [
      "heard",
      "hearing",
      "hear"
    ],
    "correctIndex": 2,
    "englishExplanation": "Past simple negative: base verb hear after didn't. Not: heard / hearing.",
    "urduExplanation": "\"didn't\" کے بعد فعل کی پہلی شکل \"hear\" آتی ہے۔",
    "baseSentenceKey": "theydidntthenews"
  },
  {
    "id": "grammar-t15-q12",
    "pdfNumber": 362,
    "testNumber": 15,
    "questionNumber": 12,
    "category": "Prepositions of duration",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I've been in this city __________ three weeks.",
    "options": [
      "during",
      "for",
      "since"
    ],
    "correctIndex": 1,
    "englishExplanation": "Duration: for + duration of time (three weeks). Not: during / since.",
    "urduExplanation": "مدت کے لیے \"for\" آتا ہے۔",
    "baseSentenceKey": "ivebeeninthiscitythreeweeks"
  },
  {
    "id": "grammar-t15-q13",
    "pdfNumber": 363,
    "testNumber": 15,
    "questionNumber": 13,
    "category": "First conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If she calls, I __________ her the news.",
    "options": [
      "told",
      "would tell",
      "will tell"
    ],
    "correctIndex": 2,
    "englishExplanation": "First conditional: if + present simple, will + base verb (will tell). Not: told / would tell.",
    "urduExplanation": "پہلی شرط میں \"will tell\" آتا ہے۔",
    "baseSentenceKey": "ifshecallsiherthenews"
  },
  {
    "id": "grammar-t15-q14",
    "pdfNumber": 364,
    "testNumber": 15,
    "questionNumber": 14,
    "category": "Passive voice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The letter __________ yesterday morning.",
    "options": [
      "has delivered",
      "was delivered",
      "delivered"
    ],
    "correctIndex": 1,
    "englishExplanation": "Passive voice: past simple passive was delivered. Not: has delivered / delivered.",
    "urduExplanation": "ماضی کے مجہول کے لیے \"was delivered\" آتا ہے۔",
    "baseSentenceKey": "theletteryesterdaymorning"
  },
  {
    "id": "grammar-t15-q15",
    "pdfNumber": 365,
    "testNumber": 15,
    "questionNumber": 15,
    "category": "Reported commands",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He told me not __________ the door.",
    "options": [
      "opening",
      "to open",
      "open"
    ],
    "correctIndex": 1,
    "englishExplanation": "Reported commands: tell + object + not to-infinitive (not to open). Not: opening / open.",
    "urduExplanation": "منفی ہدایت میں \"not to open\" آتا ہے۔",
    "baseSentenceKey": "hetoldmenotthedoor"
  },
  {
    "id": "grammar-t15-q16",
    "pdfNumber": 366,
    "testNumber": 15,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The soup __________ she made was delicious.",
    "options": [
      "that",
      "who",
      "whose"
    ],
    "correctIndex": 0,
    "englishExplanation": "Relative clauses: that for things (the soup). Not: who / whose.",
    "urduExplanation": "بے جان اشیاء کے لیے \"that\" آتا ہے۔",
    "baseSentenceKey": "thesoupshemadewasdelicious"
  },
  {
    "id": "grammar-t15-q17",
    "pdfNumber": 367,
    "testNumber": 15,
    "questionNumber": 17,
    "category": "Prepositions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He is suspicious __________ strangers.",
    "options": [
      "for",
      "of",
      "from"
    ],
    "correctIndex": 1,
    "englishExplanation": "Prepositions: suspicious of. Not: for / from.",
    "urduExplanation": "\"suspicious of\" درست پریپوزیشن ہے۔",
    "baseSentenceKey": "heissuspiciousstrangers"
  },
  {
    "id": "grammar-t15-q18",
    "pdfNumber": 368,
    "testNumber": 15,
    "questionNumber": 18,
    "category": "Verb patterns",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "We're considering __________ the house.",
    "options": [
      "to sell",
      "sell",
      "selling"
    ],
    "correctIndex": 2,
    "englishExplanation": "Verb patterns: consider + gerund (selling). Not: to sell / sell.",
    "urduExplanation": "\"considering\" کے بعد gerund (\"selling\") آتا ہے۔",
    "baseSentenceKey": "wereconsideringthehouse"
  },
  {
    "id": "grammar-t15-q19",
    "pdfNumber": 369,
    "testNumber": 15,
    "questionNumber": 19,
    "category": "Modals of expectation",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "They __________ be home by now; it's nearly midnight.",
    "options": [
      "need",
      "ought",
      "should"
    ],
    "correctIndex": 2,
    "englishExplanation": "Modals of expectation: should be for probability/expectation by now. Not: need / ought.",
    "urduExplanation": "توقع ظاہر کرنے کے لیے \"should be\" آتا ہے۔",
    "baseSentenceKey": "theybehomebynowitsnearlymidnight"
  },
  {
    "id": "grammar-t15-q20",
    "pdfNumber": 370,
    "testNumber": 15,
    "questionNumber": 20,
    "category": "Past perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He __________ the piano for years before he took lessons.",
    "options": [
      "was playing",
      "has played",
      "had played"
    ],
    "correctIndex": 2,
    "englishExplanation": "Past perfect: had played for continuous/repeated action before past point. Not: was playing / has played.",
    "urduExplanation": "ماضی کے وقت سے قبل جاری رہنے کے لیے Past perfect آتا ہے۔",
    "baseSentenceKey": "hethepianoforyearsbeforehetooklessons"
  },
  {
    "id": "grammar-t15-q21",
    "pdfNumber": 371,
    "testNumber": 15,
    "questionNumber": 21,
    "category": "Third conditional",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I'd have helped you if you __________ me.",
    "options": [
      "would tell",
      "had told",
      "told"
    ],
    "correctIndex": 1,
    "englishExplanation": "Third conditional: if + past perfect (had told), would have + participle. Not: would tell / told.",
    "urduExplanation": "تیسری شرط میں \"had told\" آتا ہے۔",
    "baseSentenceKey": "idhavehelpedyouifyoume"
  },
  {
    "id": "grammar-t15-q22",
    "pdfNumber": 372,
    "testNumber": 15,
    "questionNumber": 22,
    "category": "Inversion",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Only then __________ what had happened.",
    "options": [
      "I realised",
      "did I realise",
      "realised I"
    ],
    "correctIndex": 1,
    "englishExplanation": "Inversion: Only then + auxiliary did I realise. Not: I realised / realised I.",
    "urduExplanation": "\"Only then\" کے بعد سوالیہ ترتیب \"did I realise\" آتی ہے۔",
    "baseSentenceKey": "onlythenwhathadhappened"
  },
  {
    "id": "grammar-t15-q23",
    "pdfNumber": 373,
    "testNumber": 15,
    "questionNumber": 23,
    "category": "Infinitive after ordinals",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "She was the first woman __________ the prize.",
    "options": [
      "to win",
      "won",
      "winning"
    ],
    "correctIndex": 0,
    "englishExplanation": "Infinitive: the first person to win. Not: won / winning.",
    "urduExplanation": "\"the first woman to win\" درست بناوٹ ہے۔",
    "baseSentenceKey": "shewasthefirstwomantheprize"
  },
  {
    "id": "grammar-t15-q24",
    "pdfNumber": 374,
    "testNumber": 15,
    "questionNumber": 24,
    "category": "Participle clauses",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "__________ by the noise, I couldn't sleep.",
    "options": [
      "Disturbed",
      "Disturbing",
      "To disturb"
    ],
    "correctIndex": 0,
    "englishExplanation": "Participle clauses: Disturbed by the noise (passive participle). Not: Disturbing / To disturb.",
    "urduExplanation": "ماضی کے مجہول صلے کے لیے \"Disturbed\" آتا ہے۔",
    "baseSentenceKey": "bythenoiseicouldntsleep"
  },
  {
    "id": "grammar-t15-q25",
    "pdfNumber": 375,
    "testNumber": 15,
    "questionNumber": 25,
    "category": "Concession clauses",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "However hard it __________, we'll finish the match.",
    "options": [
      "rained",
      "will rain",
      "rains"
    ],
    "correctIndex": 2,
    "englishExplanation": "Concession clauses: However hard it rains (present simple for future). Not: rained / will rain.",
    "urduExplanation": "\"However hard\" کے بعد Present simple آتا ہے۔",
    "baseSentenceKey": "howeverharditwellfinishthematch"
  },
  {
    "id": "grammar-t16-q1",
    "pdfNumber": 376,
    "testNumber": 16,
    "questionNumber": 1,
    "category": "Present simple",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "We __________ lunch at one o'clock.",
    "options": [
      "has",
      "having",
      "have"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present simple: plural subject we takes base verb have. Not: has / having.",
    "urduExplanation": "جمع فاعل کے ساتھ \"have\" آتا ہے۔",
    "baseSentenceKey": "welunchatoneoclock"
  },
  {
    "id": "grammar-t16-q2",
    "pdfNumber": 377,
    "testNumber": 16,
    "questionNumber": 2,
    "category": "Present simple questions",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "What __________ she do? - She's a nurse.",
    "options": [
      "is",
      "does",
      "do"
    ],
    "correctIndex": 1,
    "englishExplanation": "Present simple questions: does she do for 3rd person singular. Not: is / do.",
    "urduExplanation": "واحد فاعل کے سوال میں \"does she do\" آتا ہے۔",
    "baseSentenceKey": "whatshedoshesanurse"
  },
  {
    "id": "grammar-t16-q3",
    "pdfNumber": 378,
    "testNumber": 16,
    "questionNumber": 3,
    "category": "Prepositions of place",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Her phone is __________ her bag.",
    "options": [
      "to",
      "at",
      "in"
    ],
    "correctIndex": 2,
    "englishExplanation": "Prepositions of place: in her bag for enclosed containers. Not: to / at.",
    "urduExplanation": "بیگ کے اندر ہونے کے لیے \"in\" آتا ہے۔",
    "baseSentenceKey": "herphoneisherbag"
  },
  {
    "id": "grammar-t16-q4",
    "pdfNumber": 379,
    "testNumber": 16,
    "questionNumber": 4,
    "category": "Question forms",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "__________ you ready? - Yes, I am.",
    "options": [
      "Do",
      "Is",
      "Are"
    ],
    "correctIndex": 2,
    "englishExplanation": "Question forms: Are you ready matching Yes I am. Not: Do / Is.",
    "urduExplanation": "فاعل \"you\" کے سوال کے لیے \"Are\" آتا ہے۔",
    "baseSentenceKey": "youreadyyesiam"
  },
  {
    "id": "grammar-t16-q5",
    "pdfNumber": 380,
    "testNumber": 16,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I __________ the bus to work yesterday.",
    "options": [
      "took",
      "taken",
      "take"
    ],
    "correctIndex": 0,
    "englishExplanation": "Past simple: irregular past took with yesterday. Not: taken / take.",
    "urduExplanation": "ماضی کے لیے \"took\" آتا ہے۔",
    "baseSentenceKey": "ithebustoworkyesterday"
  },
  {
    "id": "grammar-t16-q6",
    "pdfNumber": 381,
    "testNumber": 16,
    "questionNumber": 6,
    "category": "Superlatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "This exam is the __________ of all.",
    "options": [
      "hardest",
      "hard",
      "harder"
    ],
    "correctIndex": 0,
    "englishExplanation": "Superlatives: the hardest of all. Not: hard / harder.",
    "urduExplanation": "سب میں سے موازنے کے لیے \"the hardest\" آتا ہے۔",
    "baseSentenceKey": "thisexamistheofall"
  },
  {
    "id": "grammar-t16-q7",
    "pdfNumber": 382,
    "testNumber": 16,
    "questionNumber": 7,
    "category": "Present continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Wait! I __________ my coat.",
    "options": [
      "get",
      "got",
      "am getting"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present continuous: am getting for immediate action in progress. Not: get / got.",
    "urduExplanation": "اس لمحے جاری کام کے لیے \"am getting\" آتا ہے۔",
    "baseSentenceKey": "waitimycoat"
  },
  {
    "id": "grammar-t16-q8",
    "pdfNumber": 383,
    "testNumber": 16,
    "questionNumber": 8,
    "category": "Modals of ability",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "My mother __________ cook very well.",
    "options": [
      "is",
      "can",
      "cans"
    ],
    "correctIndex": 1,
    "englishExplanation": "Modals: can + base verb for general ability. Not: is / cans.",
    "urduExplanation": "صلاحیت کے لیے \"can\" آتا ہے۔",
    "baseSentenceKey": "mymothercookverywell"
  },
  {
    "id": "grammar-t16-q9",
    "pdfNumber": 384,
    "testNumber": 16,
    "questionNumber": 9,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "We have __________ chairs for all the guests.",
    "options": [
      "enough",
      "much",
      "little"
    ],
    "correctIndex": 0,
    "englishExplanation": "Quantifiers: enough with countable plural nouns. Not: much / little.",
    "urduExplanation": "کافی مقدار کے لیے \"enough\" آتا ہے۔",
    "baseSentenceKey": "wehavechairsforalltheguests"
  },
  {
    "id": "grammar-t16-q10",
    "pdfNumber": 385,
    "testNumber": 16,
    "questionNumber": 10,
    "category": "Prepositions of time",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "My parents got married __________ 1995.",
    "options": [
      "at",
      "in",
      "on"
    ],
    "correctIndex": 1,
    "englishExplanation": "Prepositions of time: in with calendar years. Not: at / on.",
    "urduExplanation": "سال کے ساتھ \"in\" آتا ہے۔",
    "baseSentenceKey": "myparentsgotmarried1995"
  },
  {
    "id": "grammar-t16-q11",
    "pdfNumber": 386,
    "testNumber": 16,
    "questionNumber": 11,
    "category": "Past continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I __________ in the garden when it started to rain.",
    "options": [
      "work",
      "was working",
      "have worked"
    ],
    "correctIndex": 1,
    "englishExplanation": "Past continuous: was working interrupted by started to rain. Not: work / have worked.",
    "urduExplanation": "ماضی کے جاری عمل کے لیے \"was working\" آتا ہے۔",
    "baseSentenceKey": "iinthegardenwhenitstartedtorain"
  },
  {
    "id": "grammar-t16-q12",
    "pdfNumber": 387,
    "testNumber": 16,
    "questionNumber": 12,
    "category": "Present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He __________ to the dentist twice this month.",
    "options": [
      "is",
      "was",
      "has been"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present perfect: has been with this month (unfinished time). Not: is / was.",
    "urduExplanation": "جاری ماہ کے دوروں کے لیے \"has been\" آتا ہے۔",
    "baseSentenceKey": "hetothedentisttwicethismonth"
  },
  {
    "id": "grammar-t16-q13",
    "pdfNumber": 388,
    "testNumber": 16,
    "questionNumber": 13,
    "category": "First conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If you don't wear a coat, you __________ ill.",
    "options": [
      "would get",
      "got",
      "will get"
    ],
    "correctIndex": 2,
    "englishExplanation": "First conditional: if + present, will + base verb (will get). Not: would get / got.",
    "urduExplanation": "پہلی شرط میں \"will get\" آتا ہے۔",
    "baseSentenceKey": "ifyoudontwearacoatyouill"
  },
  {
    "id": "grammar-t16-q14",
    "pdfNumber": 389,
    "testNumber": 16,
    "questionNumber": 14,
    "category": "Passive voice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The bridge __________ by the army last year.",
    "options": [
      "has rebuilt",
      "rebuilt",
      "was rebuilt"
    ],
    "correctIndex": 2,
    "englishExplanation": "Passive voice: was rebuilt with last year. Not: has rebuilt / rebuilt.",
    "urduExplanation": "ماضی کے واحد مجہول کے لیے \"was rebuilt\" آتا ہے۔",
    "baseSentenceKey": "thebridgebythearmylastyear"
  },
  {
    "id": "grammar-t16-q15",
    "pdfNumber": 390,
    "testNumber": 16,
    "questionNumber": 15,
    "category": "Reported speech",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He said that he __________ me his notes the next day.",
    "options": [
      "will lend",
      "would lend",
      "lends"
    ],
    "correctIndex": 1,
    "englishExplanation": "Reported speech: backshift of will lend to would lend. Not: will lend / lends.",
    "urduExplanation": "بالواسطہ کلام میں will کی جگہ \"would\" آتا ہے۔",
    "baseSentenceKey": "hesaidthathemehisnotesthenextday"
  },
  {
    "id": "grammar-t16-q16",
    "pdfNumber": 391,
    "testNumber": 16,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "This is the artist __________ paintings are famous.",
    "options": [
      "who",
      "which",
      "whose"
    ],
    "correctIndex": 2,
    "englishExplanation": "Relative clauses: whose paintings (possessive). Not: who / which.",
    "urduExplanation": "ملکیت کے لیے \"whose\" آتا ہے۔",
    "baseSentenceKey": "thisistheartistpaintingsarefamous"
  },
  {
    "id": "grammar-t16-q17",
    "pdfNumber": 392,
    "testNumber": 16,
    "questionNumber": 17,
    "category": "Prepositional verbs",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "They accused him __________ stealing.",
    "options": [
      "with",
      "for",
      "of"
    ],
    "correctIndex": 2,
    "englishExplanation": "Prepositions: accuse someone of doing something. Not: with / for.",
    "urduExplanation": "\"accused of\" درست اصطلاح ہے۔",
    "baseSentenceKey": "theyaccusedhimstealing"
  },
  {
    "id": "grammar-t16-q18",
    "pdfNumber": 393,
    "testNumber": 16,
    "questionNumber": 18,
    "category": "Verb patterns",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I can't imagine __________ without a phone.",
    "options": [
      "live",
      "to live",
      "living"
    ],
    "correctIndex": 2,
    "englishExplanation": "Verb patterns: imagine + gerund (living). Not: live / to live.",
    "urduExplanation": "\"imagine\" کے بعد gerund (\"living\") آتا ہے۔",
    "baseSentenceKey": "icantimaginewithoutaphone"
  },
  {
    "id": "grammar-t16-q19",
    "pdfNumber": 394,
    "testNumber": 16,
    "questionNumber": 19,
    "category": "Polite permission",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "__________ I come in?",
    "options": [
      "Must",
      "Would",
      "May"
    ],
    "correctIndex": 2,
    "englishExplanation": "Polite permission: May I come in. Not: Must / Would.",
    "urduExplanation": "شائستہ اجازت کے لیے \"May I\" آتا ہے۔",
    "baseSentenceKey": "icomein"
  },
  {
    "id": "grammar-t16-q20",
    "pdfNumber": 395,
    "testNumber": 16,
    "questionNumber": 20,
    "category": "Zero conditional / General fact",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "Whenever it rains, the roof __________.",
    "options": [
      "leaks",
      "will leak",
      "leaked"
    ],
    "correctIndex": 0,
    "englishExplanation": "General facts: Whenever it rains, the roof leaks. Not: will leak / leaked.",
    "urduExplanation": "عام معمول کے لیے Present simple (\"leaks\") آتا ہے۔",
    "baseSentenceKey": "wheneveritrainstheroof"
  },
  {
    "id": "grammar-t16-q21",
    "pdfNumber": 396,
    "testNumber": 16,
    "questionNumber": 21,
    "category": "Mixed conditionals",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "If he had taken the medicine, he __________ better now.",
    "options": [
      "will be",
      "would be",
      "would have been"
    ],
    "correctIndex": 1,
    "englishExplanation": "Mixed conditionals: If he had taken (past), he would be (present result). Not: will be / would have been.",
    "urduExplanation": "مکسڈ کنڈیشنل میں موجودہ نتیجے کے لیے \"would be\" آتا ہے۔",
    "baseSentenceKey": "ifhehadtakenthemedicinehebetternow"
  },
  {
    "id": "grammar-t16-q22",
    "pdfNumber": 397,
    "testNumber": 16,
    "questionNumber": 22,
    "category": "Inversion",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Rarely __________ such a clear sky in the city.",
    "options": [
      "are we see",
      "we see",
      "do we see"
    ],
    "correctIndex": 2,
    "englishExplanation": "Inversion: Rarely + auxiliary + subject (do we see). Not: are we see / we see.",
    "urduExplanation": "منفی لفظ \"Rarely\" کے بعد \"do we see\" آتا ہے۔",
    "baseSentenceKey": "rarelysuchaclearskyinthecity"
  },
  {
    "id": "grammar-t16-q23",
    "pdfNumber": 398,
    "testNumber": 16,
    "questionNumber": 23,
    "category": "Relative clauses",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "The man, __________ car had broken down, asked for help.",
    "options": [
      "who",
      "whose",
      "which"
    ],
    "correctIndex": 1,
    "englishExplanation": "Relative clauses: whose car (possessive relative). Not: who / which.",
    "urduExplanation": "ملکیت کے لیے \"whose\" آتا ہے۔",
    "baseSentenceKey": "themancarhadbrokendownaskedforhelp"
  },
  {
    "id": "grammar-t16-q24",
    "pdfNumber": 399,
    "testNumber": 16,
    "questionNumber": 24,
    "category": "Prepositional verbs",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "She succeeded __________ the exam despite being ill.",
    "options": [
      "in passing",
      "to pass",
      "pass"
    ],
    "correctIndex": 0,
    "englishExplanation": "Prepositional verbs: succeed in doing something (in passing). Not: to pass / pass.",
    "urduExplanation": "\"succeeded in passing\" درست ہے۔",
    "baseSentenceKey": "shesucceededtheexamdespitebeingill"
  },
  {
    "id": "grammar-t16-q25",
    "pdfNumber": 400,
    "testNumber": 16,
    "questionNumber": 25,
    "category": "Inverted third conditional",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Were it not for the traffic yesterday, we __________ on time.",
    "options": [
      "would have arrived",
      "would arrive",
      "had arrived"
    ],
    "correctIndex": 0,
    "englishExplanation": "Inverted third conditional: Were it not for traffic yesterday, we would have arrived. Not: would arrive / had arrived.",
    "urduExplanation": "ماضی کی شرط میں \"would have arrived\" آتا ہے۔",
    "baseSentenceKey": "wereitnotforthetrafficyesterdayweontime"
  },
  {
    "id": "grammar-t17-q1",
    "pdfNumber": 401,
    "testNumber": 17,
    "questionNumber": 1,
    "category": "Present simple",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "My brothers __________ cricket every evening.",
    "options": [
      "play",
      "plays",
      "playing"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present simple: plural subject brothers takes base verb play. Not: plays / playing.",
    "urduExplanation": "جمع فاعل کے ساتھ \"play\" آتا ہے۔",
    "baseSentenceKey": "mybrotherscricketeveryevening"
  },
  {
    "id": "grammar-t17-q2",
    "pdfNumber": 402,
    "testNumber": 17,
    "questionNumber": 2,
    "category": "Question forms",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "How much __________ these apples?",
    "options": [
      "are",
      "do",
      "is"
    ],
    "correctIndex": 0,
    "englishExplanation": "Question forms: How much are these apples (plural noun). Not: do / is.",
    "urduExplanation": "جمع اسم (these apples) کے ساتھ \"are\" آتا ہے۔",
    "baseSentenceKey": "howmuchtheseapples"
  },
  {
    "id": "grammar-t17-q3",
    "pdfNumber": 403,
    "testNumber": 17,
    "questionNumber": 3,
    "category": "Articles",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "She is __________ honest girl.",
    "options": [
      "a",
      "the",
      "an"
    ],
    "correctIndex": 2,
    "englishExplanation": "Articles: an before silent h in honest. Not: a / the.",
    "urduExplanation": "حرف علت کی آواز (honest) سے پہلے \"an\" آتا ہے۔",
    "baseSentenceKey": "sheishonestgirl"
  },
  {
    "id": "grammar-t17-q4",
    "pdfNumber": 404,
    "testNumber": 17,
    "questionNumber": 4,
    "category": "Present continuous",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "It __________ raining today.",
    "options": [
      "don't",
      "not",
      "isn't"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present continuous: isn't raining with singular subject it. Not: don't / not.",
    "urduExplanation": "فاعل \"It\" کے استمراری منفی میں \"isn't raining\" آتا ہے۔",
    "baseSentenceKey": "itrainingtoday"
  },
  {
    "id": "grammar-t17-q5",
    "pdfNumber": 405,
    "testNumber": 17,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "We __________ a test last Monday.",
    "options": [
      "has",
      "have",
      "had"
    ],
    "correctIndex": 2,
    "englishExplanation": "Past simple: had with last Monday. Not: has / have.",
    "urduExplanation": "ماضی کے وقت کے لیے \"had\" آتا ہے۔",
    "baseSentenceKey": "weatestlastmonday"
  },
  {
    "id": "grammar-t17-q6",
    "pdfNumber": 406,
    "testNumber": 17,
    "questionNumber": 6,
    "category": "Superlatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "This is the __________ day of my life.",
    "options": [
      "most happy",
      "happiest",
      "happier"
    ],
    "correctIndex": 1,
    "englishExplanation": "Superlatives: the happiest day of my life. Not: most happy / happier.",
    "urduExplanation": "سپرلیٹو ڈگری \"the happiest\" ہے۔",
    "baseSentenceKey": "thisisthedayofmylife"
  },
  {
    "id": "grammar-t17-q7",
    "pdfNumber": 407,
    "testNumber": 17,
    "questionNumber": 7,
    "category": "Present continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "He is __________ his bag at the moment.",
    "options": [
      "packs",
      "packing",
      "pack"
    ],
    "correctIndex": 1,
    "englishExplanation": "Present continuous: is packing with at the moment. Not: packs / pack.",
    "urduExplanation": "اس لمحے جاری کام کے لیے \"is packing\" آتا ہے۔",
    "baseSentenceKey": "heishisbagatthemoment"
  },
  {
    "id": "grammar-t17-q8",
    "pdfNumber": 408,
    "testNumber": 17,
    "questionNumber": 8,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "We haven't got __________ time to waste.",
    "options": [
      "few",
      "many",
      "much"
    ],
    "correctIndex": 2,
    "englishExplanation": "Quantifiers: much with uncountable time in negative. Not: few / many.",
    "urduExplanation": "غیر معدود اسم \"time\" کے ساتھ \"much\" آتا ہے۔",
    "baseSentenceKey": "wehaventgottimetowaste"
  },
  {
    "id": "grammar-t17-q9",
    "pdfNumber": 409,
    "testNumber": 17,
    "questionNumber": 9,
    "category": "Prepositions of place",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "My house is __________ to the park.",
    "options": [
      "nearly",
      "nearer",
      "near"
    ],
    "correctIndex": 2,
    "englishExplanation": "Prepositions: near to the park (or near). Not: nearly / nearer.",
    "urduExplanation": "قریب ہونے کے لیے \"near\" آتا ہے۔",
    "baseSentenceKey": "myhouseistothepark"
  },
  {
    "id": "grammar-t17-q10",
    "pdfNumber": 410,
    "testNumber": 17,
    "questionNumber": 10,
    "category": "Modals of advice",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "You __________ do that; it's dangerous.",
    "options": [
      "shouldn't",
      "needn't",
      "aren't"
    ],
    "correctIndex": 0,
    "englishExplanation": "Modals: shouldn't for strong advice against doing something dangerous. Not: needn't / aren't.",
    "urduExplanation": "منفی مشورے کے لیے \"shouldn't\" آتا ہے۔",
    "baseSentenceKey": "youdothatitsdangerous"
  },
  {
    "id": "grammar-t17-q11",
    "pdfNumber": 411,
    "testNumber": 17,
    "questionNumber": 11,
    "category": "Present perfect",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I have __________ seen that film.",
    "options": [
      "never",
      "yet",
      "ever"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present perfect: have never seen in affirmative position. Not: yet / ever.",
    "urduExplanation": "کبھی نہ دیکھے ہونے کے لیے \"have never seen\" آتا ہے۔",
    "baseSentenceKey": "ihaveseenthatfilm"
  },
  {
    "id": "grammar-t17-q12",
    "pdfNumber": 412,
    "testNumber": 17,
    "questionNumber": 12,
    "category": "Prepositions of time",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I haven't heard from her __________ March.",
    "options": [
      "for",
      "during",
      "since"
    ],
    "correctIndex": 2,
    "englishExplanation": "Prepositions of time: since + starting point March. Not: for / during.",
    "urduExplanation": "آغاز کے وقت کے ساتھ \"since\" آتا ہے۔",
    "baseSentenceKey": "ihaventheardfromhermarch"
  },
  {
    "id": "grammar-t17-q13",
    "pdfNumber": 413,
    "testNumber": 17,
    "questionNumber": 13,
    "category": "Conditionals with unless",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I won't go unless you __________ with me.",
    "options": [
      "will come",
      "come",
      "came"
    ],
    "correctIndex": 1,
    "englishExplanation": "Conditionals: unless you come with me (present simple for future condition). Not: will come / came.",
    "urduExplanation": "\"unless\" کے بعد Present simple فعل آتا ہے۔",
    "baseSentenceKey": "iwontgounlessyouwithme"
  },
  {
    "id": "grammar-t17-q14",
    "pdfNumber": 414,
    "testNumber": 17,
    "questionNumber": 14,
    "category": "Passive voice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "A lot of rice __________ in Sindh.",
    "options": [
      "grows",
      "growing",
      "is grown"
    ],
    "correctIndex": 2,
    "englishExplanation": "Passive voice: is grown for habitual crop cultivation. Not: grows / growing.",
    "urduExplanation": "مجہول جملے میں \"is grown\" آتا ہے۔",
    "baseSentenceKey": "alotofriceinsindh"
  },
  {
    "id": "grammar-t17-q15",
    "pdfNumber": 415,
    "testNumber": 17,
    "questionNumber": 15,
    "category": "Reported questions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She asked me what I __________ doing.",
    "options": [
      "am",
      "did",
      "was"
    ],
    "correctIndex": 2,
    "englishExplanation": "Reported questions: backshift to was doing. Not: am / did.",
    "urduExplanation": "ماضی کے بالواسطہ سوال میں \"was\" آتا ہے۔",
    "baseSentenceKey": "sheaskedmewhatidoing"
  },
  {
    "id": "grammar-t17-q16",
    "pdfNumber": 416,
    "testNumber": 17,
    "questionNumber": 16,
    "category": "Relative clauses with prepositions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The man to __________ I spoke was rude.",
    "options": [
      "who",
      "whom",
      "which"
    ],
    "correctIndex": 1,
    "englishExplanation": "Relative clauses: to whom I spoke. Not: who / which.",
    "urduExplanation": "حرف جار \"to\" کے بعد \"whom\" آتا ہے۔",
    "baseSentenceKey": "themantoispokewasrude"
  },
  {
    "id": "grammar-t17-q17",
    "pdfNumber": 417,
    "testNumber": 17,
    "questionNumber": 17,
    "category": "Prepositional adjectives",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He is angry __________ losing the match.",
    "options": [
      "to",
      "about",
      "by"
    ],
    "correctIndex": 1,
    "englishExplanation": "Prepositions: angry about something. Not: to / by.",
    "urduExplanation": "کسی بات پر غصے کے لیے \"angry about\" آتا ہے۔",
    "baseSentenceKey": "heisangrylosingthematch"
  },
  {
    "id": "grammar-t17-q18",
    "pdfNumber": 418,
    "testNumber": 17,
    "questionNumber": 18,
    "category": "Verb patterns",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I managed __________ the problem.",
    "options": [
      "to solve",
      "solve",
      "solving"
    ],
    "correctIndex": 0,
    "englishExplanation": "Verb patterns: manage + to-infinitive (to solve). Not: solve / solving.",
    "urduExplanation": "\"manage\" کے بعد \"to-infinitive\" آتا ہے۔",
    "baseSentenceKey": "imanagedtheproblem"
  },
  {
    "id": "grammar-t17-q19",
    "pdfNumber": 419,
    "testNumber": 17,
    "questionNumber": 19,
    "category": "Modals of obligation",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "Visitors __________ report to reception.",
    "options": [
      "may",
      "must",
      "can"
    ],
    "correctIndex": 1,
    "englishExplanation": "Modals of rule/obligation: must report to reception. Not: may / can.",
    "urduExplanation": "سرکاری اصول کے لیے \"must\" آتا ہے۔",
    "baseSentenceKey": "visitorsreporttoreception"
  },
  {
    "id": "grammar-t17-q20",
    "pdfNumber": 420,
    "testNumber": 17,
    "questionNumber": 20,
    "category": "Present perfect continuous",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "Her eyes are red; she __________.",
    "options": [
      "has been crying",
      "is cry",
      "cried"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present perfect continuous: has been crying for visible present evidence. Not: is cry / cried.",
    "urduExplanation": "موجودہ ثبوت کی وجہ کے لیے Present perfect continuous آتا ہے۔",
    "baseSentenceKey": "hereyesareredshe"
  },
  {
    "id": "grammar-t17-q21",
    "pdfNumber": 421,
    "testNumber": 17,
    "questionNumber": 21,
    "category": "Inversion",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Seldom __________ such honesty in politics.",
    "options": [
      "are we find",
      "do we find",
      "we find"
    ],
    "correctIndex": 1,
    "englishExplanation": "Inversion: Seldom + auxiliary + subject (do we find). Not: are we find / we find.",
    "urduExplanation": "\"Seldom\" کے بعد سوالیہ انداز میں \"do we find\" آتا ہے۔",
    "baseSentenceKey": "seldomsuchhonestyinpolitics"
  },
  {
    "id": "grammar-t17-q22",
    "pdfNumber": 422,
    "testNumber": 17,
    "questionNumber": 22,
    "category": "Relative clauses with prepositions",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "He's the person __________ I'm most grateful.",
    "options": [
      "whom to",
      "to whom",
      "which"
    ],
    "correctIndex": 1,
    "englishExplanation": "Prepositional relative: the person to whom I'm grateful. Not: whom to / which.",
    "urduExplanation": "\"to whom\" درست ربط ہے۔",
    "baseSentenceKey": "hesthepersonimmostgrateful"
  },
  {
    "id": "grammar-t17-q23",
    "pdfNumber": 423,
    "testNumber": 17,
    "questionNumber": 23,
    "category": "Prepositional idioms",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Accustomed __________ hard work, she never complained.",
    "options": [
      "to",
      "for",
      "with"
    ],
    "correctIndex": 0,
    "englishExplanation": "Idioms: accustomed to hard work. Not: for / with.",
    "urduExplanation": "\"accustomed to\" درست اصطلاح ہے۔",
    "baseSentenceKey": "accustomedhardworkshenevercomplained"
  },
  {
    "id": "grammar-t17-q24",
    "pdfNumber": 424,
    "testNumber": 17,
    "questionNumber": 24,
    "category": "Inversion with So",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "So __________ the film that we watched it twice.",
    "options": [
      "is good",
      "was good",
      "good was"
    ],
    "correctIndex": 2,
    "englishExplanation": "Inversion with So: So + adjective + was + subject (good was). Not: was good / is good.",
    "urduExplanation": "تاکید میں \"So good was the film\" آتا ہے۔",
    "baseSentenceKey": "sothefilmthatwewatchedittwice"
  },
  {
    "id": "grammar-t17-q25",
    "pdfNumber": 425,
    "testNumber": 17,
    "questionNumber": 25,
    "category": "Deduction about the past/duration",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "She __________ been working here for ages if she knows everything.",
    "options": [
      "must have",
      "can have",
      "must"
    ],
    "correctIndex": 0,
    "englishExplanation": "Modals of deduction: must have been working. Not: can have / must.",
    "urduExplanation": "یقینی ماضی کے لیے \"must have been\" آتا ہے۔",
    "baseSentenceKey": "shebeenworkinghereforagesifsheknowseverything"
  },
  {
    "id": "grammar-t18-q1",
    "pdfNumber": 426,
    "testNumber": 18,
    "questionNumber": 1,
    "category": "Present simple",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "I __________ my homework in the evening.",
    "options": [
      "do",
      "does",
      "doing"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present simple: I do my homework. Not: does / doing.",
    "urduExplanation": "فاعل \"I\" کے ساتھ \"do\" آتا ہے۔",
    "baseSentenceKey": "imyhomeworkintheevening"
  },
  {
    "id": "grammar-t18-q2",
    "pdfNumber": 427,
    "testNumber": 18,
    "questionNumber": 2,
    "category": "Question forms",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "When __________ the shop open?",
    "options": [
      "is",
      "does",
      "do"
    ],
    "correctIndex": 1,
    "englishExplanation": "Question forms: When does the shop open (singular shop). Not: is / do.",
    "urduExplanation": "واحد اسم کے ساتھ سوال میں \"does\" آتا ہے۔",
    "baseSentenceKey": "whentheshopopen"
  },
  {
    "id": "grammar-t18-q3",
    "pdfNumber": 428,
    "testNumber": 18,
    "questionNumber": 3,
    "category": "Possessives",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "This is __________ brother.",
    "options": [
      "she",
      "hers",
      "her"
    ],
    "correctIndex": 2,
    "englishExplanation": "Possessives: her brother before noun. Not: she / hers.",
    "urduExplanation": "ملکیتی صفت \"her\" آتی ہے۔",
    "baseSentenceKey": "thisisbrother"
  },
  {
    "id": "grammar-t18-q4",
    "pdfNumber": 429,
    "testNumber": 18,
    "questionNumber": 4,
    "category": "There is / are",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "There __________ no milk in the fridge.",
    "options": [
      "is",
      "have",
      "are"
    ],
    "correctIndex": 0,
    "englishExplanation": "There is: is with uncountable noun milk. Not: have / are.",
    "urduExplanation": "غیر معدود اسم \"milk\" کے ساتھ \"is\" آتا ہے۔",
    "baseSentenceKey": "therenomilkinthefridge"
  },
  {
    "id": "grammar-t18-q5",
    "pdfNumber": 430,
    "testNumber": 18,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "They __________ a house in 2020.",
    "options": [
      "bought",
      "buys",
      "buy"
    ],
    "correctIndex": 0,
    "englishExplanation": "Past simple: irregular bought in 2020. Not: buys / buy.",
    "urduExplanation": "ماضی کے سال کے لیے \"bought\" آتا ہے۔",
    "baseSentenceKey": "theyahousein2020"
  },
  {
    "id": "grammar-t18-q6",
    "pdfNumber": 431,
    "testNumber": 18,
    "questionNumber": 6,
    "category": "Comparatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "This book is more __________ than that one.",
    "options": [
      "interesting",
      "interest",
      "interested"
    ],
    "correctIndex": 0,
    "englishExplanation": "Comparatives: more interesting than. Not: interest / interested.",
    "urduExplanation": "طویل صفت کے موازنے میں \"more interesting\" آتا ہے۔",
    "baseSentenceKey": "thisbookismorethanthatone"
  },
  {
    "id": "grammar-t18-q7",
    "pdfNumber": 432,
    "testNumber": 18,
    "questionNumber": 7,
    "category": "Present continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Look! It __________ snowing.",
    "options": [
      "does",
      "has",
      "is"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present continuous: Look! It is snowing. Not: does / has.",
    "urduExplanation": "اس وقت ہونے والے عمل کے لیے \"is snowing\" آتا ہے۔",
    "baseSentenceKey": "lookitsnowing"
  },
  {
    "id": "grammar-t18-q8",
    "pdfNumber": 433,
    "testNumber": 18,
    "questionNumber": 8,
    "category": "Collocations",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Can you __________ me a favour?",
    "options": [
      "make",
      "do",
      "have"
    ],
    "correctIndex": 1,
    "englishExplanation": "Collocations: do me a favour. Not: make / have.",
    "urduExplanation": "\"do me a favour\" درست اصطلاح ہے۔",
    "baseSentenceKey": "canyoumeafavour"
  },
  {
    "id": "grammar-t18-q9",
    "pdfNumber": 434,
    "testNumber": 18,
    "questionNumber": 9,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "We need __________ butter for the cake.",
    "options": [
      "any",
      "many",
      "some"
    ],
    "correctIndex": 2,
    "englishExplanation": "Quantifiers: some with uncountable butter in affirmative. Not: any / many.",
    "urduExplanation": "مثبت جملے میں \"some\" آتا ہے۔",
    "baseSentenceKey": "weneedbutterforthecake"
  },
  {
    "id": "grammar-t18-q10",
    "pdfNumber": 435,
    "testNumber": 18,
    "questionNumber": 10,
    "category": "Prepositions of manner",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Let's go __________ foot.",
    "options": [
      "with",
      "by",
      "on"
    ],
    "correctIndex": 2,
    "englishExplanation": "Prepositions: on foot (idiomatic). Not: with / by.",
    "urduExplanation": "پیدل چلنے کے لیے \"on foot\" آتا ہے۔",
    "baseSentenceKey": "letsgofoot"
  },
  {
    "id": "grammar-t18-q11",
    "pdfNumber": 436,
    "testNumber": 18,
    "questionNumber": 11,
    "category": "Modals of ability",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "He __________ speak Arabic, but he's learning.",
    "options": [
      "can't",
      "isn't",
      "doesn't can"
    ],
    "correctIndex": 0,
    "englishExplanation": "Modals: can't speak Arabic. Not: isn't / doesn't can.",
    "urduExplanation": "استطاعت کی نفی کے لیے \"can't\" آتا ہے۔",
    "baseSentenceKey": "hespeakarabicbutheslearning"
  },
  {
    "id": "grammar-t18-q12",
    "pdfNumber": 437,
    "testNumber": 18,
    "questionNumber": 12,
    "category": "Present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I __________ my phone; can I use yours?",
    "options": [
      "am forgetting",
      "forget",
      "have forgotten"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present perfect: have forgotten for present consequence. Not: am forgetting / forget.",
    "urduExplanation": "موجودہ نتیجے کے لیے \"have forgotten\" آتا ہے۔",
    "baseSentenceKey": "imyphonecaniuseyours"
  },
  {
    "id": "grammar-t18-q13",
    "pdfNumber": 438,
    "testNumber": 18,
    "questionNumber": 13,
    "category": "First conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If the weather is nice, we __________ a picnic.",
    "options": [
      "had",
      "will have",
      "would have"
    ],
    "correctIndex": 1,
    "englishExplanation": "First conditional: if + present, will + base verb (will have). Not: had / would have.",
    "urduExplanation": "پہلی شرط میں \"will have\" آتا ہے۔",
    "baseSentenceKey": "iftheweatherisniceweapicnic"
  },
  {
    "id": "grammar-t18-q14",
    "pdfNumber": 439,
    "testNumber": 18,
    "questionNumber": 14,
    "category": "Passive voice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The cars __________ at the moment.",
    "options": [
      "are washed",
      "are being washed",
      "washed"
    ],
    "correctIndex": 1,
    "englishExplanation": "Passive voice: are being washed for action in progress at the moment. Not: are washed / washed.",
    "urduExplanation": "اس وقت جاری مجہول کے لیے \"are being washed\" آتا ہے۔",
    "baseSentenceKey": "thecarsatthemoment"
  },
  {
    "id": "grammar-t18-q15",
    "pdfNumber": 440,
    "testNumber": 18,
    "questionNumber": 15,
    "category": "Reported speech",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She asked if I __________ swim.",
    "options": [
      "was",
      "could",
      "can"
    ],
    "correctIndex": 1,
    "englishExplanation": "Reported speech: backshift of can swim to could swim. Not: was / can.",
    "urduExplanation": "بالواسطہ کلام میں can کا ماضی \"could\" آتا ہے۔",
    "baseSentenceKey": "sheaskedifiswim"
  },
  {
    "id": "grammar-t18-q16",
    "pdfNumber": 441,
    "testNumber": 18,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "Where's the book __________ I lent you?",
    "options": [
      "that",
      "whose",
      "who"
    ],
    "correctIndex": 0,
    "englishExplanation": "Relative clauses: that for things (the book). Not: whose / who.",
    "urduExplanation": "کتاب کے لیے موصولی ضمیر \"that\" آتا ہے۔",
    "baseSentenceKey": "wheresthebookilentyou"
  },
  {
    "id": "grammar-t18-q17",
    "pdfNumber": 442,
    "testNumber": 18,
    "questionNumber": 17,
    "category": "Prepositions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She's engaged __________ a lawyer.",
    "options": [
      "by",
      "to",
      "with"
    ],
    "correctIndex": 1,
    "englishExplanation": "Prepositions: engaged to someone. Not: by / with.",
    "urduExplanation": "\"engaged to\" درست پریپوزیشن ہے۔",
    "baseSentenceKey": "shesengagedalawyer"
  },
  {
    "id": "grammar-t18-q18",
    "pdfNumber": 443,
    "testNumber": 18,
    "questionNumber": 18,
    "category": "Preposition + gerund",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I'm thinking about __________ abroad.",
    "options": [
      "studying",
      "study",
      "to study"
    ],
    "correctIndex": 0,
    "englishExplanation": "Preposition + gerund: thinking about studying abroad. Not: study / to study.",
    "urduExplanation": "حرف جار کے بعد gerund (\"studying\") آتا ہے۔",
    "baseSentenceKey": "imthinkingaboutabroad"
  },
  {
    "id": "grammar-t18-q19",
    "pdfNumber": 444,
    "testNumber": 18,
    "questionNumber": 19,
    "category": "Past ability",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He __________ run fast when he was young.",
    "options": [
      "may",
      "could",
      "can"
    ],
    "correctIndex": 1,
    "englishExplanation": "Past ability: could run fast when he was young. Not: may / can.",
    "urduExplanation": "ماضی کی عمومی صلاحیت کے لیے \"could\" آتا ہے۔",
    "baseSentenceKey": "herunfastwhenhewasyoung"
  },
  {
    "id": "grammar-t18-q20",
    "pdfNumber": 445,
    "testNumber": 18,
    "questionNumber": 20,
    "category": "Present perfect continuous",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I __________ him all morning, but he doesn't answer.",
    "options": [
      "am calling",
      "have been calling",
      "called"
    ],
    "correctIndex": 1,
    "englishExplanation": "Present perfect continuous: have been calling with all morning. Not: am calling / called.",
    "urduExplanation": "صبح سے جاری عمل کے لیے Present perfect continuous آتا ہے۔",
    "baseSentenceKey": "ihimallmorningbuthedoesntanswer"
  },
  {
    "id": "grammar-t18-q21",
    "pdfNumber": 446,
    "testNumber": 18,
    "questionNumber": 21,
    "category": "Preferences with would rather",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "He'd rather __________ than apologise.",
    "options": [
      "resigning",
      "resign",
      "to resign"
    ],
    "correctIndex": 1,
    "englishExplanation": "Preferences: would rather + base verb (resign). Not: resigning / to resign.",
    "urduExplanation": "\"would rather\" کے بعد بیس فارم \"resign\" آتی ہے۔",
    "baseSentenceKey": "hedratherthanapologise"
  },
  {
    "id": "grammar-t18-q22",
    "pdfNumber": 447,
    "testNumber": 18,
    "questionNumber": 22,
    "category": "Inversion of place",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Beside the lake __________ an old cottage.",
    "options": [
      "was stand",
      "stand",
      "stood"
    ],
    "correctIndex": 2,
    "englishExplanation": "Inversion of place: Beside the lake stood an old cottage. Not: was stand / stand.",
    "urduExplanation": "جگہ کی تاکید میں Inversion کے ساتھ \"stood\" آتا ہے۔",
    "baseSentenceKey": "besidethelakeanoldcottage"
  },
  {
    "id": "grammar-t18-q23",
    "pdfNumber": 448,
    "testNumber": 18,
    "questionNumber": 23,
    "category": "Prepositional phrases",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I'm in favour __________ the new plan.",
    "options": [
      "with",
      "of",
      "for to"
    ],
    "correctIndex": 1,
    "englishExplanation": "Prepositional phrases: in favour of. Not: with / for to.",
    "urduExplanation": "\"in favour of\" درست مرکب ہے۔",
    "baseSentenceKey": "iminfavourthenewplan"
  },
  {
    "id": "grammar-t18-q24",
    "pdfNumber": 449,
    "testNumber": 18,
    "questionNumber": 24,
    "category": "Participle clauses",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Not __________ the answer, he guessed.",
    "options": [
      "knowed",
      "knowing",
      "to know"
    ],
    "correctIndex": 1,
    "englishExplanation": "Participle clauses: Not knowing the answer (present participle). Not: knowed / to know.",
    "urduExplanation": "وجہ بتانے والے صلے میں \"Not knowing\" آتا ہے۔",
    "baseSentenceKey": "nottheanswerheguessed"
  },
  {
    "id": "grammar-t18-q25",
    "pdfNumber": 450,
    "testNumber": 18,
    "questionNumber": 25,
    "category": "Concession clauses",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "However much I __________ it, I can't afford it.",
    "options": [
      "will want",
      "want",
      "wanted"
    ],
    "correctIndex": 1,
    "englishExplanation": "Concession: However much I want it (present simple). Not: will want / wanted.",
    "urduExplanation": "\"However much\" کے ساتھ Present simple (\"want\") آتا ہے۔",
    "baseSentenceKey": "howevermuchiiticantaffordit"
  },
  {
    "id": "grammar-t19-q1",
    "pdfNumber": 451,
    "testNumber": 19,
    "questionNumber": 1,
    "category": "Verb be",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "My dog __________ in the garden.",
    "options": [
      "am",
      "is",
      "are"
    ],
    "correctIndex": 1,
    "englishExplanation": "Verb be: singular subject My dog takes is. Not: am / are.",
    "urduExplanation": "واحد فاعل کے ساتھ \"is\" آتا ہے۔",
    "baseSentenceKey": "mydoginthegarden"
  },
  {
    "id": "grammar-t19-q2",
    "pdfNumber": 452,
    "testNumber": 19,
    "questionNumber": 2,
    "category": "Question words",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "__________ is the best way to get to the airport?",
    "options": [
      "Who",
      "What",
      "Whose"
    ],
    "correctIndex": 1,
    "englishExplanation": "Question words: What is the best way. Not: Who / Whose.",
    "urduExplanation": "طریقہ کار کے لیے \"What\" آتا ہے۔",
    "baseSentenceKey": "isthebestwaytogettotheairport"
  },
  {
    "id": "grammar-t19-q3",
    "pdfNumber": 453,
    "testNumber": 19,
    "questionNumber": 3,
    "category": "Present simple negative",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "I __________ not like spicy food.",
    "options": [
      "am",
      "does",
      "do"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present simple negative: I do not like. Not: am / does.",
    "urduExplanation": "فاعل \"I\" کے منفی میں \"do not\" آتا ہے۔",
    "baseSentenceKey": "inotlikespicyfood"
  },
  {
    "id": "grammar-t19-q4",
    "pdfNumber": 454,
    "testNumber": 19,
    "questionNumber": 4,
    "category": "Past passive question",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Where __________ you born?",
    "options": [
      "are",
      "were",
      "was"
    ],
    "correctIndex": 1,
    "englishExplanation": "Past passive question: Where were you born. Not: are / was.",
    "urduExplanation": "\"you\" کے ساتھ \"were born\" آتا ہے۔",
    "baseSentenceKey": "whereyouborn"
  },
  {
    "id": "grammar-t19-q5",
    "pdfNumber": 455,
    "testNumber": 19,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I __________ tired after the match.",
    "options": [
      "were",
      "was",
      "am"
    ],
    "correctIndex": 1,
    "englishExplanation": "Past simple: I was tired after the match. Not: were / am.",
    "urduExplanation": "ماضی کے لیے \"was\" آتا ہے۔",
    "baseSentenceKey": "itiredafterthematch"
  },
  {
    "id": "grammar-t19-q6",
    "pdfNumber": 456,
    "testNumber": 19,
    "questionNumber": 6,
    "category": "Superlatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She is the __________ of the three sisters.",
    "options": [
      "younger",
      "youngest",
      "young"
    ],
    "correctIndex": 1,
    "englishExplanation": "Superlatives: the youngest of the three sisters. Not: younger / young.",
    "urduExplanation": "تین بہنوں میں موازنے کے لیے سپرلیٹو \"youngest\" آتا ہے۔",
    "baseSentenceKey": "sheistheofthethreesisters"
  },
  {
    "id": "grammar-t19-q7",
    "pdfNumber": 457,
    "testNumber": 19,
    "questionNumber": 7,
    "category": "Modals of possibility",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "It __________ rain tonight; take an umbrella.",
    "options": [
      "mights",
      "is",
      "might"
    ],
    "correctIndex": 2,
    "englishExplanation": "Modals: It might rain tonight. Not: mights / is.",
    "urduExplanation": "امکان کے لیے \"might\" آتا ہے۔",
    "baseSentenceKey": "itraintonighttakeanumbrella"
  },
  {
    "id": "grammar-t19-q8",
    "pdfNumber": 458,
    "testNumber": 19,
    "questionNumber": 8,
    "category": "Present perfect",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I haven't __________ breakfast yet.",
    "options": [
      "having",
      "had",
      "have"
    ],
    "correctIndex": 1,
    "englishExplanation": "Present perfect: haven't had with yet. Not: having / have.",
    "urduExplanation": "ماضی بعید کے مجہول/منفی میں \"had\" آتا ہے۔",
    "baseSentenceKey": "ihaventbreakfastyet"
  },
  {
    "id": "grammar-t19-q9",
    "pdfNumber": 459,
    "testNumber": 19,
    "questionNumber": 9,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "There's __________ juice in the glass.",
    "options": [
      "a little",
      "a few",
      "many"
    ],
    "correctIndex": 0,
    "englishExplanation": "Quantifiers: a little with uncountable noun juice. Not: a few / many.",
    "urduExplanation": "غیر معدود اسم کے لیے \"a little\" آتا ہے۔",
    "baseSentenceKey": "theresjuiceintheglass"
  },
  {
    "id": "grammar-t19-q10",
    "pdfNumber": 460,
    "testNumber": 19,
    "questionNumber": 10,
    "category": "Linkers of cause",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "He went to bed __________ he was tired.",
    "options": [
      "but",
      "so",
      "because"
    ],
    "correctIndex": 2,
    "englishExplanation": "Linkers: because introduces the reason he was tired. Not: but / so.",
    "urduExplanation": "وجہ بتانے کے لیے \"because\" آتا ہے۔",
    "baseSentenceKey": "hewenttobedhewastired"
  },
  {
    "id": "grammar-t19-q11",
    "pdfNumber": 461,
    "testNumber": 19,
    "questionNumber": 11,
    "category": "Time clauses",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I'll call you __________ I arrive.",
    "options": [
      "since",
      "when",
      "during"
    ],
    "correctIndex": 1,
    "englishExplanation": "Time clauses: when I arrive. Not: since / during.",
    "urduExplanation": "وقت کے رابطے کے لیے \"when\" آتا ہے۔",
    "baseSentenceKey": "illcallyouiarrive"
  },
  {
    "id": "grammar-t19-q12",
    "pdfNumber": 462,
    "testNumber": 19,
    "questionNumber": 12,
    "category": "Present perfect continuous",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She __________ English for six years.",
    "options": [
      "has been studying",
      "is studying",
      "studies"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present perfect continuous: has been studying for six years. Not: is studying / studies.",
    "urduExplanation": "مدت سے جاری تعلیم کے لیے Present perfect continuous آتا ہے۔",
    "baseSentenceKey": "sheenglishforsixyears"
  },
  {
    "id": "grammar-t19-q13",
    "pdfNumber": 463,
    "testNumber": 19,
    "questionNumber": 13,
    "category": "Second conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I would take the job if they __________ me more money.",
    "options": [
      "offered",
      "offer",
      "will offer"
    ],
    "correctIndex": 0,
    "englishExplanation": "Second conditional: if + past simple (offered), would + base verb. Not: offer / will offer.",
    "urduExplanation": "دوسری شرط کے if-clause میں Past simple (\"offered\") آتا ہے۔",
    "baseSentenceKey": "iwouldtakethejobiftheymemoremoney"
  },
  {
    "id": "grammar-t19-q14",
    "pdfNumber": 464,
    "testNumber": 19,
    "questionNumber": 14,
    "category": "Passive voice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "This song __________ by millions of people.",
    "options": [
      "has been heard",
      "has heard",
      "is hearing"
    ],
    "correctIndex": 0,
    "englishExplanation": "Passive voice: has been heard by millions. Not: has heard / is hearing.",
    "urduExplanation": "مجہول جملے میں \"has been heard\" آتا ہے۔",
    "baseSentenceKey": "thissongbymillionsofpeople"
  },
  {
    "id": "grammar-t19-q15",
    "pdfNumber": 465,
    "testNumber": 19,
    "questionNumber": 15,
    "category": "Reported speech",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He asked me how long I __________ there.",
    "options": [
      "have lived",
      "live",
      "had lived"
    ],
    "correctIndex": 2,
    "englishExplanation": "Reported speech: backshift to past perfect had lived. Not: have lived / live.",
    "urduExplanation": "بالواسطہ کلام میں Past perfect (\"had lived\") آتا ہے۔",
    "baseSentenceKey": "heaskedmehowlongithere"
  },
  {
    "id": "grammar-t19-q16",
    "pdfNumber": 466,
    "testNumber": 19,
    "questionNumber": 16,
    "category": "Relative adverbs",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The day __________ we met was rainy.",
    "options": [
      "when",
      "which",
      "who"
    ],
    "correctIndex": 0,
    "englishExplanation": "Relative adverbs: The day when we met. Not: which / who.",
    "urduExplanation": "وقت کے لیے \"when\" آتا ہے۔",
    "baseSentenceKey": "thedaywemetwasrainy"
  },
  {
    "id": "grammar-t19-q17",
    "pdfNumber": 467,
    "testNumber": 19,
    "questionNumber": 17,
    "category": "Prepositions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He is addicted __________ video games.",
    "options": [
      "to",
      "with",
      "for"
    ],
    "correctIndex": 0,
    "englishExplanation": "Prepositions: addicted to something. Not: with / for.",
    "urduExplanation": "\"addicted to\" درست پریپوزیشن ہے۔",
    "baseSentenceKey": "heisaddictedvideogames"
  },
  {
    "id": "grammar-t19-q18",
    "pdfNumber": 468,
    "testNumber": 19,
    "questionNumber": 18,
    "category": "Verb patterns",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I'd like __________ you something.",
    "options": [
      "show",
      "to show",
      "showing"
    ],
    "correctIndex": 1,
    "englishExplanation": "Verb patterns: would like + to-infinitive (to show). Not: show / showing.",
    "urduExplanation": "\"would like\" کے بعد \"to show\" آتا ہے۔",
    "baseSentenceKey": "idlikeyousomething"
  },
  {
    "id": "grammar-t19-q19",
    "pdfNumber": 469,
    "testNumber": 19,
    "questionNumber": 19,
    "category": "Modals of possibility",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "It __________ be cold tonight; check the forecast.",
    "options": [
      "could",
      "needn't",
      "mustn't"
    ],
    "correctIndex": 0,
    "englishExplanation": "Modals: It could be cold tonight. Not: needn't / mustn't.",
    "urduExplanation": "امکان کے لیے \"could\" آتا ہے۔",
    "baseSentenceKey": "itbecoldtonightchecktheforecast"
  },
  {
    "id": "grammar-t19-q20",
    "pdfNumber": 470,
    "testNumber": 19,
    "questionNumber": 20,
    "category": "Past perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He __________ all his money by the time he was thirty.",
    "options": [
      "was losing",
      "had lost",
      "has lost"
    ],
    "correctIndex": 1,
    "englishExplanation": "Past perfect: had lost with by the time he was thirty. Not: was losing / has lost.",
    "urduExplanation": "ماضی کی معین حد سے قبل کے لیے Past perfect آتا ہے۔",
    "baseSentenceKey": "heallhismoneybythetimehewasthirty"
  },
  {
    "id": "grammar-t19-q21",
    "pdfNumber": 471,
    "testNumber": 19,
    "questionNumber": 21,
    "category": "Inverted second conditional",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Were I you, I __________ twice.",
    "options": [
      "thought",
      "would think",
      "will think"
    ],
    "correctIndex": 1,
    "englishExplanation": "Inverted conditional: Were I you, I would think twice. Not: thought / will think.",
    "urduExplanation": "دوسری شرط کے الٹاؤ میں \"would think\" آتا ہے۔",
    "baseSentenceKey": "wereiyouitwice"
  },
  {
    "id": "grammar-t19-q22",
    "pdfNumber": 472,
    "testNumber": 19,
    "questionNumber": 22,
    "category": "Inversion",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Only after the show ended __________ the audience applaud.",
    "options": [
      "did",
      "was",
      "does"
    ],
    "correctIndex": 0,
    "englishExplanation": "Inversion: Only after the show ended did the audience applaud. Not: was / does.",
    "urduExplanation": "\"Only after\" کے بعد سوالیہ انداز میں \"did\" آتا ہے۔",
    "baseSentenceKey": "onlyaftertheshowendedtheaudienceapplaud"
  },
  {
    "id": "grammar-t19-q23",
    "pdfNumber": 473,
    "testNumber": 19,
    "questionNumber": 23,
    "category": "Structures with rather than",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Rather than __________ at home, he went out.",
    "options": [
      "to stay",
      "staying",
      "stay"
    ],
    "correctIndex": 2,
    "englishExplanation": "Structures: Rather than stay at home, he went out (bare infinitive). Not: to stay / staying.",
    "urduExplanation": "\"Rather than\" کے بعد بغیر to کے بیس فارم \"stay\" آتی ہے۔",
    "baseSentenceKey": "ratherthanathomehewentout"
  },
  {
    "id": "grammar-t19-q24",
    "pdfNumber": 474,
    "testNumber": 19,
    "questionNumber": 24,
    "category": "Passive causative",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I was made __________ the form again.",
    "options": [
      "to fill in",
      "fill in",
      "filling in"
    ],
    "correctIndex": 0,
    "englishExplanation": "Passive: was made + to-infinitive (to fill in). Not: fill in / filling in.",
    "urduExplanation": "make کے پیسو میں \"was made to fill in\" آتا ہے۔",
    "baseSentenceKey": "iwasmadetheformagain"
  },
  {
    "id": "grammar-t19-q25",
    "pdfNumber": 475,
    "testNumber": 19,
    "questionNumber": 25,
    "category": "Preposition + perfect passive participle",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Despite __________ warned, he went ahead.",
    "options": [
      "having been",
      "to be",
      "be"
    ],
    "correctIndex": 0,
    "englishExplanation": "Preposition: Despite having been warned (passive gerund). Not: to be / be.",
    "urduExplanation": "\"Despite\" کے بعد \"having been warned\" آتا ہے۔",
    "baseSentenceKey": "despitewarnedhewentahead"
  },
  {
    "id": "grammar-t20-q1",
    "pdfNumber": 476,
    "testNumber": 20,
    "questionNumber": 1,
    "category": "Verb be",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "My neighbours __________ very friendly.",
    "options": [
      "is",
      "are",
      "am"
    ],
    "correctIndex": 1,
    "englishExplanation": "Verb be: plural subject My neighbours takes are. Not: is / am.",
    "urduExplanation": "جمع فاعل کے ساتھ \"are\" آتا ہے۔",
    "baseSentenceKey": "myneighboursveryfriendly"
  },
  {
    "id": "grammar-t20-q2",
    "pdfNumber": 477,
    "testNumber": 20,
    "questionNumber": 2,
    "category": "Articles",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Can I have __________ sandwich, please?",
    "options": [
      "an",
      "some",
      "a"
    ],
    "correctIndex": 2,
    "englishExplanation": "Articles: a before consonant sound sandwich. Not: an / some.",
    "urduExplanation": "ایک چیز کے لیے \"a sandwich\" آتا ہے۔",
    "baseSentenceKey": "canihavesandwichplease"
  },
  {
    "id": "grammar-t20-q3",
    "pdfNumber": 478,
    "testNumber": 20,
    "questionNumber": 3,
    "category": "Present simple negative",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "She doesn't __________ any pets.",
    "options": [
      "has",
      "have",
      "having"
    ],
    "correctIndex": 1,
    "englishExplanation": "Present simple negative: doesn't have (base verb after auxiliary). Not: has / having.",
    "urduExplanation": "\"doesn't\" کے بعد بیس فارم \"have\" آتی ہے۔",
    "baseSentenceKey": "shedoesntanypets"
  },
  {
    "id": "grammar-t20-q4",
    "pdfNumber": 479,
    "testNumber": 20,
    "questionNumber": 4,
    "category": "Question forms",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "What colour __________ your car?",
    "options": [
      "does",
      "are",
      "is"
    ],
    "correctIndex": 2,
    "englishExplanation": "Question forms: What colour is your car. Not: does / are.",
    "urduExplanation": "رنگ کے سوال میں \"is\" آتا ہے۔",
    "baseSentenceKey": "whatcolouryourcar"
  },
  {
    "id": "grammar-t20-q5",
    "pdfNumber": 480,
    "testNumber": 20,
    "questionNumber": 5,
    "category": "Past continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "They __________ in the park when I saw them.",
    "options": [
      "were running",
      "run",
      "ran"
    ],
    "correctIndex": 0,
    "englishExplanation": "Past continuous: were running when I saw them. Not: run / ran.",
    "urduExplanation": "ماضی کے جاری عمل کے لیے \"were running\" آتا ہے۔",
    "baseSentenceKey": "theyintheparkwhenisawthem"
  },
  {
    "id": "grammar-t20-q6",
    "pdfNumber": 481,
    "testNumber": 20,
    "questionNumber": 6,
    "category": "Comparatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "My bag is __________ than yours.",
    "options": [
      "heavier",
      "more heavy",
      "heaviest"
    ],
    "correctIndex": 0,
    "englishExplanation": "Comparatives: heavier than. Not: more heavy / heaviest.",
    "urduExplanation": "موازنے کے لیے \"heavier\" آتا ہے۔",
    "baseSentenceKey": "mybagisthanyours"
  },
  {
    "id": "grammar-t20-q7",
    "pdfNumber": 482,
    "testNumber": 20,
    "questionNumber": 7,
    "category": "Future plans",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I __________ to Paris next week.",
    "options": [
      "am flying",
      "fly",
      "flew"
    ],
    "correctIndex": 0,
    "englishExplanation": "Future arrangements: am flying to Paris next week. Not: fly / flew.",
    "urduExplanation": "طے شدہ مستقبل کے منصوبے کے لیے \"am flying\" آتا ہے۔",
    "baseSentenceKey": "itoparisnextweek"
  },
  {
    "id": "grammar-t20-q8",
    "pdfNumber": 483,
    "testNumber": 20,
    "questionNumber": 8,
    "category": "There is / are",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "There __________ a lot of cars on the road.",
    "options": [
      "are",
      "has",
      "is"
    ],
    "correctIndex": 0,
    "englishExplanation": "There is / are: are with plural a lot of cars. Not: has / is.",
    "urduExplanation": "گاڑیوں کی کثرت کے لیے \"There are\" آتا ہے۔",
    "baseSentenceKey": "therealotofcarsontheroad"
  },
  {
    "id": "grammar-t20-q9",
    "pdfNumber": 484,
    "testNumber": 20,
    "questionNumber": 9,
    "category": "Adverbs of degree",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "He speaks English __________ well.",
    "options": [
      "very",
      "much",
      "too"
    ],
    "correctIndex": 0,
    "englishExplanation": "Adverbs of degree: very well. Not: much / too.",
    "urduExplanation": "تعریف کے لیے \"very well\" آتا ہے۔",
    "baseSentenceKey": "hespeaksenglishwell"
  },
  {
    "id": "grammar-t20-q10",
    "pdfNumber": 485,
    "testNumber": 20,
    "questionNumber": 10,
    "category": "Prepositions of place",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She sat __________ me at dinner.",
    "options": [
      "near to",
      "next",
      "next to"
    ],
    "correctIndex": 2,
    "englishExplanation": "Prepositions: next to me. Not: near to / next.",
    "urduExplanation": "\"next to me\" درست پریپوزیشن ہے۔",
    "baseSentenceKey": "shesatmeatdinner"
  },
  {
    "id": "grammar-t20-q11",
    "pdfNumber": 486,
    "testNumber": 20,
    "questionNumber": 11,
    "category": "Ordinals",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Is this your __________ time in Lahore?",
    "options": [
      "once",
      "one",
      "first"
    ],
    "correctIndex": 2,
    "englishExplanation": "Ordinals: first time in Lahore. Not: once / one.",
    "urduExplanation": "پہلی بار کے لیے \"first time\" آتا ہے۔",
    "baseSentenceKey": "isthisyourtimeinlahore"
  },
  {
    "id": "grammar-t20-q12",
    "pdfNumber": 487,
    "testNumber": 20,
    "questionNumber": 12,
    "category": "Present perfect with ordinals",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "This is the first time she __________ abroad.",
    "options": [
      "travelled",
      "has travelled",
      "travels"
    ],
    "correctIndex": 1,
    "englishExplanation": "Present perfect: This is the first time she has travelled. Not: travelled / travels.",
    "urduExplanation": "\"the first time\" کے ساتھ Present perfect آتا ہے۔",
    "baseSentenceKey": "thisisthefirsttimesheabroad"
  },
  {
    "id": "grammar-t20-q13",
    "pdfNumber": 488,
    "testNumber": 20,
    "questionNumber": 13,
    "category": "First conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If you drop it, it __________.",
    "options": [
      "would break",
      "broke",
      "will break"
    ],
    "correctIndex": 2,
    "englishExplanation": "First conditional: if + present, will + base verb (will break). Not: would break / broke.",
    "urduExplanation": "پہلی شرط میں \"will break\" آتا ہے۔",
    "baseSentenceKey": "ifyoudropitit"
  },
  {
    "id": "grammar-t20-q14",
    "pdfNumber": 489,
    "testNumber": 20,
    "questionNumber": 14,
    "category": "Passive voice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The paintings __________ in the museum.",
    "options": [
      "display",
      "are displaying",
      "are displayed"
    ],
    "correctIndex": 2,
    "englishExplanation": "Passive voice: are displayed in the museum. Not: display / are displaying.",
    "urduExplanation": "عجائب گھر میں آویزاں ہونے کے لیے \"are displayed\" آتا ہے۔",
    "baseSentenceKey": "thepaintingsinthemuseum"
  },
  {
    "id": "grammar-t20-q15",
    "pdfNumber": 490,
    "testNumber": 20,
    "questionNumber": 15,
    "category": "Reported commands",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He told us __________ to him.",
    "options": [
      "not talking",
      "don't talk",
      "not to talk"
    ],
    "correctIndex": 2,
    "englishExplanation": "Reported commands: told us not to talk. Not: not talking / don't talk.",
    "urduExplanation": "منفی حکم میں \"not to talk\" آتا ہے۔",
    "baseSentenceKey": "hetoldustohim"
  },
  {
    "id": "grammar-t20-q16",
    "pdfNumber": 491,
    "testNumber": 20,
    "questionNumber": 16,
    "category": "Relative clauses with prepositions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I don't know the woman __________ you're talking about.",
    "options": [
      "whose",
      "who",
      "whom"
    ],
    "correctIndex": 2,
    "englishExplanation": "Relative clauses: the woman whom you're talking about. Not: whose / who.",
    "urduExplanation": "مفعولی حالت میں \"whom\" آتا ہے۔",
    "baseSentenceKey": "idontknowthewomanyouretalkingabout"
  },
  {
    "id": "grammar-t20-q17",
    "pdfNumber": 492,
    "testNumber": 20,
    "questionNumber": 17,
    "category": "Prepositions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I'm grateful __________ your help.",
    "options": [
      "of",
      "for",
      "to"
    ],
    "correctIndex": 1,
    "englishExplanation": "Prepositions: grateful for your help. Not: of / to.",
    "urduExplanation": "\"grateful for\" درست پریپوزیشن ہے۔",
    "baseSentenceKey": "imgratefulyourhelp"
  },
  {
    "id": "grammar-t20-q18",
    "pdfNumber": 493,
    "testNumber": 20,
    "questionNumber": 18,
    "category": "Verb patterns",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "They keep __________ the same mistake.",
    "options": [
      "to make",
      "make",
      "making"
    ],
    "correctIndex": 2,
    "englishExplanation": "Verb patterns: keep + gerund (making). Not: to make / make.",
    "urduExplanation": "\"keep\" کے بعد gerund (\"making\") آتا ہے۔",
    "baseSentenceKey": "theykeepthesamemistake"
  },
  {
    "id": "grammar-t20-q19",
    "pdfNumber": 494,
    "testNumber": 20,
    "questionNumber": 19,
    "category": "Modals of prohibition",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "Students __________ use calculators in the exam.",
    "options": [
      "can't to",
      "may not",
      "needn't"
    ],
    "correctIndex": 1,
    "englishExplanation": "Modals: may not use calculators (formal prohibition in exam). Not: can't to / needn't.",
    "urduExplanation": "امتحان کے رسمی ضابطے میں \"may not\" آتا ہے۔",
    "baseSentenceKey": "studentsusecalculatorsintheexam"
  },
  {
    "id": "grammar-t20-q20",
    "pdfNumber": 495,
    "testNumber": 20,
    "questionNumber": 20,
    "category": "Past continuous",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She __________ in Paris when she met her husband.",
    "options": [
      "lives",
      "has lived",
      "was living"
    ],
    "correctIndex": 2,
    "englishExplanation": "Past continuous: was living when she met her husband. Not: lives / has lived.",
    "urduExplanation": "ماضی کے پس منظر کے لیے \"was living\" آتا ہے۔",
    "baseSentenceKey": "sheinpariswhenshemetherhusband"
  },
  {
    "id": "grammar-t20-q21",
    "pdfNumber": 496,
    "testNumber": 20,
    "questionNumber": 21,
    "category": "Third conditional",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "If I __________ you, I would have apologised.",
    "options": [
      "was",
      "am",
      "had been"
    ],
    "correctIndex": 2,
    "englishExplanation": "Third conditional: If I had been you, I would have apologised. Not: was / am.",
    "urduExplanation": "ماضی کی غیر حقیقی شرط میں \"had been\" آتا ہے۔",
    "baseSentenceKey": "ifiyouiwouldhaveapologised"
  },
  {
    "id": "grammar-t20-q22",
    "pdfNumber": 497,
    "testNumber": 20,
    "questionNumber": 22,
    "category": "Result clauses with such",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Such was his anger __________ he left the room.",
    "options": [
      "that",
      "which",
      "what"
    ],
    "correctIndex": 0,
    "englishExplanation": "Result clauses: Such was his anger that he left. Not: which / what.",
    "urduExplanation": "نتیجے کے لیے \"Such was ... that\" آتا ہے۔",
    "baseSentenceKey": "suchwashisangerhelefttheroom"
  },
  {
    "id": "grammar-t20-q23",
    "pdfNumber": 498,
    "testNumber": 20,
    "questionNumber": 23,
    "category": "Verb patterns",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I wouldn't mind __________ there.",
    "options": [
      "living",
      "to live",
      "live"
    ],
    "correctIndex": 0,
    "englishExplanation": "Verb patterns: wouldn't mind + gerund (living). Not: to live / live.",
    "urduExplanation": "\"wouldn't mind\" کے بعد gerund (\"living\") آتا ہے۔",
    "baseSentenceKey": "iwouldntmindthere"
  },
  {
    "id": "grammar-t20-q24",
    "pdfNumber": 499,
    "testNumber": 20,
    "questionNumber": 24,
    "category": "Past perfect after denied",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "He denied that he __________ the vase.",
    "options": [
      "breaks",
      "has broken",
      "had broken"
    ],
    "correctIndex": 2,
    "englishExplanation": "Reported speech: denied that he had broken the vase. Not: breaks / has broken.",
    "urduExplanation": "ماضی سے قبل کے فعل کے لیے \"had broken\" آتا ہے۔",
    "baseSentenceKey": "hedeniedthathethevase"
  },
  {
    "id": "grammar-t20-q25",
    "pdfNumber": 500,
    "testNumber": 20,
    "questionNumber": 25,
    "category": "Correlatives",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Whether you like it __________ not, you must go.",
    "options": [
      "and",
      "or",
      "nor"
    ],
    "correctIndex": 1,
    "englishExplanation": "Correlatives: Whether you like it or not. Not: and / nor.",
    "urduExplanation": "\"Whether ... or not\" درست جوڑا ہے۔",
    "baseSentenceKey": "whetheryoulikeitnotyoumustgo"
  },
  {
    "id": "grammar-t21-q1",
    "pdfNumber": 501,
    "testNumber": 21,
    "questionNumber": 1,
    "category": "Present simple",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "The baby __________ in the next room.",
    "options": [
      "sleeping",
      "sleep",
      "sleeps"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present simple: singular subject The baby takes sleeps. Not: sleeping / sleep.",
    "urduExplanation": "واحد فاعل کے ساتھ \"sleeps\" آتا ہے۔",
    "baseSentenceKey": "thebabyinthenextroom"
  },
  {
    "id": "grammar-t21-q2",
    "pdfNumber": 502,
    "testNumber": 21,
    "questionNumber": 2,
    "category": "Demonstrative with be",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "This __________ my best friend, Zara.",
    "options": [
      "are",
      "is",
      "am"
    ],
    "correctIndex": 1,
    "englishExplanation": "Demonstratives: This is my best friend. Not: are / am.",
    "urduExplanation": "واحد تعارف کے لیے \"This is\" آتا ہے۔",
    "baseSentenceKey": "thismybestfriendzara"
  },
  {
    "id": "grammar-t21-q3",
    "pdfNumber": 503,
    "testNumber": 21,
    "questionNumber": 3,
    "category": "Quantifiers in questions",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Do you have __________ questions?",
    "options": [
      "any",
      "a",
      "an"
    ],
    "correctIndex": 0,
    "englishExplanation": "Quantifiers: Do you have any questions. Not: a / an.",
    "urduExplanation": "سوال میں کثرت کے لیے \"any\" آتا ہے۔",
    "baseSentenceKey": "doyouhavequestions"
  },
  {
    "id": "grammar-t21-q4",
    "pdfNumber": 504,
    "testNumber": 21,
    "questionNumber": 4,
    "category": "Prepositions of place",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "The bank is __________ the supermarket and the pharmacy.",
    "options": [
      "under",
      "among",
      "between"
    ],
    "correctIndex": 2,
    "englishExplanation": "Prepositions: between the supermarket and the pharmacy (two items). Not: under / among.",
    "urduExplanation": "دو چیزوں کے درمیان کے لیے \"between\" آتا ہے۔",
    "baseSentenceKey": "thebankisthesupermarketandthepharmacy"
  },
  {
    "id": "grammar-t21-q5",
    "pdfNumber": 505,
    "testNumber": 21,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Imran __________ a letter to his cousin yesterday.",
    "options": [
      "writes",
      "wrote",
      "write"
    ],
    "correctIndex": 1,
    "englishExplanation": "Past simple: irregular wrote with yesterday. Not: writes / write.",
    "urduExplanation": "گزشتہ کل کے لیے \"wrote\" آتا ہے۔",
    "baseSentenceKey": "imranalettertohiscousinyesterday"
  },
  {
    "id": "grammar-t21-q6",
    "pdfNumber": 506,
    "testNumber": 21,
    "questionNumber": 6,
    "category": "Superlatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Today is the __________ day of the week for me.",
    "options": [
      "busiest",
      "busy",
      "busier"
    ],
    "correctIndex": 0,
    "englishExplanation": "Superlatives: the busiest day. Not: busy / busier.",
    "urduExplanation": "سب سے مصروف ترین دن کے لیے \"busiest\" آتا ہے۔",
    "baseSentenceKey": "todayisthedayoftheweekforme"
  },
  {
    "id": "grammar-t21-q7",
    "pdfNumber": 507,
    "testNumber": 21,
    "questionNumber": 7,
    "category": "Present simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "My parents __________ for a walk every evening.",
    "options": [
      "go",
      "going",
      "goes"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present simple: plural subject My parents takes base verb go. Not: going / goes.",
    "urduExplanation": "جمع فاعل کے ساتھ \"go\" آتا ہے۔",
    "baseSentenceKey": "myparentsforawalkeveryevening"
  },
  {
    "id": "grammar-t21-q8",
    "pdfNumber": 508,
    "testNumber": 21,
    "questionNumber": 8,
    "category": "Present perfect",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I can't find my glasses. Have you __________ them?",
    "options": [
      "see",
      "seen",
      "saw"
    ],
    "correctIndex": 1,
    "englishExplanation": "Present perfect: Have you seen them. Not: see / saw.",
    "urduExplanation": "سوال میں have کے ساتھ تیسری فارم \"seen\" آتی ہے۔",
    "baseSentenceKey": "icantfindmyglasseshaveyouthem"
  },
  {
    "id": "grammar-t21-q9",
    "pdfNumber": 509,
    "testNumber": 21,
    "questionNumber": 9,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "There's __________ cheese on the table, but no bread.",
    "options": [
      "many",
      "any",
      "some"
    ],
    "correctIndex": 2,
    "englishExplanation": "Quantifiers: some cheese with uncountable noun in affirmative. Not: many / any.",
    "urduExplanation": "مثبت جملے میں غیر معدود اسم کے ساتھ \"some\" آتا ہے۔",
    "baseSentenceKey": "therescheeseonthetablebutnobread"
  },
  {
    "id": "grammar-t21-q10",
    "pdfNumber": 510,
    "testNumber": 21,
    "questionNumber": 10,
    "category": "Prepositions of duration",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "He waited for me __________ an hour.",
    "options": [
      "since",
      "during",
      "for"
    ],
    "correctIndex": 2,
    "englishExplanation": "Prepositions: for an hour. Not: since / during.",
    "urduExplanation": "مدت کے لیے \"for\" آتا ہے۔",
    "baseSentenceKey": "hewaitedformeanhour"
  },
  {
    "id": "grammar-t21-q11",
    "pdfNumber": 511,
    "testNumber": 21,
    "questionNumber": 11,
    "category": "Future forms (be going to)",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She is __________ to be late; the traffic is terrible.",
    "options": [
      "going",
      "goes",
      "go"
    ],
    "correctIndex": 0,
    "englishExplanation": "Future forms: She is going to be late. Not: goes / go.",
    "urduExplanation": "پیش گوئی کے لیے \"is going to\" آتا ہے۔",
    "baseSentenceKey": "sheistobelatethetrafficisterrible"
  },
  {
    "id": "grammar-t21-q12",
    "pdfNumber": 512,
    "testNumber": 21,
    "questionNumber": 12,
    "category": "Present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "They __________ in this village since 1990.",
    "options": [
      "have lived",
      "are living",
      "lived"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present perfect: have lived with since 1990. Not: are living / lived.",
    "urduExplanation": "\"since\" کے ساتھ تسلسل کے لیے \"have lived\" آتا ہے۔",
    "baseSentenceKey": "theyinthisvillagesince1990"
  },
  {
    "id": "grammar-t21-q13",
    "pdfNumber": 513,
    "testNumber": 21,
    "questionNumber": 13,
    "category": "First conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If you study regularly, you __________ the exam easily.",
    "options": [
      "would pass",
      "passed",
      "will pass"
    ],
    "correctIndex": 2,
    "englishExplanation": "First conditional: if + present, will + base verb (will pass). Not: would pass / passed.",
    "urduExplanation": "پہلی شرط کے دوسرے حصے میں \"will pass\" آتا ہے۔",
    "baseSentenceKey": "ifyoustudyregularlyyoutheexameasily"
  },
  {
    "id": "grammar-t21-q14",
    "pdfNumber": 514,
    "testNumber": 21,
    "questionNumber": 14,
    "category": "Passive voice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "Our shop __________ by a young team.",
    "options": [
      "is run",
      "is running",
      "runs"
    ],
    "correctIndex": 0,
    "englishExplanation": "Passive voice: is run by a young team (run is past participle). Not: is running / runs.",
    "urduExplanation": "دکان چلائے جانے کے لیے پیسو \"is run\" آتا ہے۔",
    "baseSentenceKey": "ourshopbyayoungteam"
  },
  {
    "id": "grammar-t21-q15",
    "pdfNumber": 515,
    "testNumber": 21,
    "questionNumber": 15,
    "category": "Reported speech",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He said he __________ dinner at that time.",
    "options": [
      "will cook",
      "was cooking",
      "is cooking"
    ],
    "correctIndex": 1,
    "englishExplanation": "Reported speech: was cooking matches past continuous at that time. Not: will cook / is cooking.",
    "urduExplanation": "بالواسطہ کلام میں \"was cooking\" آتا ہے۔",
    "baseSentenceKey": "hesaidhedinneratthattime"
  },
  {
    "id": "grammar-t21-q16",
    "pdfNumber": 516,
    "testNumber": 21,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The company __________ employs 500 people is expanding.",
    "options": [
      "that",
      "whose",
      "whom"
    ],
    "correctIndex": 0,
    "englishExplanation": "Relative clauses: that for organizations/companies as subject pronoun. Not: whose / whom.",
    "urduExplanation": "کمپنی کے لیے \"that\" آتا ہے۔",
    "baseSentenceKey": "thecompanyemploys500peopleisexpanding"
  },
  {
    "id": "grammar-t21-q17",
    "pdfNumber": 517,
    "testNumber": 21,
    "questionNumber": 17,
    "category": "Prepositional adjectives",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I'm tired __________ the same old routine.",
    "options": [
      "by",
      "of",
      "to"
    ],
    "correctIndex": 1,
    "englishExplanation": "Prepositions: tired of the same old routine. Not: by / to.",
    "urduExplanation": "\"tired of\" درست پریپوزیشن ہے۔",
    "baseSentenceKey": "imtiredthesameoldroutine"
  },
  {
    "id": "grammar-t21-q18",
    "pdfNumber": 518,
    "testNumber": 21,
    "questionNumber": 18,
    "category": "Verb patterns",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She offered __________ me to the station.",
    "options": [
      "drive",
      "to drive",
      "driving"
    ],
    "correctIndex": 1,
    "englishExplanation": "Verb patterns: offer + to-infinitive (to drive). Not: drive / driving.",
    "urduExplanation": "\"offered to drive\" درست بناوٹ ہے۔",
    "baseSentenceKey": "sheofferedmetothestation"
  },
  {
    "id": "grammar-t21-q19",
    "pdfNumber": 519,
    "testNumber": 21,
    "questionNumber": 19,
    "category": "Modals of absence of obligation",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "You __________ finish it today; tomorrow is fine.",
    "options": [
      "needn't",
      "can't",
      "mustn't"
    ],
    "correctIndex": 0,
    "englishExplanation": "Modals: needn't finish it today; tomorrow is fine. Not: can't / mustn't.",
    "urduExplanation": "غیر ضروری ہونے کے لیے \"needn't\" آتا ہے۔",
    "baseSentenceKey": "youfinishittodaytomorrowisfine"
  },
  {
    "id": "grammar-t21-q20",
    "pdfNumber": 520,
    "testNumber": 21,
    "questionNumber": 20,
    "category": "Past perfect continuous",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He was out of breath because he __________.",
    "options": [
      "has run",
      "had been running",
      "was run"
    ],
    "correctIndex": 1,
    "englishExplanation": "Past perfect continuous: had been running explaining physical state was out of breath. Not: has run / was run.",
    "urduExplanation": "ماضی کی حالت کی سابقہ وجہ کے لیے \"had been running\" آتا ہے۔",
    "baseSentenceKey": "hewasoutofbreathbecausehe"
  },
  {
    "id": "grammar-t21-q21",
    "pdfNumber": 521,
    "testNumber": 21,
    "questionNumber": 21,
    "category": "Inverted third conditional",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Had we left earlier, we __________ the traffic.",
    "options": [
      "would have avoided",
      "would avoid",
      "had avoided"
    ],
    "correctIndex": 0,
    "englishExplanation": "Inverted third conditional: Had we left earlier, we would have avoided. Not: would avoid / had avoided.",
    "urduExplanation": "تیسری شرط کے الٹاؤ میں \"would have avoided\" آتا ہے۔",
    "baseSentenceKey": "hadweleftearlierwethetraffic"
  },
  {
    "id": "grammar-t21-q22",
    "pdfNumber": 522,
    "testNumber": 21,
    "questionNumber": 22,
    "category": "Inversion with Not once",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Not once __________ he complain during the trip.",
    "options": [
      "did",
      "does",
      "has"
    ],
    "correctIndex": 0,
    "englishExplanation": "Inversion: Not once did he complain. Not: does / has.",
    "urduExplanation": "منفی ترکیب \"Not once\" کے بعد \"did\" آتا ہے۔",
    "baseSentenceKey": "notoncehecomplainduringthetrip"
  },
  {
    "id": "grammar-t21-q23",
    "pdfNumber": 523,
    "testNumber": 21,
    "questionNumber": 23,
    "category": "Preferences with would sooner",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "He would sooner stay home __________ go out in the rain.",
    "options": [
      "from",
      "than",
      "to"
    ],
    "correctIndex": 1,
    "englishExplanation": "Preferences: would sooner stay ... than go out. Not: from / to.",
    "urduExplanation": "\"would sooner ... than\" درست جوڑا ہے۔",
    "baseSentenceKey": "hewouldsoonerstayhomegooutintherain"
  },
  {
    "id": "grammar-t21-q24",
    "pdfNumber": 524,
    "testNumber": 21,
    "questionNumber": 24,
    "category": "Preposition + gerund",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I'm not in the habit of __________ late.",
    "options": [
      "arrive",
      "arriving",
      "to arrive"
    ],
    "correctIndex": 1,
    "englishExplanation": "Preposition: in the habit of arriving late. Not: arrive / to arrive.",
    "urduExplanation": "\"habit of\" کے بعد gerund (\"arriving\") آتا ہے۔",
    "baseSentenceKey": "imnotinthehabitoflate"
  },
  {
    "id": "grammar-t21-q25",
    "pdfNumber": 525,
    "testNumber": 21,
    "questionNumber": 25,
    "category": "Concession with as",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Hard __________ he tried, he couldn't lift the box.",
    "options": [
      "than",
      "that",
      "as"
    ],
    "correctIndex": 2,
    "englishExplanation": "Concession: Hard as he tried, he couldn't lift the box. Not: than / that.",
    "urduExplanation": "صفت کے ساتھ رعایت ظاہر کرنے کے لیے \"Hard as he tried\" آتا ہے۔",
    "baseSentenceKey": "hardhetriedhecouldntliftthebox"
  },
  {
    "id": "grammar-t22-q1",
    "pdfNumber": 526,
    "testNumber": 22,
    "questionNumber": 1,
    "category": "Have / Has",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Our teacher __________ a blue car.",
    "options": [
      "has",
      "is",
      "have"
    ],
    "correctIndex": 0,
    "englishExplanation": "Have / Has: singular subject Our teacher takes has. Not: is / have.",
    "urduExplanation": "واحد فاعل کے ساتھ \"has\" آتا ہے۔",
    "baseSentenceKey": "ourteacherabluecar"
  },
  {
    "id": "grammar-t22-q2",
    "pdfNumber": 527,
    "testNumber": 22,
    "questionNumber": 2,
    "category": "There was / were questions",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "__________ many people at the party?",
    "options": [
      "Was there",
      "Were there",
      "Did there"
    ],
    "correctIndex": 1,
    "englishExplanation": "There was / were: Were there many people (plural). Not: Was there / Did there.",
    "urduExplanation": "جمع اسم کے سوال کے لیے \"Were there\" آتا ہے۔",
    "baseSentenceKey": "manypeopleattheparty"
  },
  {
    "id": "grammar-t22-q3",
    "pdfNumber": 528,
    "testNumber": 22,
    "questionNumber": 3,
    "category": "Present simple negative",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "I __________ coffee in the afternoon.",
    "options": [
      "don't drink",
      "am not drink",
      "doesn't drink"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present simple negative: I don't drink. Not: am not drink / doesn't drink.",
    "urduExplanation": "فاعل \"I\" کے منفی میں \"don't drink\" آتا ہے۔",
    "baseSentenceKey": "icoffeeintheafternoon"
  },
  {
    "id": "grammar-t22-q4",
    "pdfNumber": 529,
    "testNumber": 22,
    "questionNumber": 4,
    "category": "Prepositions of place",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "He is standing __________ the door.",
    "options": [
      "nearly",
      "next to",
      "next"
    ],
    "correctIndex": 1,
    "englishExplanation": "Prepositions: standing next to the door. Not: nearly / next.",
    "urduExplanation": "\"next to the door\" درست پریپوزیشن ہے۔",
    "baseSentenceKey": "heisstandingthedoor"
  },
  {
    "id": "grammar-t22-q5",
    "pdfNumber": 530,
    "testNumber": 22,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "We __________ a very tasty meal last night.",
    "options": [
      "has",
      "have",
      "had"
    ],
    "correctIndex": 2,
    "englishExplanation": "Past simple: had a very tasty meal last night. Not: has / have.",
    "urduExplanation": "گزشتہ رات کے لیے Past simple (\"had\") آتا ہے۔",
    "baseSentenceKey": "weaverytastymeallastnight"
  },
  {
    "id": "grammar-t22-q6",
    "pdfNumber": 531,
    "testNumber": 22,
    "questionNumber": 6,
    "category": "Comparatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "My brother runs __________ than I do.",
    "options": [
      "more fast",
      "faster",
      "fastest"
    ],
    "correctIndex": 1,
    "englishExplanation": "Comparatives: faster than. Not: more fast / fastest.",
    "urduExplanation": "موازنے کے لیے \"faster\" آتا ہے۔",
    "baseSentenceKey": "mybrotherrunsthanido"
  },
  {
    "id": "grammar-t22-q7",
    "pdfNumber": 532,
    "testNumber": 22,
    "questionNumber": 7,
    "category": "Present continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "The children __________ in the garden now.",
    "options": [
      "plays",
      "are playing",
      "play"
    ],
    "correctIndex": 1,
    "englishExplanation": "Present continuous: The children are playing in the garden now. Not: plays / play.",
    "urduExplanation": "اب جاری عمل کے لیے \"are playing\" آتا ہے۔",
    "baseSentenceKey": "thechildreninthegardennow"
  },
  {
    "id": "grammar-t22-q8",
    "pdfNumber": 533,
    "testNumber": 22,
    "questionNumber": 8,
    "category": "Indirect questions",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Could you tell me where the post office __________?",
    "options": [
      "does",
      "are",
      "is"
    ],
    "correctIndex": 2,
    "englishExplanation": "Indirect questions: where the post office is (statement word order). Not: does / are.",
    "urduExplanation": "بالواسطہ سوال میں فاعل کے بعد \"is\" آتا ہے۔",
    "baseSentenceKey": "couldyoutellmewherethepostoffice"
  },
  {
    "id": "grammar-t22-q9",
    "pdfNumber": 534,
    "testNumber": 22,
    "questionNumber": 9,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I don't have __________ time to read.",
    "options": [
      "many",
      "much",
      "a few"
    ],
    "correctIndex": 1,
    "englishExplanation": "Quantifiers: much with uncountable noun time in negative. Not: many / a few.",
    "urduExplanation": "غیر معدود اسم کے منفی میں \"much\" آتا ہے۔",
    "baseSentenceKey": "idonthavetimetoread"
  },
  {
    "id": "grammar-t22-q10",
    "pdfNumber": 535,
    "testNumber": 22,
    "questionNumber": 10,
    "category": "Prepositions of transport",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "We usually travel __________ train.",
    "options": [
      "on foot",
      "with",
      "by"
    ],
    "correctIndex": 2,
    "englishExplanation": "Prepositions: by train. Not: on foot / with.",
    "urduExplanation": "ٹرین کے سفر کے لیے \"by train\" آتا ہے۔",
    "baseSentenceKey": "weusuallytraveltrain"
  },
  {
    "id": "grammar-t22-q11",
    "pdfNumber": 536,
    "testNumber": 22,
    "questionNumber": 11,
    "category": "Superlatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Hamid is __________ student in the school.",
    "options": [
      "the cleverest",
      "more clever",
      "cleverest"
    ],
    "correctIndex": 0,
    "englishExplanation": "Superlatives: the cleverest student. Not: more clever / cleverest.",
    "urduExplanation": "سپرلیٹو کے ساتھ \"the cleverest\" آتا ہے۔",
    "baseSentenceKey": "hamidisstudentintheschool"
  },
  {
    "id": "grammar-t22-q12",
    "pdfNumber": 537,
    "testNumber": 22,
    "questionNumber": 12,
    "category": "Adverbs with present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She has __________ visited Turkey twice.",
    "options": [
      "ago",
      "already",
      "yet"
    ],
    "correctIndex": 1,
    "englishExplanation": "Present perfect: has already visited. Not: ago / yet.",
    "urduExplanation": "پہلے ہی ہو چکے ہونے کے لیے \"already\" آتا ہے۔",
    "baseSentenceKey": "shehasvisitedturkeytwice"
  },
  {
    "id": "grammar-t22-q13",
    "pdfNumber": 538,
    "testNumber": 22,
    "questionNumber": 13,
    "category": "Second conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If I had a bigger garden, I __________ more flowers.",
    "options": [
      "grew",
      "would grow",
      "will grow"
    ],
    "correctIndex": 1,
    "englishExplanation": "Second conditional: if I had, I would grow. Not: grew / will grow.",
    "urduExplanation": "دوسری شرط میں \"would grow\" آتا ہے۔",
    "baseSentenceKey": "ifihadabiggergardenimoreflowers"
  },
  {
    "id": "grammar-t22-q14",
    "pdfNumber": 539,
    "testNumber": 22,
    "questionNumber": 14,
    "category": "Passive voice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "This room __________ every Friday.",
    "options": [
      "cleans",
      "is cleaning",
      "is cleaned"
    ],
    "correctIndex": 2,
    "englishExplanation": "Passive voice: is cleaned every Friday. Not: cleans / is cleaning.",
    "urduExplanation": "معمول کے مجہول کے لیے \"is cleaned\" آتا ہے۔",
    "baseSentenceKey": "thisroomeveryfriday"
  },
  {
    "id": "grammar-t22-q15",
    "pdfNumber": 540,
    "testNumber": 22,
    "questionNumber": 15,
    "category": "Reported commands",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The doctor told him __________ more water.",
    "options": [
      "to drink",
      "drink",
      "drinking"
    ],
    "correctIndex": 0,
    "englishExplanation": "Reported commands: told him to drink more water. Not: drink / drinking.",
    "urduExplanation": "ہدایت کے لیے \"to drink\" آتا ہے۔",
    "baseSentenceKey": "thedoctortoldhimmorewater"
  },
  {
    "id": "grammar-t22-q16",
    "pdfNumber": 541,
    "testNumber": 22,
    "questionNumber": 16,
    "category": "Relative clauses (object)",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The woman __________ I met on the train was a teacher.",
    "options": [
      "whose",
      "which",
      "whom"
    ],
    "correctIndex": 2,
    "englishExplanation": "Relative clauses: whom I met (object pronoun for people). Not: whose / which.",
    "urduExplanation": "مفعولی صلے کے لیے \"whom\" آتا ہے۔",
    "baseSentenceKey": "thewomanimetonthetrainwasateacher"
  },
  {
    "id": "grammar-t22-q17",
    "pdfNumber": 542,
    "testNumber": 22,
    "questionNumber": 17,
    "category": "Phrasal verbs / Prepositions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "They are looking forward __________ the holidays.",
    "options": [
      "at",
      "for",
      "to"
    ],
    "correctIndex": 2,
    "englishExplanation": "Prepositions: looking forward to something. Not: at / for.",
    "urduExplanation": "\"looking forward to\" درست اصطلاح ہے۔",
    "baseSentenceKey": "theyarelookingforwardtheholidays"
  },
  {
    "id": "grammar-t22-q18",
    "pdfNumber": 543,
    "testNumber": 22,
    "questionNumber": 18,
    "category": "Be used to + gerund",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I'm used to __________ up early in winter.",
    "options": [
      "get",
      "got",
      "getting"
    ],
    "correctIndex": 2,
    "englishExplanation": "Idioms: used to getting up early (accustomed to). Not: get / got.",
    "urduExplanation": "\"used to\" کے بعد عادت کے لیے gerund (\"getting\") آتا ہے۔",
    "baseSentenceKey": "imusedtoupearlyinwinter"
  },
  {
    "id": "grammar-t22-q19",
    "pdfNumber": 544,
    "testNumber": 22,
    "questionNumber": 19,
    "category": "Modals of advice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "You __________ ask for help if you don't understand.",
    "options": [
      "should",
      "would",
      "have"
    ],
    "correctIndex": 0,
    "englishExplanation": "Modals: You should ask for help. Not: would / have.",
    "urduExplanation": "مشورے کے لیے \"should\" آتا ہے۔",
    "baseSentenceKey": "youaskforhelpifyoudontunderstand"
  },
  {
    "id": "grammar-t22-q20",
    "pdfNumber": 545,
    "testNumber": 22,
    "questionNumber": 20,
    "category": "Past perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "When we reached the cinema, the film __________.",
    "options": [
      "had already started",
      "has already started",
      "was already starting"
    ],
    "correctIndex": 0,
    "englishExplanation": "Past perfect: had already started before we reached. Not: has already started / was already starting.",
    "urduExplanation": "پہنچنے سے قبل شروع ہو جانے کے لیے \"had already started\" آتا ہے۔",
    "baseSentenceKey": "whenwereachedthecinemathefilm"
  },
  {
    "id": "grammar-t22-q21",
    "pdfNumber": 546,
    "testNumber": 22,
    "questionNumber": 21,
    "category": "Wishes",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I wish I __________ the answer to this question.",
    "options": [
      "knew",
      "know",
      "will know"
    ],
    "correctIndex": 0,
    "englishExplanation": "Wishes: wish I knew the answer (past simple for present wish). Not: know / will know.",
    "urduExplanation": "موجودہ خواہش کے لیے \"knew\" آتا ہے۔",
    "baseSentenceKey": "iwishitheanswertothisquestion"
  },
  {
    "id": "grammar-t22-q22",
    "pdfNumber": 547,
    "testNumber": 22,
    "questionNumber": 22,
    "category": "Inversion with Not until",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Not until she spoke __________ who she was.",
    "options": [
      "I realised",
      "I did realise",
      "did I realise"
    ],
    "correctIndex": 2,
    "englishExplanation": "Inversion: Not until she spoke did I realise. Not: I realised / I did realise.",
    "urduExplanation": "\"Not until\" کے بعد سوالیہ ترتیب \"did I realise\" آتی ہے۔",
    "baseSentenceKey": "notuntilshespokewhoshewas"
  },
  {
    "id": "grammar-t22-q23",
    "pdfNumber": 548,
    "testNumber": 22,
    "questionNumber": 23,
    "category": "Relative clauses with prepositions",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "The man from __________ I borrowed the book is a lawyer.",
    "options": [
      "which",
      "whom",
      "who"
    ],
    "correctIndex": 1,
    "englishExplanation": "Prepositional relative: from whom I borrowed the book. Not: which / who.",
    "urduExplanation": "حرف جار \"from\" کے بعد \"whom\" آتا ہے۔",
    "baseSentenceKey": "themanfromiborrowedthebookisalawyer"
  },
  {
    "id": "grammar-t22-q24",
    "pdfNumber": 549,
    "testNumber": 22,
    "questionNumber": 24,
    "category": "Prepositional verbs",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "She insisted __________ paying for everyone.",
    "options": [
      "at",
      "for",
      "on"
    ],
    "correctIndex": 2,
    "englishExplanation": "Prepositions: insisted on paying. Not: at / for.",
    "urduExplanation": "\"insisted on\" درست پریپوزیشن ہے۔",
    "baseSentenceKey": "sheinsistedpayingforeveryone"
  },
  {
    "id": "grammar-t22-q25",
    "pdfNumber": 550,
    "testNumber": 22,
    "questionNumber": 25,
    "category": "Inverted second conditional",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Were he to refuse, we __________ another plan.",
    "options": [
      "needed",
      "would need",
      "will need"
    ],
    "correctIndex": 1,
    "englishExplanation": "Inverted conditional: Were he to refuse, we would need. Not: needed / will need.",
    "urduExplanation": "دوسری شرط کے الٹاؤ میں \"would need\" آتا ہے۔",
    "baseSentenceKey": "werehetorefuseweanotherplan"
  },
  {
    "id": "grammar-t23-q1",
    "pdfNumber": 551,
    "testNumber": 23,
    "questionNumber": 1,
    "category": "Present simple",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Maria __________ to work by taxi.",
    "options": [
      "going",
      "go",
      "goes"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present simple: singular subject Maria takes goes. Not: going / go.",
    "urduExplanation": "واحد فاعل کے ساتھ \"goes\" آتا ہے۔",
    "baseSentenceKey": "mariatoworkbytaxi"
  },
  {
    "id": "grammar-t23-q2",
    "pdfNumber": 552,
    "testNumber": 23,
    "questionNumber": 2,
    "category": "Question forms",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "What time __________ the train leave?",
    "options": [
      "does",
      "is",
      "do"
    ],
    "correctIndex": 0,
    "englishExplanation": "Question forms: What time does the train leave. Not: is / do.",
    "urduExplanation": "واحد اسم کے سوال میں \"does\" آتا ہے۔",
    "baseSentenceKey": "whattimethetrainleave"
  },
  {
    "id": "grammar-t23-q3",
    "pdfNumber": 553,
    "testNumber": 23,
    "questionNumber": 3,
    "category": "Articles",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "I have __________ idea for the project.",
    "options": [
      "any",
      "a",
      "an"
    ],
    "correctIndex": 2,
    "englishExplanation": "Articles: an idea before vowel sound. Not: any / a.",
    "urduExplanation": "حرف علت سے پہلے \"an\" آتا ہے۔",
    "baseSentenceKey": "ihaveideafortheproject"
  },
  {
    "id": "grammar-t23-q4",
    "pdfNumber": 554,
    "testNumber": 23,
    "questionNumber": 4,
    "category": "Demonstrative with be",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Those __________ my grandparents' photos.",
    "options": [
      "is",
      "am",
      "are"
    ],
    "correctIndex": 2,
    "englishExplanation": "Demonstratives: Those are my grandparents' photos. Not: is / am.",
    "urduExplanation": "جمع کے اشارے کے لیے \"Those are\" آتا ہے۔",
    "baseSentenceKey": "thosemygrandparentsphotos"
  },
  {
    "id": "grammar-t23-q5",
    "pdfNumber": 555,
    "testNumber": 23,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Nida __________ a cake for her mother's birthday.",
    "options": [
      "bakes",
      "baked",
      "bake"
    ],
    "correctIndex": 1,
    "englishExplanation": "Past simple: baked a cake for mother's birthday. Not: bakes / bake.",
    "urduExplanation": "ماضی کے عمل کے لیے \"baked\" آتا ہے۔",
    "baseSentenceKey": "nidaacakeforhermothersbirthday"
  },
  {
    "id": "grammar-t23-q6",
    "pdfNumber": 556,
    "testNumber": 23,
    "questionNumber": 6,
    "category": "Comparatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "The new model is __________ than the old model.",
    "options": [
      "quietest",
      "more quiet",
      "quieter"
    ],
    "correctIndex": 2,
    "englishExplanation": "Comparatives: quieter than. Not: quietest / more quiet.",
    "urduExplanation": "موازنے کے لیے \"quieter\" آتا ہے۔",
    "baseSentenceKey": "thenewmodelisthantheoldmodel"
  },
  {
    "id": "grammar-t23-q7",
    "pdfNumber": 557,
    "testNumber": 23,
    "questionNumber": 7,
    "category": "Present continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "My friends __________ cricket in the park at the moment.",
    "options": [
      "play",
      "plays",
      "are playing"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present continuous: are playing at the moment. Not: play / plays.",
    "urduExplanation": "اس وقت جاری کھیل کے لیے \"are playing\" آتا ہے۔",
    "baseSentenceKey": "myfriendscricketintheparkatthemoment"
  },
  {
    "id": "grammar-t23-q8",
    "pdfNumber": 558,
    "testNumber": 23,
    "questionNumber": 8,
    "category": "Quantifiers in negative",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I haven't bought __________ fruit this week.",
    "options": [
      "a",
      "any",
      "some"
    ],
    "correctIndex": 1,
    "englishExplanation": "Quantifiers: any fruit in negative sentence. Not: a / some.",
    "urduExplanation": "منفی جملے میں \"any\" آتا ہے۔",
    "baseSentenceKey": "ihaventboughtfruitthisweek"
  },
  {
    "id": "grammar-t23-q9",
    "pdfNumber": 559,
    "testNumber": 23,
    "questionNumber": 9,
    "category": "Time linkers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I'll wait here __________ you finish.",
    "options": [
      "until",
      "for",
      "during"
    ],
    "correctIndex": 0,
    "englishExplanation": "Linkers: wait here until you finish. Not: for / during.",
    "urduExplanation": "اختتام کے وقت تک کے لیے \"until\" آتا ہے۔",
    "baseSentenceKey": "illwaithereyoufinish"
  },
  {
    "id": "grammar-t23-q10",
    "pdfNumber": 560,
    "testNumber": 23,
    "questionNumber": 10,
    "category": "Modals + base verb",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "My little sister can __________ English well.",
    "options": [
      "speaks",
      "to speak",
      "speak"
    ],
    "correctIndex": 2,
    "englishExplanation": "Modals: can speak English well. Not: speaks / to speak.",
    "urduExplanation": "\"can\" کے بعد فعل کی پہلی شکل \"speak\" آتی ہے۔",
    "baseSentenceKey": "mylittlesistercanenglishwell"
  },
  {
    "id": "grammar-t23-q11",
    "pdfNumber": 561,
    "testNumber": 23,
    "questionNumber": 11,
    "category": "Adverbs of degree",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "It's __________ expensive to buy a new car this year.",
    "options": [
      "too",
      "very much",
      "enough"
    ],
    "correctIndex": 0,
    "englishExplanation": "Adverbs: too expensive to buy. Not: very much / enough.",
    "urduExplanation": "ضرورت سے زیادہ کے لیے \"too expensive\" آتا ہے۔",
    "baseSentenceKey": "itsexpensivetobuyanewcarthisyear"
  },
  {
    "id": "grammar-t23-q12",
    "pdfNumber": 562,
    "testNumber": 23,
    "questionNumber": 12,
    "category": "Present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I __________ this song before; it sounds familiar.",
    "options": [
      "hear",
      "have heard",
      "am hearing"
    ],
    "correctIndex": 1,
    "englishExplanation": "Present perfect: have heard before. Not: hear / am hearing.",
    "urduExplanation": "سابقہ تجربے کے لیے \"have heard\" آتا ہے۔",
    "baseSentenceKey": "ithissongbeforeitsoundsfamiliar"
  },
  {
    "id": "grammar-t23-q13",
    "pdfNumber": 563,
    "testNumber": 23,
    "questionNumber": 13,
    "category": "First conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If I see him, I __________ him your message.",
    "options": [
      "gave",
      "would give",
      "will give"
    ],
    "correctIndex": 2,
    "englishExplanation": "First conditional: If I see, I will give. Not: gave / would give.",
    "urduExplanation": "پہلی شرط میں \"will give\" آتا ہے۔",
    "baseSentenceKey": "ifiseehimihimyourmessage"
  },
  {
    "id": "grammar-t23-q14",
    "pdfNumber": 564,
    "testNumber": 23,
    "questionNumber": 14,
    "category": "Passive voice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The tickets __________ online last week.",
    "options": [
      "were sold",
      "are selling",
      "sold"
    ],
    "correctIndex": 0,
    "englishExplanation": "Passive voice: were sold last week. Not: are selling / sold.",
    "urduExplanation": "ماضی کے مجہول کے لیے \"were sold\" آتا ہے۔",
    "baseSentenceKey": "theticketsonlinelastweek"
  },
  {
    "id": "grammar-t23-q15",
    "pdfNumber": 565,
    "testNumber": 23,
    "questionNumber": 15,
    "category": "Reported speech (future)",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He said he __________ his parents that weekend.",
    "options": [
      "visits",
      "will visit",
      "would visit"
    ],
    "correctIndex": 2,
    "englishExplanation": "Reported speech: backshift of will visit to would visit. Not: visits / will visit.",
    "urduExplanation": "بالواسطہ کلام میں will کی جگہ \"would visit\" آتا ہے۔",
    "baseSentenceKey": "hesaidhehisparentsthatweekend"
  },
  {
    "id": "grammar-t23-q16",
    "pdfNumber": 566,
    "testNumber": 23,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The girl __________ is sitting there is my cousin.",
    "options": [
      "whose",
      "whom",
      "who"
    ],
    "correctIndex": 2,
    "englishExplanation": "Relative clauses: who is sitting there (people). Not: whose / whom.",
    "urduExplanation": "انسان کے فاعلی صلے کے لیے \"who\" آتا ہے۔",
    "baseSentenceKey": "thegirlissittingthereismycousin"
  },
  {
    "id": "grammar-t23-q17",
    "pdfNumber": 567,
    "testNumber": 23,
    "questionNumber": 17,
    "category": "Prepositional adjectives",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He's very fond __________ playing chess.",
    "options": [
      "of",
      "at",
      "for"
    ],
    "correctIndex": 0,
    "englishExplanation": "Prepositions: fond of playing chess. Not: at / for.",
    "urduExplanation": "\"fond of\" درست پریپوزیشن ہے۔",
    "baseSentenceKey": "hesveryfondplayingchess"
  },
  {
    "id": "grammar-t23-q18",
    "pdfNumber": 568,
    "testNumber": 23,
    "questionNumber": 18,
    "category": "Verb patterns with mind",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "Do you mind __________ the window?",
    "options": [
      "opening",
      "to open",
      "open"
    ],
    "correctIndex": 0,
    "englishExplanation": "Verb patterns: Do you mind opening the window (+ gerund). Not: to open / open.",
    "urduExplanation": "\"mind\" کے بعد gerund (\"opening\") آتا ہے۔",
    "baseSentenceKey": "doyoumindthewindow"
  },
  {
    "id": "grammar-t23-q19",
    "pdfNumber": 569,
    "testNumber": 23,
    "questionNumber": 19,
    "category": "Modals of necessity",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "You __________ hurry; the bus comes every ten minutes.",
    "options": [
      "mustn't",
      "needn't",
      "aren't"
    ],
    "correctIndex": 1,
    "englishExplanation": "Modals: needn't hurry; bus comes every ten minutes. Not: mustn't / aren't.",
    "urduExplanation": "جلدی کرنے کی ضرورت نہ ہونے پر \"needn't\" آتا ہے۔",
    "baseSentenceKey": "youhurrythebuscomeseverytenminutes"
  },
  {
    "id": "grammar-t23-q20",
    "pdfNumber": 570,
    "testNumber": 23,
    "questionNumber": 20,
    "category": "Past perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I __________ him for ages before I finally recognised him.",
    "options": [
      "hadn't seen",
      "haven't seen",
      "wasn't seeing"
    ],
    "correctIndex": 0,
    "englishExplanation": "Past perfect: hadn't seen him for ages before I finally recognised him. Not: haven't seen / wasn't seeing.",
    "urduExplanation": "ماضی سے قبل کی مدت کے لیے \"hadn't seen\" آتا ہے۔",
    "baseSentenceKey": "ihimforagesbeforeifinallyrecognisedhim"
  },
  {
    "id": "grammar-t23-q21",
    "pdfNumber": 571,
    "testNumber": 23,
    "questionNumber": 21,
    "category": "Subjunctive with vital",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "It is vital that the letter __________ today.",
    "options": [
      "be sent",
      "was sending",
      "is sent"
    ],
    "correctIndex": 0,
    "englishExplanation": "Subjunctive: It is vital that the letter be sent (passive base form). Not: was sending / is sent.",
    "urduExplanation": "سبجنکٹیو میں \"be sent\" آتا ہے۔",
    "baseSentenceKey": "itisvitalthatthelettertoday"
  },
  {
    "id": "grammar-t23-q22",
    "pdfNumber": 572,
    "testNumber": 23,
    "questionNumber": 22,
    "category": "Inversion",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Rarely __________ she speak in meetings.",
    "options": [
      "do",
      "is",
      "does"
    ],
    "correctIndex": 2,
    "englishExplanation": "Inversion: Rarely does she speak. Not: do / is.",
    "urduExplanation": "\"Rarely\" کے بعد واحد فاعل کے ساتھ \"does she speak\" آتا ہے۔",
    "baseSentenceKey": "rarelyshespeakinmeetings"
  },
  {
    "id": "grammar-t23-q23",
    "pdfNumber": 573,
    "testNumber": 23,
    "questionNumber": 23,
    "category": "Result clauses with so",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "The weather was __________ bad that the match was cancelled.",
    "options": [
      "too",
      "so",
      "such"
    ],
    "correctIndex": 1,
    "englishExplanation": "Result clauses: so bad that the match was cancelled. Not: too / such.",
    "urduExplanation": "نتیجے کے لیے \"so bad that\" آتا ہے۔",
    "baseSentenceKey": "theweatherwasbadthatthematchwascancelled"
  },
  {
    "id": "grammar-t23-q24",
    "pdfNumber": 574,
    "testNumber": 23,
    "questionNumber": 24,
    "category": "Relative clauses (possessive)",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Who is the man __________ car is parked outside?",
    "options": [
      "which",
      "whose",
      "who"
    ],
    "correctIndex": 1,
    "englishExplanation": "Relative clauses: whose car is parked outside. Not: which / who.",
    "urduExplanation": "ملکیت کے لیے \"whose\" آتا ہے۔",
    "baseSentenceKey": "whoisthemancarisparkedoutside"
  },
  {
    "id": "grammar-t23-q25",
    "pdfNumber": 575,
    "testNumber": 23,
    "questionNumber": 25,
    "category": "Passive reporting verbs",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "She is believed __________ the oldest person in the town.",
    "options": [
      "be",
      "to be",
      "being"
    ],
    "correctIndex": 1,
    "englishExplanation": "Passive reporting: is believed to be the oldest person. Not: be / being.",
    "urduExplanation": "\"believed to be\" درست بناوٹ ہے۔",
    "baseSentenceKey": "sheisbelievedtheoldestpersoninthetown"
  },
  {
    "id": "grammar-t24-q1",
    "pdfNumber": 576,
    "testNumber": 24,
    "questionNumber": 1,
    "category": "Verb be",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "The students __________ in the library.",
    "options": [
      "is",
      "are",
      "am"
    ],
    "correctIndex": 1,
    "englishExplanation": "Verb be: plural subject The students takes are. Not: is / am.",
    "urduExplanation": "جمع فاعل کے ساتھ \"are\" آتا ہے۔",
    "baseSentenceKey": "thestudentsinthelibrary"
  },
  {
    "id": "grammar-t24-q2",
    "pdfNumber": 577,
    "testNumber": 24,
    "questionNumber": 2,
    "category": "Have / Has",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "She __________ a sore throat today.",
    "options": [
      "is",
      "have",
      "has"
    ],
    "correctIndex": 2,
    "englishExplanation": "Have / Has: singular 3rd person subject she takes has. Not: is / have.",
    "urduExplanation": "فاعل \"she\" کے ساتھ \"has\" آتا ہے۔",
    "baseSentenceKey": "sheasorethroattoday"
  },
  {
    "id": "grammar-t24-q3",
    "pdfNumber": 578,
    "testNumber": 24,
    "questionNumber": 3,
    "category": "Present simple questions",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "What __________ you do on Sundays?",
    "options": [
      "does",
      "do",
      "are"
    ],
    "correctIndex": 1,
    "englishExplanation": "Question forms: What do you do on Sundays. Not: does / are.",
    "urduExplanation": "فاعل \"you\" کے سوال میں \"do\" آتا ہے۔",
    "baseSentenceKey": "whatyoudoonsundays"
  },
  {
    "id": "grammar-t24-q4",
    "pdfNumber": 579,
    "testNumber": 24,
    "questionNumber": 4,
    "category": "Prepositions of place",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "There is a cat __________ the chair.",
    "options": [
      "for",
      "under",
      "and"
    ],
    "correctIndex": 1,
    "englishExplanation": "Prepositions: under the chair. Not: for / and.",
    "urduExplanation": "نیچے ہونے کے لیے \"under\" آتا ہے۔",
    "baseSentenceKey": "thereisacatthechair"
  },
  {
    "id": "grammar-t24-q5",
    "pdfNumber": 580,
    "testNumber": 24,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Hassan __________ football yesterday afternoon.",
    "options": [
      "play",
      "plays",
      "played"
    ],
    "correctIndex": 2,
    "englishExplanation": "Past simple: played with yesterday afternoon. Not: play / plays.",
    "urduExplanation": "گزشتہ سہ پہر کے لیے \"played\" آتا ہے۔",
    "baseSentenceKey": "hassanfootballyesterdayafternoon"
  },
  {
    "id": "grammar-t24-q6",
    "pdfNumber": 581,
    "testNumber": 24,
    "questionNumber": 6,
    "category": "Superlatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "That was the __________ meal I've ever had.",
    "options": [
      "worst",
      "worse",
      "bad"
    ],
    "correctIndex": 0,
    "englishExplanation": "Superlatives: the worst meal I've ever had. Not: worse / bad.",
    "urduExplanation": "بدترین کے لیے سپرلیٹو \"worst\" آتا ہے۔",
    "baseSentenceKey": "thatwasthemealiveeverhad"
  },
  {
    "id": "grammar-t24-q7",
    "pdfNumber": 582,
    "testNumber": 24,
    "questionNumber": 7,
    "category": "Future forms (be going to)",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "We __________ going to the beach tomorrow.",
    "options": [
      "do",
      "is",
      "are"
    ],
    "correctIndex": 2,
    "englishExplanation": "Future forms: We are going to the beach tomorrow. Not: do / is.",
    "urduExplanation": "فاعل \"We\" کے ساتھ \"are\" آتا ہے۔",
    "baseSentenceKey": "wegoingtothebeachtomorrow"
  },
  {
    "id": "grammar-t24-q8",
    "pdfNumber": 583,
    "testNumber": 24,
    "questionNumber": 8,
    "category": "Present perfect negative",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I haven't __________ the dishes yet.",
    "options": [
      "washing",
      "wash",
      "washed"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present perfect: haven't washed with yet. Not: washing / wash.",
    "urduExplanation": "منفی جملے میں haven't کے بعد تیسری فارم \"washed\" آتی ہے۔",
    "baseSentenceKey": "ihaventthedishesyet"
  },
  {
    "id": "grammar-t24-q9",
    "pdfNumber": 584,
    "testNumber": 24,
    "questionNumber": 9,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "There's __________ water in the bottle.",
    "options": [
      "a little",
      "many",
      "a few"
    ],
    "correctIndex": 0,
    "englishExplanation": "Quantifiers: a little with uncountable water. Not: many / a few.",
    "urduExplanation": "غیر معدود اسم \"water\" کے لیے \"a little\" آتا ہے۔",
    "baseSentenceKey": "thereswaterinthebottle"
  },
  {
    "id": "grammar-t24-q10",
    "pdfNumber": 585,
    "testNumber": 24,
    "questionNumber": 10,
    "category": "Prepositions of movement",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She came __________ the party late.",
    "options": [
      "on",
      "in",
      "to"
    ],
    "correctIndex": 2,
    "englishExplanation": "Prepositions: came to the party. Not: on / in.",
    "urduExplanation": "پارٹی میں آنے کے لیے \"to\" آتا ہے۔",
    "baseSentenceKey": "shecamethepartylate"
  },
  {
    "id": "grammar-t24-q11",
    "pdfNumber": 586,
    "testNumber": 24,
    "questionNumber": 11,
    "category": "Verb patterns with forget",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Don't forget __________ your passport.",
    "options": [
      "bringing",
      "to bring",
      "bring"
    ],
    "correctIndex": 1,
    "englishExplanation": "Verb patterns: Don't forget to bring your passport. Not: bringing / bring.",
    "urduExplanation": "\"forget\" کے بعد مستقبل کے کام کے لیے \"to bring\" آتا ہے۔",
    "baseSentenceKey": "dontforgetyourpassport"
  },
  {
    "id": "grammar-t24-q12",
    "pdfNumber": 587,
    "testNumber": 24,
    "questionNumber": 12,
    "category": "Prepositions of duration",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She has worked here __________ five years.",
    "options": [
      "ago",
      "since",
      "for"
    ],
    "correctIndex": 2,
    "englishExplanation": "Duration: for five years. Not: ago / since.",
    "urduExplanation": "پانچ سال کی مدت کے لیے \"for\" آتا ہے۔",
    "baseSentenceKey": "shehasworkedherefiveyears"
  },
  {
    "id": "grammar-t24-q13",
    "pdfNumber": 588,
    "testNumber": 24,
    "questionNumber": 13,
    "category": "First conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If he trains harder, he __________ the team.",
    "options": [
      "joined",
      "will join",
      "would join"
    ],
    "correctIndex": 1,
    "englishExplanation": "First conditional: if + present, will + base verb (will join). Not: joined / would join.",
    "urduExplanation": "پہلی شرط میں \"will join\" آتا ہے۔",
    "baseSentenceKey": "ifhetrainsharderhetheteam"
  },
  {
    "id": "grammar-t24-q14",
    "pdfNumber": 589,
    "testNumber": 24,
    "questionNumber": 14,
    "category": "Passive voice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The bags __________ at the airport yesterday.",
    "options": [
      "were checked",
      "checked",
      "are checking"
    ],
    "correctIndex": 0,
    "englishExplanation": "Passive voice: were checked yesterday. Not: checked / are checking.",
    "urduExplanation": "ماضی کے مجہول کے لیے \"were checked\" آتا ہے۔",
    "baseSentenceKey": "thebagsattheairportyesterday"
  },
  {
    "id": "grammar-t24-q15",
    "pdfNumber": 590,
    "testNumber": 24,
    "questionNumber": 15,
    "category": "Reported speech (advice)",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She told me __________ worry.",
    "options": [
      "don't",
      "not to",
      "to not"
    ],
    "correctIndex": 1,
    "englishExplanation": "Reported speech: told me not to worry. Not: don't / to not.",
    "urduExplanation": "بالواسطہ ہدایت میں \"not to worry\" آتا ہے۔",
    "baseSentenceKey": "shetoldmeworry"
  },
  {
    "id": "grammar-t24-q16",
    "pdfNumber": 591,
    "testNumber": 24,
    "questionNumber": 16,
    "category": "Relative clauses (possessive)",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "That's the woman __________ dog bit me.",
    "options": [
      "who",
      "which",
      "whose"
    ],
    "correctIndex": 2,
    "englishExplanation": "Relative clauses: whose dog bit me. Not: who / which.",
    "urduExplanation": "ملکیت کے لیے \"whose\" آتا ہے۔",
    "baseSentenceKey": "thatsthewomandogbitme"
  },
  {
    "id": "grammar-t24-q17",
    "pdfNumber": 592,
    "testNumber": 24,
    "questionNumber": 17,
    "category": "Preposition + gerund",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I'm interested in __________ a cooking course.",
    "options": [
      "to take",
      "taking",
      "take"
    ],
    "correctIndex": 1,
    "englishExplanation": "Preposition + gerund: interested in taking a cooking course. Not: to take / take.",
    "urduExplanation": "\"interested in\" کے بعد gerund (\"taking\") آتا ہے۔",
    "baseSentenceKey": "iminterestedinacookingcourse"
  },
  {
    "id": "grammar-t24-q18",
    "pdfNumber": 593,
    "testNumber": 24,
    "questionNumber": 18,
    "category": "Get used to + gerund/noun",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "We're getting used __________ the new system.",
    "options": [
      "with",
      "for",
      "to"
    ],
    "correctIndex": 2,
    "englishExplanation": "Idioms: getting used to the new system. Not: with / for.",
    "urduExplanation": "\"used to\" درست پریپوزیشن ہے۔",
    "baseSentenceKey": "weregettingusedthenewsystem"
  },
  {
    "id": "grammar-t24-q19",
    "pdfNumber": 594,
    "testNumber": 24,
    "questionNumber": 19,
    "category": "Modals of impossibility",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "You __________ have finished already; it's only ten o'clock.",
    "options": [
      "mustn't",
      "can't",
      "needn't"
    ],
    "correctIndex": 1,
    "englishExplanation": "Modals: can't have finished already; it's only ten o'clock. Not: mustn't / needn't.",
    "urduExplanation": "نا ممکن ہونے کے منطقی نتیجے کے لیے \"can't have\" آتا ہے۔",
    "baseSentenceKey": "youhavefinishedalreadyitsonlytenoclock"
  },
  {
    "id": "grammar-t24-q20",
    "pdfNumber": 595,
    "testNumber": 24,
    "questionNumber": 20,
    "category": "Past perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "They __________ in Lahore for ten years before they moved.",
    "options": [
      "were lived",
      "have lived",
      "had lived"
    ],
    "correctIndex": 2,
    "englishExplanation": "Past perfect: had lived for ten years before they moved. Not: were lived / have lived.",
    "urduExplanation": "ماضی کے اقدام سے پہلے کی مدت کے لیے \"had lived\" آتا ہے۔",
    "baseSentenceKey": "theyinlahorefortenyearsbeforetheymoved"
  },
  {
    "id": "grammar-t24-q21",
    "pdfNumber": 596,
    "testNumber": 24,
    "questionNumber": 21,
    "category": "Wishes about past",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "If only I __________ more careful with my money!",
    "options": [
      "am",
      "was",
      "had been"
    ],
    "correctIndex": 2,
    "englishExplanation": "Wishes: If only I had been more careful (past regret). Not: am / was.",
    "urduExplanation": "ماضی کے افسوس کے لیے \"had been\" آتا ہے۔",
    "baseSentenceKey": "ifonlyimorecarefulwithmymoney"
  },
  {
    "id": "grammar-t24-q22",
    "pdfNumber": 597,
    "testNumber": 24,
    "questionNumber": 22,
    "category": "Inverted third conditional",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Had it not been for the rain, the match __________ played.",
    "options": [
      "would have been",
      "had been",
      "would be"
    ],
    "correctIndex": 0,
    "englishExplanation": "Inverted conditional: Had it not been for rain, match would have been played. Not: had been / would be.",
    "urduExplanation": "تیسری شرط کے پیسو میں \"would have been played\" آتا ہے۔",
    "baseSentenceKey": "haditnotbeenfortherainthematchplayed"
  },
  {
    "id": "grammar-t24-q23",
    "pdfNumber": 598,
    "testNumber": 24,
    "questionNumber": 23,
    "category": "Inverted first conditional (imperative)",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Should the alarm ring, __________ the building at once.",
    "options": [
      "to leave",
      "leaving",
      "leave"
    ],
    "correctIndex": 2,
    "englishExplanation": "Inverted conditional: Should the alarm ring, leave the building at once (imperative). Not: to leave / leaving.",
    "urduExplanation": "حکمیہ نتیجے کے لیے پہلی شکل \"leave\" آتی ہے۔",
    "baseSentenceKey": "shouldthealarmringthebuildingatonce"
  },
  {
    "id": "grammar-t24-q24",
    "pdfNumber": 599,
    "testNumber": 24,
    "questionNumber": 24,
    "category": "Cleft sentences",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "It was in 2015 __________ they moved here.",
    "options": [
      "what",
      "that",
      "which"
    ],
    "correctIndex": 1,
    "englishExplanation": "Cleft sentences: It was in 2015 that they moved here. Not: what / which.",
    "urduExplanation": "وقت کی تاکید میں \"It was ... that\" آتا ہے۔",
    "baseSentenceKey": "itwasin2015theymovedhere"
  },
  {
    "id": "grammar-t24-q25",
    "pdfNumber": 600,
    "testNumber": 24,
    "questionNumber": 25,
    "category": "Inversion with No longer",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "No longer __________ the old rules apply.",
    "options": [
      "are",
      "do",
      "does"
    ],
    "correctIndex": 1,
    "englishExplanation": "Inversion: No longer do the old rules apply (plural rules). Not: are / does.",
    "urduExplanation": "\"No longer\" کے بعد جمع اسم کے ساتھ \"do\" آتا ہے۔",
    "baseSentenceKey": "nolongertheoldrulesapply"
  },
  {
    "id": "grammar-t25-q1",
    "pdfNumber": 601,
    "testNumber": 25,
    "questionNumber": 1,
    "category": "Have / Has",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "My uncle __________ a shop in the town centre.",
    "options": [
      "have",
      "has",
      "is"
    ],
    "correctIndex": 1,
    "englishExplanation": "Have / Has: singular subject My uncle takes has. Not: have / is.",
    "urduExplanation": "واحد فاعل کے ساتھ \"has\" آتا ہے۔",
    "baseSentenceKey": "myuncleashopinthetowncentre"
  },
  {
    "id": "grammar-t25-q2",
    "pdfNumber": 602,
    "testNumber": 25,
    "questionNumber": 2,
    "category": "Question words",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "__________ are you going? - To the market.",
    "options": [
      "Where",
      "When",
      "Who"
    ],
    "correctIndex": 0,
    "englishExplanation": "Question words: Where asks about place (To the market). Not: When / Who.",
    "urduExplanation": "جگہ کے جواب کے لیے \"Where\" آتا ہے۔",
    "baseSentenceKey": "areyougoingtothemarket"
  },
  {
    "id": "grammar-t25-q3",
    "pdfNumber": 603,
    "testNumber": 25,
    "questionNumber": 3,
    "category": "Present simple",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "I __________ a glass of milk every night.",
    "options": [
      "drink",
      "drinking",
      "drinks"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present simple: I drink milk every night. Not: drinking / drinks.",
    "urduExplanation": "معمول کے لیے فعل کی پہلی شکل \"drink\" آتی ہے۔",
    "baseSentenceKey": "iaglassofmilkeverynight"
  },
  {
    "id": "grammar-t25-q4",
    "pdfNumber": 604,
    "testNumber": 25,
    "questionNumber": 4,
    "category": "Prepositions of place",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "The keys are __________ the table.",
    "options": [
      "at",
      "for",
      "on"
    ],
    "correctIndex": 2,
    "englishExplanation": "Prepositions: on the table. Not: at / for.",
    "urduExplanation": "میز پر ہونے کے لیے \"on\" آتا ہے۔",
    "baseSentenceKey": "thekeysarethetable"
  },
  {
    "id": "grammar-t25-q5",
    "pdfNumber": 605,
    "testNumber": 25,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "We __________ to a concert last Friday.",
    "options": [
      "gone",
      "go",
      "went"
    ],
    "correctIndex": 2,
    "englishExplanation": "Past simple: went to a concert last Friday. Not: gone / go.",
    "urduExplanation": "ماضی کے وقت کے لیے \"went\" آتا ہے۔",
    "baseSentenceKey": "wetoaconcertlastfriday"
  },
  {
    "id": "grammar-t25-q6",
    "pdfNumber": 606,
    "testNumber": 25,
    "questionNumber": 6,
    "category": "Comparatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "My sister is __________ than my brother.",
    "options": [
      "more tall",
      "taller",
      "tallest"
    ],
    "correctIndex": 1,
    "englishExplanation": "Comparatives: taller than my brother. Not: more tall / tallest.",
    "urduExplanation": "موازنے کے لیے \"taller\" آتا ہے۔",
    "baseSentenceKey": "mysisteristhanmybrother"
  },
  {
    "id": "grammar-t25-q7",
    "pdfNumber": 607,
    "testNumber": 25,
    "questionNumber": 7,
    "category": "Future prediction with evidence",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Watch out! That car __________ hit us.",
    "options": [
      "is going to",
      "will to",
      "going"
    ],
    "correctIndex": 0,
    "englishExplanation": "Future forms: That car is going to hit us. Not: will to / going.",
    "urduExplanation": "فوری خطرے کی پیش گوئی کے لیے \"is going to\" آتا ہے۔",
    "baseSentenceKey": "watchoutthatcarhitus"
  },
  {
    "id": "grammar-t25-q8",
    "pdfNumber": 608,
    "testNumber": 25,
    "questionNumber": 8,
    "category": "Quantifiers in negative",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "There aren't __________ buses on Sundays.",
    "options": [
      "much",
      "a little",
      "many"
    ],
    "correctIndex": 2,
    "englishExplanation": "Quantifiers: many buses (countable plural in negative). Not: much / a little.",
    "urduExplanation": "قابل شمار جمع کے منفی میں \"many\" آتا ہے۔",
    "baseSentenceKey": "therearentbusesonsundays"
  },
  {
    "id": "grammar-t25-q9",
    "pdfNumber": 609,
    "testNumber": 25,
    "questionNumber": 9,
    "category": "Prepositional adjectives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She is afraid __________ heights.",
    "options": [
      "at",
      "of",
      "from"
    ],
    "correctIndex": 1,
    "englishExplanation": "Prepositions: afraid of heights. Not: at / from.",
    "urduExplanation": "\"afraid of\" درست پریپوزیشن ہے۔",
    "baseSentenceKey": "sheisafraidheights"
  },
  {
    "id": "grammar-t25-q10",
    "pdfNumber": 610,
    "testNumber": 25,
    "questionNumber": 10,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I __________ a wonderful film on TV last night.",
    "options": [
      "watched",
      "have watched",
      "watch"
    ],
    "correctIndex": 0,
    "englishExplanation": "Past simple: watched last night. Not: have watched / watch.",
    "urduExplanation": "گزشتہ رات کے لیے Past simple (\"watched\") آتا ہے۔",
    "baseSentenceKey": "iawonderfulfilmontvlastnight"
  },
  {
    "id": "grammar-t25-q11",
    "pdfNumber": 611,
    "testNumber": 25,
    "questionNumber": 11,
    "category": "Modals + base verb",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Can you __________ me the way to the bus station?",
    "options": [
      "show",
      "showing",
      "shows"
    ],
    "correctIndex": 0,
    "englishExplanation": "Modals: Can you show me the way. Not: showing / shows.",
    "urduExplanation": "\"Can you\" کے بعد بیس فارم \"show\" آتی ہے۔",
    "baseSentenceKey": "canyoumethewaytothebusstation"
  },
  {
    "id": "grammar-t25-q12",
    "pdfNumber": 612,
    "testNumber": 25,
    "questionNumber": 12,
    "category": "Present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I __________ my ticket, so I can't enter.",
    "options": [
      "am losing",
      "lose",
      "have lost"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present perfect: have lost my ticket (present result). Not: am losing / lose.",
    "urduExplanation": "موجودہ نتیجے کے ساتھ \"have lost\" آتا ہے۔",
    "baseSentenceKey": "imyticketsoicantenter"
  },
  {
    "id": "grammar-t25-q13",
    "pdfNumber": 613,
    "testNumber": 25,
    "questionNumber": 13,
    "category": "Zero conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If you press that switch, the fan __________.",
    "options": [
      "started",
      "would start",
      "starts"
    ],
    "correctIndex": 2,
    "englishExplanation": "Zero conditional: If you press, the fan starts. Not: started / would start.",
    "urduExplanation": "سائنسی/میکانیکی سچائی کے لیے Present simple (\"starts\") آتا ہے۔",
    "baseSentenceKey": "ifyoupressthatswitchthefan"
  },
  {
    "id": "grammar-t25-q14",
    "pdfNumber": 614,
    "testNumber": 25,
    "questionNumber": 14,
    "category": "Passive voice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "This carpet __________ in India.",
    "options": [
      "has made",
      "made",
      "was made"
    ],
    "correctIndex": 2,
    "englishExplanation": "Passive voice: was made in India. Not: has made / made.",
    "urduExplanation": "ماضی کے مجہول کے لیے \"was made\" آتا ہے۔",
    "baseSentenceKey": "thiscarpetinindia"
  },
  {
    "id": "grammar-t25-q15",
    "pdfNumber": 615,
    "testNumber": 25,
    "questionNumber": 15,
    "category": "Indirect yes/no questions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He asked me __________ I wanted to join them.",
    "options": [
      "what",
      "that",
      "if"
    ],
    "correctIndex": 2,
    "englishExplanation": "Indirect questions: asked me if I wanted to join them. Not: what / that.",
    "urduExplanation": "ہاں یا نہ کے بالواسطہ سوال میں \"if\" آتا ہے۔",
    "baseSentenceKey": "heaskedmeiwantedtojointhem"
  },
  {
    "id": "grammar-t25-q16",
    "pdfNumber": 616,
    "testNumber": 25,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She's the nurse __________ looked after my father.",
    "options": [
      "who",
      "whom",
      "whose"
    ],
    "correctIndex": 0,
    "englishExplanation": "Relative clauses: the nurse who looked after. Not: whom / whose.",
    "urduExplanation": "انسان کے فاعلی صلے کے لیے \"who\" آتا ہے۔",
    "baseSentenceKey": "shesthenurselookedaftermyfather"
  },
  {
    "id": "grammar-t25-q17",
    "pdfNumber": 617,
    "testNumber": 25,
    "questionNumber": 17,
    "category": "Phrasal verbs / Verb patterns",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "We ended up __________ home because of the storm.",
    "options": [
      "to stay",
      "stay",
      "staying"
    ],
    "correctIndex": 2,
    "englishExplanation": "Verb patterns: end up + gerund (ended up staying home). Not: to stay / stay.",
    "urduExplanation": "\"ended up\" کے بعد gerund (\"staying\") آتا ہے۔",
    "baseSentenceKey": "weendeduphomebecauseofthestorm"
  },
  {
    "id": "grammar-t25-q18",
    "pdfNumber": 618,
    "testNumber": 25,
    "questionNumber": 18,
    "category": "Prepositional adjectives",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He is capable __________ solving the problem himself.",
    "options": [
      "to",
      "for",
      "of"
    ],
    "correctIndex": 2,
    "englishExplanation": "Prepositions: capable of solving. Not: to / for.",
    "urduExplanation": "\"capable of\" درست پریپوزیشن ہے۔",
    "baseSentenceKey": "heiscapablesolvingtheproblemhimself"
  },
  {
    "id": "grammar-t25-q19",
    "pdfNumber": 619,
    "testNumber": 25,
    "questionNumber": 19,
    "category": "Modals of deduction",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "They __________ be at work; their car is in the drive.",
    "options": [
      "needn't",
      "must",
      "can't"
    ],
    "correctIndex": 2,
    "englishExplanation": "Modals of deduction: can't be at work because their car is in the drive at home. Not: needn't / must.",
    "urduExplanation": "منفی منطقی نتیجے کے لیے \"can't be\" آتا ہے۔",
    "baseSentenceKey": "theybeatworktheircarisinthedrive"
  },
  {
    "id": "grammar-t25-q20",
    "pdfNumber": 620,
    "testNumber": 25,
    "questionNumber": 20,
    "category": "Past continuous",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She __________ when the doorbell rang.",
    "options": [
      "was cooking",
      "has cooked",
      "cooks"
    ],
    "correctIndex": 0,
    "englishExplanation": "Past continuous: was cooking when doorbell rang. Not: has cooked / cooks.",
    "urduExplanation": "ماضی کے دوران کام کے لیے \"was cooking\" آتا ہے۔",
    "baseSentenceKey": "shewhenthedoorbellrang"
  },
  {
    "id": "grammar-t25-q21",
    "pdfNumber": 621,
    "testNumber": 25,
    "questionNumber": 21,
    "category": "Wishes about past",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I wish you __________ me about the meeting yesterday.",
    "options": [
      "told",
      "would tell",
      "had told"
    ],
    "correctIndex": 2,
    "englishExplanation": "Wishes: wish you had told me yesterday. Not: told / would tell.",
    "urduExplanation": "گزشتہ کل کے پچھتاوے کے لیے \"had told\" آتا ہے۔",
    "baseSentenceKey": "iwishyoumeaboutthemeetingyesterday"
  },
  {
    "id": "grammar-t25-q22",
    "pdfNumber": 622,
    "testNumber": 25,
    "questionNumber": 22,
    "category": "Inversion with Never",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Never __________ so nervous before a match.",
    "options": [
      "have I felt",
      "I have felt",
      "I felt"
    ],
    "correctIndex": 0,
    "englishExplanation": "Inversion: Never have I felt so nervous. Not: I have felt / I felt.",
    "urduExplanation": "\"Never\" سے شروع ہونے پر \"have I felt\" آتا ہے۔",
    "baseSentenceKey": "neversonervousbeforeamatch"
  },
  {
    "id": "grammar-t25-q23",
    "pdfNumber": 623,
    "testNumber": 25,
    "questionNumber": 23,
    "category": "Relative clauses with prepositions",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "She is the colleague __________ I share an office.",
    "options": [
      "who with",
      "with whom",
      "whom with"
    ],
    "correctIndex": 1,
    "englishExplanation": "Prepositional relative: the colleague with whom I share an office. Not: who with / whom with.",
    "urduExplanation": "\"with whom\" درست ربط ہے۔",
    "baseSentenceKey": "sheisthecolleagueishareanoffice"
  },
  {
    "id": "grammar-t25-q24",
    "pdfNumber": 624,
    "testNumber": 25,
    "questionNumber": 24,
    "category": "Expressions + gerund",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "There is little point __________ about it now.",
    "options": [
      "in worrying",
      "worry",
      "to worry"
    ],
    "correctIndex": 0,
    "englishExplanation": "Expressions: little point in worrying about it. Not: worry / to worry.",
    "urduExplanation": "\"point in worrying\" درست اصطلاح ہے۔",
    "baseSentenceKey": "thereislittlepointaboutitnow"
  },
  {
    "id": "grammar-t25-q25",
    "pdfNumber": 625,
    "testNumber": 25,
    "questionNumber": 25,
    "category": "Inversion with Not only",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Not only __________ rude, he was also late.",
    "options": [
      "was he",
      "is he",
      "he was"
    ],
    "correctIndex": 0,
    "englishExplanation": "Inversion: Not only was he rude, he was also late. Not: is he / he was.",
    "urduExplanation": "ماضی کی تاکید میں Inversion \"was he\" آتی ہے۔",
    "baseSentenceKey": "notonlyrudehewasalsolate"
  },
  {
    "id": "grammar-t26-q1",
    "pdfNumber": 626,
    "testNumber": 26,
    "questionNumber": 1,
    "category": "Verb be",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Our new neighbours __________ from Iran.",
    "options": [
      "am",
      "is",
      "are"
    ],
    "correctIndex": 2,
    "englishExplanation": "Verb be: plural subject Our new neighbours takes are. Not: am / is.",
    "urduExplanation": "جمع فاعل کے ساتھ \"are\" آتا ہے۔",
    "baseSentenceKey": "ournewneighboursfromiran"
  },
  {
    "id": "grammar-t26-q2",
    "pdfNumber": 627,
    "testNumber": 26,
    "questionNumber": 2,
    "category": "Question forms",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Where __________ he buy his bread?",
    "options": [
      "does",
      "do",
      "is"
    ],
    "correctIndex": 0,
    "englishExplanation": "Question forms: Where does he buy his bread. Not: do / is.",
    "urduExplanation": "واحد فاعل کے سوال میں \"does\" آتا ہے۔",
    "baseSentenceKey": "wherehebuyhisbread"
  },
  {
    "id": "grammar-t26-q3",
    "pdfNumber": 628,
    "testNumber": 26,
    "questionNumber": 3,
    "category": "Plural nouns",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "She has two __________.",
    "options": [
      "brothers",
      "brotheres",
      "brother"
    ],
    "correctIndex": 0,
    "englishExplanation": "Plural nouns: regular plural brothers. Not: brotheres / brother.",
    "urduExplanation": "جمع اسم \"brothers\" ہے۔",
    "baseSentenceKey": "shehastwo"
  },
  {
    "id": "grammar-t26-q4",
    "pdfNumber": 629,
    "testNumber": 26,
    "questionNumber": 4,
    "category": "Phrasal verbs / Imperatives",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Please sit __________ here, next to me.",
    "options": [
      "down",
      "at",
      "on"
    ],
    "correctIndex": 0,
    "englishExplanation": "Phrasal verbs: sit down here. Not: at / on.",
    "urduExplanation": "\"sit down\" درست فعل ہے۔",
    "baseSentenceKey": "pleasesitherenexttome"
  },
  {
    "id": "grammar-t26-q5",
    "pdfNumber": 630,
    "testNumber": 26,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I __________ a postcard to my friend last week.",
    "options": [
      "send",
      "sending",
      "sent"
    ],
    "correctIndex": 2,
    "englishExplanation": "Past simple: irregular sent with last week. Not: send / sending.",
    "urduExplanation": "ماضی کے لیے \"sent\" آتا ہے۔",
    "baseSentenceKey": "iapostcardtomyfriendlastweek"
  },
  {
    "id": "grammar-t26-q6",
    "pdfNumber": 631,
    "testNumber": 26,
    "questionNumber": 6,
    "category": "Superlatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Ahmed is the __________ player in our team.",
    "options": [
      "fast",
      "fastest",
      "faster"
    ],
    "correctIndex": 1,
    "englishExplanation": "Superlatives: the fastest player in our team. Not: fast / faster.",
    "urduExplanation": "سپرلیٹو کے لیے \"fastest\" آتا ہے۔",
    "baseSentenceKey": "ahmedistheplayerinourteam"
  },
  {
    "id": "grammar-t26-q7",
    "pdfNumber": 632,
    "testNumber": 26,
    "questionNumber": 7,
    "category": "Past continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She __________ her hair when the phone rang.",
    "options": [
      "was washing",
      "washes",
      "has washed"
    ],
    "correctIndex": 0,
    "englishExplanation": "Past continuous: was washing her hair when phone rang. Not: washes / has washed.",
    "urduExplanation": "ماضی کے جاری عمل کے لیے \"was washing\" آتا ہے۔",
    "baseSentenceKey": "sheherhairwhenthephonerang"
  },
  {
    "id": "grammar-t26-q8",
    "pdfNumber": 633,
    "testNumber": 26,
    "questionNumber": 8,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "We need __________ rice for tonight's dinner.",
    "options": [
      "a",
      "some",
      "many"
    ],
    "correctIndex": 1,
    "englishExplanation": "Quantifiers: some rice with uncountable noun in affirmative. Not: a / many.",
    "urduExplanation": "غیر معدود اسم کے لیے \"some\" آتا ہے۔",
    "baseSentenceKey": "weneedricefortonightsdinner"
  },
  {
    "id": "grammar-t26-q9",
    "pdfNumber": 634,
    "testNumber": 26,
    "questionNumber": 9,
    "category": "Prepositions of time",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "The shop closes __________ six o'clock.",
    "options": [
      "on",
      "in",
      "at"
    ],
    "correctIndex": 2,
    "englishExplanation": "Prepositions: at six o'clock for clock times. Not: on / in.",
    "urduExplanation": "گھڑی کے وقت کے ساتھ \"at\" آتا ہے۔",
    "baseSentenceKey": "theshopclosessixoclock"
  },
  {
    "id": "grammar-t26-q10",
    "pdfNumber": 635,
    "testNumber": 26,
    "questionNumber": 10,
    "category": "Modals + base verb",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I'm sorry, I can't __________ you tonight.",
    "options": [
      "helps",
      "help",
      "to help"
    ],
    "correctIndex": 1,
    "englishExplanation": "Modals: can't help you tonight (base verb after modal). Not: helps / to help.",
    "urduExplanation": "\"can't\" کے بعد بیس فارم \"help\" آتی ہے۔",
    "baseSentenceKey": "imsorryicantyoutonight"
  },
  {
    "id": "grammar-t26-q11",
    "pdfNumber": 636,
    "testNumber": 26,
    "questionNumber": 11,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "They __________ a new car last month.",
    "options": [
      "buy",
      "buying",
      "bought"
    ],
    "correctIndex": 2,
    "englishExplanation": "Past simple: irregular bought with last month. Not: buy / buying.",
    "urduExplanation": "ماضی کے وقت کے لیے \"bought\" آتا ہے۔",
    "baseSentenceKey": "theyanewcarlastmonth"
  },
  {
    "id": "grammar-t26-q12",
    "pdfNumber": 637,
    "testNumber": 26,
    "questionNumber": 12,
    "category": "Present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I __________ here since breakfast time.",
    "options": [
      "was",
      "am",
      "have been"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present perfect: have been here since breakfast time. Not: was / am.",
    "urduExplanation": "\"since\" کے ساتھ تسلسل کے لیے \"have been\" آتا ہے۔",
    "baseSentenceKey": "iheresincebreakfasttime"
  },
  {
    "id": "grammar-t26-q13",
    "pdfNumber": 638,
    "testNumber": 26,
    "questionNumber": 13,
    "category": "First conditional with unless",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "Unless you hurry, you __________ the flight.",
    "options": [
      "will miss",
      "would miss",
      "missed"
    ],
    "correctIndex": 0,
    "englishExplanation": "Conditionals: Unless you hurry, you will miss the flight. Not: would miss / missed.",
    "urduExplanation": "\"Unless\" کی پہلی شرط میں \"will miss\" آتا ہے۔",
    "baseSentenceKey": "unlessyouhurryyoutheflight"
  },
  {
    "id": "grammar-t26-q14",
    "pdfNumber": 639,
    "testNumber": 26,
    "questionNumber": 14,
    "category": "Passive voice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "A new bridge __________ at the moment.",
    "options": [
      "builds",
      "is built",
      "is being built"
    ],
    "correctIndex": 2,
    "englishExplanation": "Passive voice: is being built at the moment. Not: builds / is built.",
    "urduExplanation": "اس وقت جاری مجہول عمل کے لیے \"is being built\" آتا ہے۔",
    "baseSentenceKey": "anewbridgeatthemoment"
  },
  {
    "id": "grammar-t26-q15",
    "pdfNumber": 640,
    "testNumber": 26,
    "questionNumber": 15,
    "category": "Reported speech",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He told me he __________ a new job.",
    "options": [
      "finds",
      "has found",
      "had found"
    ],
    "correctIndex": 2,
    "englishExplanation": "Reported speech: had found (backshift to past perfect). Not: finds / has found.",
    "urduExplanation": "بالواسطہ کلام میں \"had found\" آتا ہے۔",
    "baseSentenceKey": "hetoldmeheanewjob"
  },
  {
    "id": "grammar-t26-q16",
    "pdfNumber": 641,
    "testNumber": 26,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The students __________ passed the test got a prize.",
    "options": [
      "whom",
      "whose",
      "who"
    ],
    "correctIndex": 2,
    "englishExplanation": "Relative clauses: who passed the test (people). Not: whom / whose.",
    "urduExplanation": "فاعل کے صلے کے لیے \"who\" آتا ہے۔",
    "baseSentenceKey": "thestudentspassedthetestgotaprize"
  },
  {
    "id": "grammar-t26-q17",
    "pdfNumber": 642,
    "testNumber": 26,
    "questionNumber": 17,
    "category": "Prepositional adjectives",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She's very keen __________ learning French.",
    "options": [
      "on",
      "for",
      "with"
    ],
    "correctIndex": 0,
    "englishExplanation": "Prepositions: keen on learning French. Not: for / with.",
    "urduExplanation": "\"keen on\" درست پریپوزیشن ہے۔",
    "baseSentenceKey": "shesverykeenlearningfrench"
  },
  {
    "id": "grammar-t26-q18",
    "pdfNumber": 643,
    "testNumber": 26,
    "questionNumber": 18,
    "category": "Verb patterns with suggest",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He suggested __________ a break.",
    "options": [
      "take",
      "taking",
      "to take"
    ],
    "correctIndex": 1,
    "englishExplanation": "Verb patterns: suggest + gerund (taking a break). Not: take / to take.",
    "urduExplanation": "\"suggested taking\" درست بناوٹ ہے۔",
    "baseSentenceKey": "hesuggestedabreak"
  },
  {
    "id": "grammar-t26-q19",
    "pdfNumber": 644,
    "testNumber": 26,
    "questionNumber": 19,
    "category": "Modals of deduction",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "They __________ be tired; they've been travelling all day.",
    "options": [
      "can't",
      "must",
      "needn't"
    ],
    "correctIndex": 1,
    "englishExplanation": "Modals: must be tired; they've been travelling all day. Not: can't / needn't.",
    "urduExplanation": "یقینی نتیجے کے لیے \"must be\" آتا ہے۔",
    "baseSentenceKey": "theybetiredtheyvebeentravellingallday"
  },
  {
    "id": "grammar-t26-q20",
    "pdfNumber": 645,
    "testNumber": 26,
    "questionNumber": 20,
    "category": "Past perfect continuous",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "When I arrived, she __________ for an hour.",
    "options": [
      "has been waiting",
      "was waited",
      "had been waiting"
    ],
    "correctIndex": 2,
    "englishExplanation": "Past perfect continuous: had been waiting for an hour when I arrived. Not: has been waiting / was waited.",
    "urduExplanation": "ماضی میں پہنچنے سے قبل جاری رہنے کے لیے \"had been waiting\" آتا ہے۔",
    "baseSentenceKey": "wheniarrivedsheforanhour"
  },
  {
    "id": "grammar-t26-q21",
    "pdfNumber": 646,
    "testNumber": 26,
    "questionNumber": 21,
    "category": "Verb patterns with regret",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I regret __________ you that your application was rejected.",
    "options": [
      "inform",
      "informing",
      "to inform"
    ],
    "correctIndex": 2,
    "englishExplanation": "Verb patterns: regret to inform you (bad news announcement). Not: inform / informing.",
    "urduExplanation": "افسوسناک اطلاع دینے کے لیے \"regret to inform\" آتا ہے۔",
    "baseSentenceKey": "iregretyouthatyourapplicationwasrejected"
  },
  {
    "id": "grammar-t26-q22",
    "pdfNumber": 647,
    "testNumber": 26,
    "questionNumber": 22,
    "category": "Inversion with Little",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Little __________ they know about the surprise.",
    "options": [
      "did",
      "were",
      "do"
    ],
    "correctIndex": 0,
    "englishExplanation": "Inversion: Little did they know about the surprise. Not: were / do.",
    "urduExplanation": "\"Little\" کے بعد ماضی میں \"did they know\" آتا ہے۔",
    "baseSentenceKey": "littletheyknowaboutthesurprise"
  },
  {
    "id": "grammar-t26-q23",
    "pdfNumber": 648,
    "testNumber": 26,
    "questionNumber": 23,
    "category": "Relative clauses (possessive)",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "The woman __________ opinion I trust most is my mother.",
    "options": [
      "who",
      "whom",
      "whose"
    ],
    "correctIndex": 2,
    "englishExplanation": "Relative clauses: whose opinion I trust most. Not: who / whom.",
    "urduExplanation": "ملکیت کے لیے \"whose\" آتا ہے۔",
    "baseSentenceKey": "thewomanopinionitrustmostismymother"
  },
  {
    "id": "grammar-t26-q24",
    "pdfNumber": 649,
    "testNumber": 26,
    "questionNumber": 24,
    "category": "Preferences with would rather",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I'd rather you __________ anything about it to him.",
    "options": [
      "didn't say",
      "don't say",
      "won't say"
    ],
    "correctIndex": 0,
    "englishExplanation": "Preferences: would rather you didn't say anything. Not: don't say / won't say.",
    "urduExplanation": "\"would rather you\" کے بعد Past simple منفی آتا ہے۔",
    "baseSentenceKey": "idratheryouanythingaboutittohim"
  },
  {
    "id": "grammar-t26-q25",
    "pdfNumber": 650,
    "testNumber": 26,
    "questionNumber": 25,
    "category": "Inversion with Hardly",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Hardly __________ the room when everyone started clapping.",
    "options": [
      "she had entered",
      "had she entered",
      "did she entered"
    ],
    "correctIndex": 1,
    "englishExplanation": "Inversion: Hardly had she entered the room when... Not: she had entered / did she entered.",
    "urduExplanation": "\"Hardly\" کے بعد \"had she entered\" آتا ہے۔",
    "baseSentenceKey": "hardlytheroomwheneveryonestartedclapping"
  },
  {
    "id": "grammar-t27-q1",
    "pdfNumber": 651,
    "testNumber": 27,
    "questionNumber": 1,
    "category": "Verb be",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "My friend __________ a good cook.",
    "options": [
      "have",
      "are",
      "is"
    ],
    "correctIndex": 2,
    "englishExplanation": "Verb be: singular subject My friend takes is. Not: have / are.",
    "urduExplanation": "واحد فاعل کے ساتھ \"is\" آتا ہے۔",
    "baseSentenceKey": "myfriendagoodcook"
  },
  {
    "id": "grammar-t27-q2",
    "pdfNumber": 652,
    "testNumber": 27,
    "questionNumber": 2,
    "category": "Present simple negative",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "I __________ not like cold weather.",
    "options": [
      "do",
      "does",
      "am"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present simple negative: I do not like. Not: does / am.",
    "urduExplanation": "فاعل \"I\" کے ساتھ \"do not\" آتا ہے۔",
    "baseSentenceKey": "inotlikecoldweather"
  },
  {
    "id": "grammar-t27-q3",
    "pdfNumber": 653,
    "testNumber": 27,
    "questionNumber": 3,
    "category": "Question forms",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "How __________ is this jacket? - Fifty dollars.",
    "options": [
      "long",
      "many",
      "much"
    ],
    "correctIndex": 2,
    "englishExplanation": "Question forms: How much is this jacket (price). Not: long / many.",
    "urduExplanation": "قیمت کے لیے \"How much\" آتا ہے۔",
    "baseSentenceKey": "howisthisjacketfiftydollars"
  },
  {
    "id": "grammar-t27-q4",
    "pdfNumber": 654,
    "testNumber": 27,
    "questionNumber": 4,
    "category": "Prepositions of place",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "She puts sugar __________ her tea.",
    "options": [
      "in",
      "at",
      "to"
    ],
    "correctIndex": 0,
    "englishExplanation": "Prepositions: in her tea. Not: at / to.",
    "urduExplanation": "چائے کے اندر کے لیے \"in\" آتا ہے۔",
    "baseSentenceKey": "sheputssugarhertea"
  },
  {
    "id": "grammar-t27-q5",
    "pdfNumber": 655,
    "testNumber": 27,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Rida __________ the museum with her class last week.",
    "options": [
      "visit",
      "visiting",
      "visited"
    ],
    "correctIndex": 2,
    "englishExplanation": "Past simple: visited with last week. Not: visit / visiting.",
    "urduExplanation": "ماضی کے وقت کے لیے \"visited\" آتا ہے۔",
    "baseSentenceKey": "ridathemuseumwithherclasslastweek"
  },
  {
    "id": "grammar-t27-q6",
    "pdfNumber": 656,
    "testNumber": 27,
    "questionNumber": 6,
    "category": "Superlatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "This is the __________ bag in the shop.",
    "options": [
      "cheapest",
      "cheaper",
      "cheap"
    ],
    "correctIndex": 0,
    "englishExplanation": "Superlatives: the cheapest bag in the shop. Not: cheaper / cheap.",
    "urduExplanation": "سب سے سستے کے لیے \"cheapest\" آتا ہے۔",
    "baseSentenceKey": "thisisthebagintheshop"
  },
  {
    "id": "grammar-t27-q7",
    "pdfNumber": 657,
    "testNumber": 27,
    "questionNumber": 7,
    "category": "Present continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Mum __________ dinner in the kitchen right now.",
    "options": [
      "is cooking",
      "cooks",
      "cook"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present continuous: Mum is cooking right now. Not: cooks / cook.",
    "urduExplanation": "اب جاری عمل کے لیے \"is cooking\" آتا ہے۔",
    "baseSentenceKey": "mumdinnerinthekitchenrightnow"
  },
  {
    "id": "grammar-t27-q8",
    "pdfNumber": 658,
    "testNumber": 27,
    "questionNumber": 8,
    "category": "Modals of obligation",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I can't come because I __________ to finish my report.",
    "options": [
      "have",
      "am",
      "has"
    ],
    "correctIndex": 0,
    "englishExplanation": "Modals: I have to finish my report. Not: am / has.",
    "urduExplanation": "لازمیت کے لیے \"have to\" آتا ہے۔",
    "baseSentenceKey": "icantcomebecauseitofinishmyreport"
  },
  {
    "id": "grammar-t27-q9",
    "pdfNumber": 659,
    "testNumber": 27,
    "questionNumber": 9,
    "category": "Quantifiers in negative",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "There isn't __________ cake left for you.",
    "options": [
      "a",
      "any",
      "some"
    ],
    "correctIndex": 1,
    "englishExplanation": "Quantifiers: isn't any cake left. Not: a / some.",
    "urduExplanation": "منفی جملے میں \"any\" آتا ہے۔",
    "baseSentenceKey": "thereisntcakeleftforyou"
  },
  {
    "id": "grammar-t27-q10",
    "pdfNumber": 660,
    "testNumber": 27,
    "questionNumber": 10,
    "category": "Future decisions",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I'm tired, so I __________ go to bed early tonight.",
    "options": [
      "will",
      "do",
      "am"
    ],
    "correctIndex": 0,
    "englishExplanation": "Future: will go to bed early (instant decision). Not: do / am.",
    "urduExplanation": "فوری فیصلے کے لیے \"will\" آتا ہے۔",
    "baseSentenceKey": "imtiredsoigotobedearlytonight"
  },
  {
    "id": "grammar-t27-q11",
    "pdfNumber": 661,
    "testNumber": 27,
    "questionNumber": 11,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "He __________ his phone on the train yesterday.",
    "options": [
      "lost",
      "lose",
      "loses"
    ],
    "correctIndex": 0,
    "englishExplanation": "Past simple: irregular lost with yesterday. Not: lose / loses.",
    "urduExplanation": "ماضی کے لیے \"lost\" آتا ہے۔",
    "baseSentenceKey": "hehisphoneonthetrainyesterday"
  },
  {
    "id": "grammar-t27-q12",
    "pdfNumber": 662,
    "testNumber": 27,
    "questionNumber": 12,
    "category": "Prepositions of time",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "It has been raining __________ morning.",
    "options": [
      "for",
      "since",
      "during"
    ],
    "correctIndex": 1,
    "englishExplanation": "Prepositions: since morning. Not: for / during.",
    "urduExplanation": "صبح سے تسلسل کے لیے \"since\" آتا ہے۔",
    "baseSentenceKey": "ithasbeenrainingmorning"
  },
  {
    "id": "grammar-t27-q13",
    "pdfNumber": 663,
    "testNumber": 27,
    "questionNumber": 13,
    "category": "First conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If the shop is closed, we __________ elsewhere.",
    "options": [
      "would go",
      "will go",
      "went"
    ],
    "correctIndex": 1,
    "englishExplanation": "First conditional: If the shop is closed, we will go elsewhere. Not: would go / went.",
    "urduExplanation": "پہلی شرط میں \"will go\" آتا ہے۔",
    "baseSentenceKey": "iftheshopisclosedweelsewhere"
  },
  {
    "id": "grammar-t27-q14",
    "pdfNumber": 664,
    "testNumber": 27,
    "questionNumber": 14,
    "category": "Passive voice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "English __________ as a second language in many schools.",
    "options": [
      "is teaching",
      "is taught",
      "teaches"
    ],
    "correctIndex": 1,
    "englishExplanation": "Passive voice: is taught as a second language. Not: is teaching / teaches.",
    "urduExplanation": "زبان پڑھائے جانے کے مجہول کے لیے \"is taught\" آتا ہے۔",
    "baseSentenceKey": "englishasasecondlanguageinmanyschools"
  },
  {
    "id": "grammar-t27-q15",
    "pdfNumber": 665,
    "testNumber": 27,
    "questionNumber": 15,
    "category": "Reported requests",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She asked him __________ the music down.",
    "options": [
      "to turn",
      "turning",
      "turn"
    ],
    "correctIndex": 0,
    "englishExplanation": "Reported requests: asked him to turn the music down. Not: turning / turn.",
    "urduExplanation": "درخواست کے لیے \"to turn\" آتا ہے۔",
    "baseSentenceKey": "sheaskedhimthemusicdown"
  },
  {
    "id": "grammar-t27-q16",
    "pdfNumber": 666,
    "testNumber": 27,
    "questionNumber": 16,
    "category": "Relative clauses",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "Is that the singer __________ you met at the airport?",
    "options": [
      "what",
      "whose",
      "that"
    ],
    "correctIndex": 2,
    "englishExplanation": "Relative clauses: that you met at the airport (or who/whom). Here C is that. Not: what / whose.",
    "urduExplanation": "موصولی ضمیر کے لیے \"that\" درست ہے۔",
    "baseSentenceKey": "isthatthesingeryoumetattheairport"
  },
  {
    "id": "grammar-t27-q17",
    "pdfNumber": 667,
    "testNumber": 27,
    "questionNumber": 17,
    "category": "Prepositional verbs",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She's always complaining __________ the noise.",
    "options": [
      "of",
      "for",
      "about"
    ],
    "correctIndex": 2,
    "englishExplanation": "Prepositions: complaining about the noise. Not: of / for.",
    "urduExplanation": "\"complaining about\" درست پریپوزیشن ہے۔",
    "baseSentenceKey": "shesalwayscomplainingthenoise"
  },
  {
    "id": "grammar-t27-q18",
    "pdfNumber": 668,
    "testNumber": 27,
    "questionNumber": 18,
    "category": "Verb patterns with plan",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I'm planning __________ abroad next year.",
    "options": [
      "study",
      "studying",
      "to study"
    ],
    "correctIndex": 2,
    "englishExplanation": "Verb patterns: plan + to-infinitive (to study). Not: study / studying.",
    "urduExplanation": "\"plan to study\" درست بناوٹ ہے۔",
    "baseSentenceKey": "implanningabroadnextyear"
  },
  {
    "id": "grammar-t27-q19",
    "pdfNumber": 669,
    "testNumber": 27,
    "questionNumber": 19,
    "category": "Modals of obligation",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "All employees __________ to sign the contract.",
    "options": [
      "should",
      "have",
      "must"
    ],
    "correctIndex": 1,
    "englishExplanation": "Modals: have to sign the contract (plural subject All employees). Not: should / must (must cannot be followed by to).",
    "urduExplanation": "\"have to\" کے ساتھ to آتا ہے (must to غلط ہے)۔",
    "baseSentenceKey": "allemployeestosignthecontract"
  },
  {
    "id": "grammar-t27-q20",
    "pdfNumber": 670,
    "testNumber": 27,
    "questionNumber": 20,
    "category": "Past perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "Before he became a pilot, he __________ as a driver.",
    "options": [
      "has worked",
      "had worked",
      "was worked"
    ],
    "correctIndex": 1,
    "englishExplanation": "Past perfect: had worked as a driver before he became a pilot. Not: has worked / was worked.",
    "urduExplanation": "ماضی سے قبل کے پیشے کے لیے \"had worked\" آتا ہے۔",
    "baseSentenceKey": "beforehebecameapilotheasadriver"
  },
  {
    "id": "grammar-t27-q21",
    "pdfNumber": 671,
    "testNumber": 27,
    "questionNumber": 21,
    "category": "Third conditional",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "If I __________ about the problem, I would have helped.",
    "options": [
      "knew",
      "have known",
      "had known"
    ],
    "correctIndex": 2,
    "englishExplanation": "Third conditional: If I had known, I would have helped. Not: knew / have known.",
    "urduExplanation": "تیسری شرط میں \"had known\" آتا ہے۔",
    "baseSentenceKey": "ifiabouttheproblemiwouldhavehelped"
  },
  {
    "id": "grammar-t27-q22",
    "pdfNumber": 672,
    "testNumber": 27,
    "questionNumber": 22,
    "category": "Inversion with Seldom",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Seldom __________ such a polite child.",
    "options": [
      "have I met",
      "I met",
      "I have met"
    ],
    "correctIndex": 0,
    "englishExplanation": "Inversion: Seldom have I met such a polite child. Not: I met / I have met.",
    "urduExplanation": "\"Seldom\" کے بعد \"have I met\" آتا ہے۔",
    "baseSentenceKey": "seldomsuchapolitechild"
  },
  {
    "id": "grammar-t27-q23",
    "pdfNumber": 673,
    "testNumber": 27,
    "questionNumber": 23,
    "category": "Subjunctive with as if",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "He spoke as if he __________ the winner already.",
    "options": [
      "has been",
      "is",
      "were"
    ],
    "correctIndex": 2,
    "englishExplanation": "Subjunctive: spoke as if he were the winner already (unreal state). Not: has been / is.",
    "urduExplanation": "\"as if\" کے بعد غیر حقیقی حالت کے لیے \"were\" آتا ہے۔",
    "baseSentenceKey": "hespokeasifhethewinneralready"
  },
  {
    "id": "grammar-t27-q24",
    "pdfNumber": 674,
    "testNumber": 27,
    "questionNumber": 24,
    "category": "Result clauses with so",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "What she said was __________ surprising that nobody spoke.",
    "options": [
      "so",
      "such",
      "too"
    ],
    "correctIndex": 0,
    "englishExplanation": "Result clauses: so surprising that nobody spoke. Not: such / too.",
    "urduExplanation": "نتیجے کے لیے \"so surprising that\" آتا ہے۔",
    "baseSentenceKey": "whatshesaidwassurprisingthatnobodyspoke"
  },
  {
    "id": "grammar-t27-q25",
    "pdfNumber": 675,
    "testNumber": 27,
    "questionNumber": 25,
    "category": "Participle clauses",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Having __________ his work, he went for a walk.",
    "options": [
      "finishing",
      "finished",
      "finish"
    ],
    "correctIndex": 1,
    "englishExplanation": "Participle clauses: Having finished his work, he went for a walk. Not: finishing / finish.",
    "urduExplanation": "مکمل ہونے والے کام کے لیے \"Having finished\" آتا ہے۔",
    "baseSentenceKey": "havinghisworkhewentforawalk"
  },
  {
    "id": "grammar-t28-q1",
    "pdfNumber": 676,
    "testNumber": 28,
    "questionNumber": 1,
    "category": "Verb be",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "The shops __________ open on Mondays.",
    "options": [
      "am",
      "are",
      "is"
    ],
    "correctIndex": 1,
    "englishExplanation": "Verb be: plural subject The shops takes are. Not: am / is.",
    "urduExplanation": "جمع فاعل کے ساتھ \"are\" آتا ہے۔",
    "baseSentenceKey": "theshopsopenonmondays"
  },
  {
    "id": "grammar-t28-q2",
    "pdfNumber": 677,
    "testNumber": 28,
    "questionNumber": 2,
    "category": "Present simple",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Our cousins __________ near the sea.",
    "options": [
      "live",
      "living",
      "lives"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present simple: plural subject Our cousins takes live. Not: living / lives.",
    "urduExplanation": "جمع فاعل کے ساتھ \"live\" آتا ہے۔",
    "baseSentenceKey": "ourcousinsnearthesea"
  },
  {
    "id": "grammar-t28-q3",
    "pdfNumber": 678,
    "testNumber": 28,
    "questionNumber": 3,
    "category": "Possessives",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Is that __________ umbrella?",
    "options": [
      "yours",
      "you",
      "your"
    ],
    "correctIndex": 2,
    "englishExplanation": "Possessives: your umbrella before noun. Not: yours / you.",
    "urduExplanation": "اسم سے پہلے ملکیتی صفت \"your\" آتی ہے۔",
    "baseSentenceKey": "isthatumbrella"
  },
  {
    "id": "grammar-t28-q4",
    "pdfNumber": 679,
    "testNumber": 28,
    "questionNumber": 4,
    "category": "Present continuous",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "A lot of tourists __________ the old fort today.",
    "options": [
      "is visiting",
      "are visiting",
      "visits"
    ],
    "correctIndex": 1,
    "englishExplanation": "Present continuous: A lot of tourists are visiting today. Not: is visiting / visits.",
    "urduExplanation": "سیاحوں کی جمع کے لیے \"are visiting\" آتا ہے۔",
    "baseSentenceKey": "alotoftouriststheoldforttoday"
  },
  {
    "id": "grammar-t28-q5",
    "pdfNumber": 680,
    "testNumber": 28,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "The film __________ at nine last night.",
    "options": [
      "started",
      "starts",
      "start"
    ],
    "correctIndex": 0,
    "englishExplanation": "Past simple: started at nine last night. Not: starts / start.",
    "urduExplanation": "گزشتہ رات کے لیے \"started\" آتا ہے۔",
    "baseSentenceKey": "thefilmatninelastnight"
  },
  {
    "id": "grammar-t28-q6",
    "pdfNumber": 681,
    "testNumber": 28,
    "questionNumber": 6,
    "category": "Comparatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Online shopping is __________ than going to the market.",
    "options": [
      "most convenient",
      "more convenient",
      "convenienter"
    ],
    "correctIndex": 1,
    "englishExplanation": "Comparatives: more convenient than. Not: most convenient / convenienter.",
    "urduExplanation": "طویل صفت کے موازنے میں \"more convenient\" آتا ہے۔",
    "baseSentenceKey": "onlineshoppingisthangoingtothemarket"
  },
  {
    "id": "grammar-t28-q7",
    "pdfNumber": 682,
    "testNumber": 28,
    "questionNumber": 7,
    "category": "Past continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I __________ my breakfast when you called.",
    "options": [
      "have",
      "am having",
      "was having"
    ],
    "correctIndex": 2,
    "englishExplanation": "Past continuous: was having breakfast when you called. Not: have / am having.",
    "urduExplanation": "ماضی کے عمل کے لیے \"was having\" آتا ہے۔",
    "baseSentenceKey": "imybreakfastwhenyoucalled"
  },
  {
    "id": "grammar-t28-q8",
    "pdfNumber": 683,
    "testNumber": 28,
    "questionNumber": 8,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She doesn't eat __________ meat.",
    "options": [
      "a few",
      "much",
      "many"
    ],
    "correctIndex": 1,
    "englishExplanation": "Quantifiers: much meat (uncountable in negative). Not: a few / many.",
    "urduExplanation": "غیر معدود اسم \"meat\" کے ساتھ \"much\" آتا ہے۔",
    "baseSentenceKey": "shedoesnteatmeat"
  },
  {
    "id": "grammar-t28-q9",
    "pdfNumber": 684,
    "testNumber": 28,
    "questionNumber": 9,
    "category": "Offers of help",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Don't worry; I __________ help you with the bags.",
    "options": [
      "do",
      "will",
      "am"
    ],
    "correctIndex": 1,
    "englishExplanation": "Future forms: I will help you with the bags. Not: do / am.",
    "urduExplanation": "مدد کی پیشکش کے لیے \"will\" آتا ہے۔",
    "baseSentenceKey": "dontworryihelpyouwiththebags"
  },
  {
    "id": "grammar-t28-q10",
    "pdfNumber": 685,
    "testNumber": 28,
    "questionNumber": 10,
    "category": "Linkers of reason",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "We went to bed early __________ we were tired.",
    "options": [
      "but",
      "because",
      "so"
    ],
    "correctIndex": 1,
    "englishExplanation": "Linkers: because we were tired. Not: but / so.",
    "urduExplanation": "وجہ بتانے کے لیے \"because\" آتا ہے۔",
    "baseSentenceKey": "wewenttobedearlyweweretired"
  },
  {
    "id": "grammar-t28-q11",
    "pdfNumber": 686,
    "testNumber": 28,
    "questionNumber": 11,
    "category": "Time clauses",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "I'll text you __________ I get there.",
    "options": [
      "when",
      "during",
      "since"
    ],
    "correctIndex": 0,
    "englishExplanation": "Time clauses: when I get there. Not: during / since.",
    "urduExplanation": "وقت کے رابطے کے لیے \"when\" آتا ہے۔",
    "baseSentenceKey": "illtextyouigetthere"
  },
  {
    "id": "grammar-t28-q12",
    "pdfNumber": 687,
    "testNumber": 28,
    "questionNumber": 12,
    "category": "Present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He __________ his arm, so he can't play today.",
    "options": [
      "breaks",
      "is breaking",
      "has broken"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present perfect: has broken his arm (present result: can't play). Not: breaks / is breaking.",
    "urduExplanation": "موجودہ اثر کے ساتھ \"has broken\" آتا ہے۔",
    "baseSentenceKey": "hehisarmsohecantplaytoday"
  },
  {
    "id": "grammar-t28-q13",
    "pdfNumber": 688,
    "testNumber": 28,
    "questionNumber": 13,
    "category": "Second conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If I __________ rich, I'd buy a big house.",
    "options": [
      "will be",
      "were",
      "am"
    ],
    "correctIndex": 1,
    "englishExplanation": "Second conditional: If I were rich, I'd buy. Not: will be / am.",
    "urduExplanation": "دوسری شرط میں \"were\" آتا ہے۔",
    "baseSentenceKey": "ifirichidbuyabighouse"
  },
  {
    "id": "grammar-t28-q14",
    "pdfNumber": 689,
    "testNumber": 28,
    "questionNumber": 14,
    "category": "Passive voice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The bread __________ fresh every morning.",
    "options": [
      "baking",
      "is baked",
      "bakes"
    ],
    "correctIndex": 1,
    "englishExplanation": "Passive voice: is baked fresh every morning. Not: baking / bakes.",
    "urduExplanation": "روزانہ کے مجہول عمل کے لیے \"is baked\" آتا ہے۔",
    "baseSentenceKey": "thebreadfresheverymorning"
  },
  {
    "id": "grammar-t28-q15",
    "pdfNumber": 690,
    "testNumber": 28,
    "questionNumber": 15,
    "category": "Reported speech",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She said she __________ the film twice.",
    "options": [
      "has seen",
      "had seen",
      "sees"
    ],
    "correctIndex": 1,
    "englishExplanation": "Reported speech: had seen (backshift to past perfect). Not: has seen / sees.",
    "urduExplanation": "بالواسطہ گفتگو میں \"had seen\" آتا ہے۔",
    "baseSentenceKey": "shesaidshethefilmtwice"
  },
  {
    "id": "grammar-t28-q16",
    "pdfNumber": 691,
    "testNumber": 28,
    "questionNumber": 16,
    "category": "Relative adverbs",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "That is the shop __________ I bought my shoes.",
    "options": [
      "where",
      "whose",
      "who"
    ],
    "correctIndex": 0,
    "englishExplanation": "Relative adverbs: the shop where I bought my shoes. Not: whose / who.",
    "urduExplanation": "جگہ کے لیے \"where\" آتا ہے۔",
    "baseSentenceKey": "thatistheshopiboughtmyshoes"
  },
  {
    "id": "grammar-t28-q17",
    "pdfNumber": 692,
    "testNumber": 28,
    "questionNumber": 17,
    "category": "Prepositions with good",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He's good __________ fixing computers.",
    "options": [
      "for",
      "at",
      "in"
    ],
    "correctIndex": 1,
    "englishExplanation": "Prepositions: good at fixing computers. Not: for / in.",
    "urduExplanation": "\"good at\" درست پریپوزیشن ہے۔",
    "baseSentenceKey": "hesgoodfixingcomputers"
  },
  {
    "id": "grammar-t28-q18",
    "pdfNumber": 693,
    "testNumber": 28,
    "questionNumber": 18,
    "category": "Verb patterns with avoid",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She avoids __________ in public.",
    "options": [
      "speak",
      "to speak",
      "speaking"
    ],
    "correctIndex": 2,
    "englishExplanation": "Verb patterns: avoid + gerund (speaking). Not: speak / to speak.",
    "urduExplanation": "\"avoids speaking\" درست بناوٹ ہے۔",
    "baseSentenceKey": "sheavoidsinpublic"
  },
  {
    "id": "grammar-t28-q19",
    "pdfNumber": 694,
    "testNumber": 28,
    "questionNumber": 19,
    "category": "Modals of impossibility",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "It __________ be Sara at the door; she's abroad.",
    "options": [
      "can't",
      "must",
      "should"
    ],
    "correctIndex": 0,
    "englishExplanation": "Modals: can't be Sara at the door; she's abroad. Not: must / should.",
    "urduExplanation": "نا ممکن ہونے کے منطقی نتیجے کے لیے \"can't\" آتا ہے۔",
    "baseSentenceKey": "itbesaraatthedoorshesabroad"
  },
  {
    "id": "grammar-t28-q20",
    "pdfNumber": 695,
    "testNumber": 28,
    "questionNumber": 20,
    "category": "Past perfect continuous",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The grass was wet because it __________ all night.",
    "options": [
      "has been raining",
      "had been raining",
      "was rain"
    ],
    "correctIndex": 1,
    "englishExplanation": "Past perfect continuous: had been raining all night explaining why grass was wet. Not: has been raining / was rain.",
    "urduExplanation": "ماضی کے اثر کی وجہ کے لیے \"had been raining\" آتا ہے۔",
    "baseSentenceKey": "thegrasswaswetbecauseitallnight"
  },
  {
    "id": "grammar-t28-q21",
    "pdfNumber": 696,
    "testNumber": 28,
    "questionNumber": 21,
    "category": "Wishes with would",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I wish he __________ so fast when he drives.",
    "options": [
      "didn't went",
      "wouldn't go",
      "doesn't go"
    ],
    "correctIndex": 1,
    "englishExplanation": "Wishes: wish he wouldn't go so fast (annoyance at habit). Not: didn't went / doesn't go.",
    "urduExplanation": "ناگواری کے اظہار کے لیے \"wouldn't go\" آتا ہے۔",
    "baseSentenceKey": "iwishhesofastwhenhedrives"
  },
  {
    "id": "grammar-t28-q22",
    "pdfNumber": 697,
    "testNumber": 28,
    "questionNumber": 22,
    "category": "Inversion with Only when",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Only when I got home __________ my keys were missing.",
    "options": [
      "noticed I",
      "I noticed",
      "did I notice"
    ],
    "correctIndex": 2,
    "englishExplanation": "Inversion: Only when I got home did I notice. Not: noticed I / I noticed.",
    "urduExplanation": "\"Only when\" کے بعد سوالیہ ترتیب \"did I notice\" آتی ہے۔",
    "baseSentenceKey": "onlywhenigothomemykeysweremissing"
  },
  {
    "id": "grammar-t28-q23",
    "pdfNumber": 698,
    "testNumber": 28,
    "questionNumber": 23,
    "category": "Relative clauses (possessive)",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "The house __________ roof is red belongs to my uncle.",
    "options": [
      "who",
      "which",
      "whose"
    ],
    "correctIndex": 2,
    "englishExplanation": "Relative clauses: whose roof is red. Not: who / which.",
    "urduExplanation": "ملکیت کے لیے \"whose\" آتا ہے۔",
    "baseSentenceKey": "thehouseroofisredbelongstomyuncle"
  },
  {
    "id": "grammar-t28-q24",
    "pdfNumber": 699,
    "testNumber": 28,
    "questionNumber": 24,
    "category": "Participle clauses",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Not having a ticket, he __________ to wait outside.",
    "options": [
      "has",
      "had",
      "having"
    ],
    "correctIndex": 1,
    "englishExplanation": "Participle clauses: Not having a ticket, he had to wait outside. Not: has / having.",
    "urduExplanation": "ماضی کے مرکزی جملے میں \"had\" آتا ہے۔",
    "baseSentenceKey": "nothavingatickethetowaitoutside"
  },
  {
    "id": "grammar-t28-q25",
    "pdfNumber": 700,
    "testNumber": 28,
    "questionNumber": 25,
    "category": "Parallel comparatives",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "The harder you work, __________ you will be.",
    "options": [
      "most successful",
      "the more successful",
      "more successful"
    ],
    "correctIndex": 1,
    "englishExplanation": "Parallel comparatives: The harder you work, the more successful you will be. Not: most successful / more successful.",
    "urduExplanation": "\"The harder..., the more successful...\" درست ہے۔",
    "baseSentenceKey": "theharderyouworkyouwillbe"
  },
  {
    "id": "grammar-t29-q1",
    "pdfNumber": 701,
    "testNumber": 29,
    "questionNumber": 1,
    "category": "Present simple",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "I __________ my bike to the office every day.",
    "options": [
      "ride",
      "rides",
      "riding"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present simple: I ride my bike every day. Not: rides / riding.",
    "urduExplanation": "فاعل \"I\" کے ساتھ \"ride\" آتا ہے۔",
    "baseSentenceKey": "imybiketotheofficeeveryday"
  },
  {
    "id": "grammar-t29-q2",
    "pdfNumber": 702,
    "testNumber": 29,
    "questionNumber": 2,
    "category": "Question words",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "__________ is the nearest hospital?",
    "options": [
      "Who",
      "Why",
      "Where"
    ],
    "correctIndex": 2,
    "englishExplanation": "Question words: Where is the nearest hospital. Not: Who / Why.",
    "urduExplanation": "جگہ کے لیے \"Where\" آتا ہے۔",
    "baseSentenceKey": "isthenearesthospital"
  },
  {
    "id": "grammar-t29-q3",
    "pdfNumber": 703,
    "testNumber": 29,
    "questionNumber": 3,
    "category": "Demonstrative with be",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Those __________ my brother's shoes.",
    "options": [
      "are",
      "am",
      "is"
    ],
    "correctIndex": 0,
    "englishExplanation": "Demonstratives: Those are my brother's shoes. Not: am / is.",
    "urduExplanation": "جمع اشارے کے لیے \"Those are\" آتا ہے۔",
    "baseSentenceKey": "thosemybrothersshoes"
  },
  {
    "id": "grammar-t29-q4",
    "pdfNumber": 704,
    "testNumber": 29,
    "questionNumber": 4,
    "category": "Prepositions of place",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "She is __________ the kitchen.",
    "options": [
      "in",
      "at",
      "for"
    ],
    "correctIndex": 0,
    "englishExplanation": "Prepositions: in the kitchen. Not: at / for.",
    "urduExplanation": "کمرے کے اندر کے لیے \"in\" آتا ہے۔",
    "baseSentenceKey": "sheisthekitchen"
  },
  {
    "id": "grammar-t29-q5",
    "pdfNumber": 705,
    "testNumber": 29,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "He __________ the car last Sunday.",
    "options": [
      "washed",
      "washes",
      "wash"
    ],
    "correctIndex": 0,
    "englishExplanation": "Past simple: washed the car last Sunday. Not: washes / wash.",
    "urduExplanation": "گزشتہ اتوار کے لیے \"washed\" آتا ہے۔",
    "baseSentenceKey": "hethecarlastsunday"
  },
  {
    "id": "grammar-t29-q6",
    "pdfNumber": 706,
    "testNumber": 29,
    "questionNumber": 6,
    "category": "Comparatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "The sea is __________ in the morning than at night.",
    "options": [
      "calmest",
      "calmer",
      "more calm"
    ],
    "correctIndex": 1,
    "englishExplanation": "Comparatives: calmer in the morning than at night. Not: calmest / more calm.",
    "urduExplanation": "موازنے کے لیے \"calmer\" آتا ہے۔",
    "baseSentenceKey": "theseaisinthemorningthanatnight"
  },
  {
    "id": "grammar-t29-q7",
    "pdfNumber": 707,
    "testNumber": 29,
    "questionNumber": 7,
    "category": "Present continuous",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "The children __________ a film now.",
    "options": [
      "watches",
      "watch",
      "are watching"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present continuous: The children are watching a film now. Not: watches / watch.",
    "urduExplanation": "اس وقت جاری فلم دیکھنے کے لیے \"are watching\" آتا ہے۔",
    "baseSentenceKey": "thechildrenafilmnow"
  },
  {
    "id": "grammar-t29-q8",
    "pdfNumber": 708,
    "testNumber": 29,
    "questionNumber": 8,
    "category": "Quantifiers in questions",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "Do you have __________ plans for tonight?",
    "options": [
      "any",
      "some",
      "a"
    ],
    "correctIndex": 0,
    "englishExplanation": "Quantifiers: Do you have any plans. Not: some / a.",
    "urduExplanation": "سوالیہ جملے میں \"any\" آتا ہے۔",
    "baseSentenceKey": "doyouhaveplansfortonight"
  },
  {
    "id": "grammar-t29-q9",
    "pdfNumber": 709,
    "testNumber": 29,
    "questionNumber": 9,
    "category": "Linkers of cause",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "We stayed at home __________ it was raining.",
    "options": [
      "because",
      "so",
      "but"
    ],
    "correctIndex": 0,
    "englishExplanation": "Linkers: stayed at home because it was raining. Not: so / but.",
    "urduExplanation": "وجہ بتانے کے لیے \"because\" آتا ہے۔",
    "baseSentenceKey": "westayedathomeitwasraining"
  },
  {
    "id": "grammar-t29-q10",
    "pdfNumber": 710,
    "testNumber": 29,
    "questionNumber": 10,
    "category": "Present simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She __________ her mother every day.",
    "options": [
      "call",
      "calls",
      "calling"
    ],
    "correctIndex": 1,
    "englishExplanation": "Present simple: She calls her mother every day. Not: call / calling.",
    "urduExplanation": "فاعل \"She\" کے ساتھ \"calls\" آتا ہے۔",
    "baseSentenceKey": "shehermothereveryday"
  },
  {
    "id": "grammar-t29-q11",
    "pdfNumber": 711,
    "testNumber": 29,
    "questionNumber": 11,
    "category": "Superlatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "He is the __________ talented player in the squad.",
    "options": [
      "much",
      "most",
      "more"
    ],
    "correctIndex": 1,
    "englishExplanation": "Superlatives: the most talented player. Not: much / more.",
    "urduExplanation": "سپرلیٹو کے لیے \"the most talented\" آتا ہے۔",
    "baseSentenceKey": "heisthetalentedplayerinthesquad"
  },
  {
    "id": "grammar-t29-q12",
    "pdfNumber": 712,
    "testNumber": 29,
    "questionNumber": 12,
    "category": "Present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "They __________ married since 2015.",
    "options": [
      "are",
      "were",
      "have been"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present perfect: have been married since 2015. Not: are / were.",
    "urduExplanation": "\"since\" کے ساتھ \"have been\" آتا ہے۔",
    "baseSentenceKey": "theymarriedsince2015"
  },
  {
    "id": "grammar-t29-q13",
    "pdfNumber": 713,
    "testNumber": 29,
    "questionNumber": 13,
    "category": "First conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If she asks me, I __________ her the truth.",
    "options": [
      "will tell",
      "told",
      "would tell"
    ],
    "correctIndex": 0,
    "englishExplanation": "First conditional: If she asks, I will tell her. Not: told / would tell.",
    "urduExplanation": "پہلی شرط میں \"will tell\" آتا ہے۔",
    "baseSentenceKey": "ifsheasksmeiherthetruth"
  },
  {
    "id": "grammar-t29-q14",
    "pdfNumber": 714,
    "testNumber": 29,
    "questionNumber": 14,
    "category": "Passive voice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The letters __________ by the secretary.",
    "options": [
      "type",
      "are typing",
      "are typed"
    ],
    "correctIndex": 2,
    "englishExplanation": "Passive voice: The letters are typed by the secretary. Not: type / are typing.",
    "urduExplanation": "خطوط ٹائپ ہونے کے مجہول کے لیے \"are typed\" آتا ہے۔",
    "baseSentenceKey": "thelettersbythesecretary"
  },
  {
    "id": "grammar-t29-q15",
    "pdfNumber": 715,
    "testNumber": 29,
    "questionNumber": 15,
    "category": "Indirect questions",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She wondered __________ the train would arrive.",
    "options": [
      "what",
      "who",
      "when"
    ],
    "correctIndex": 2,
    "englishExplanation": "Indirect questions: wondered when the train would arrive. Not: what / who.",
    "urduExplanation": "وقت کے استفسار کے لیے \"when\" آتا ہے۔",
    "baseSentenceKey": "shewonderedthetrainwouldarrive"
  },
  {
    "id": "grammar-t29-q16",
    "pdfNumber": 716,
    "testNumber": 29,
    "questionNumber": 16,
    "category": "Relative clauses (possessive)",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I know a boy __________ father is a pilot.",
    "options": [
      "who",
      "which",
      "whose"
    ],
    "correctIndex": 2,
    "englishExplanation": "Relative clauses: a boy whose father is a pilot. Not: who / which.",
    "urduExplanation": "ملکیت کے لیے \"whose\" آتا ہے۔",
    "baseSentenceKey": "iknowaboyfatherisapilot"
  },
  {
    "id": "grammar-t29-q17",
    "pdfNumber": 717,
    "testNumber": 29,
    "questionNumber": 17,
    "category": "Prepositional adjectives",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She is very proud __________ her daughter.",
    "options": [
      "about to",
      "at",
      "of"
    ],
    "correctIndex": 2,
    "englishExplanation": "Prepositions: proud of her daughter. Not: about to / at.",
    "urduExplanation": "\"proud of\" درست پریپوزیشن ہے۔",
    "baseSentenceKey": "sheisveryproudherdaughter"
  },
  {
    "id": "grammar-t29-q18",
    "pdfNumber": 718,
    "testNumber": 29,
    "questionNumber": 18,
    "category": "Verb patterns with hope",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "We hope __________ you soon.",
    "options": [
      "to see",
      "seeing",
      "see"
    ],
    "correctIndex": 0,
    "englishExplanation": "Verb patterns: hope + to-infinitive (to see). Not: seeing / see.",
    "urduExplanation": "\"hope to see\" درست بناوٹ ہے۔",
    "baseSentenceKey": "wehopeyousoon"
  },
  {
    "id": "grammar-t29-q19",
    "pdfNumber": 719,
    "testNumber": 29,
    "questionNumber": 19,
    "category": "Modals of obligation",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "You __________ be quiet in the library.",
    "options": [
      "can",
      "may to",
      "must"
    ],
    "correctIndex": 2,
    "englishExplanation": "Modals: must be quiet in the library. Not: can / may to (may cannot take to).",
    "urduExplanation": "لائبریری میں خاموشی کے لازمی اصول کے لیے \"must\" آتا ہے۔",
    "baseSentenceKey": "youbequietinthelibrary"
  },
  {
    "id": "grammar-t29-q20",
    "pdfNumber": 720,
    "testNumber": 29,
    "questionNumber": 20,
    "category": "Past perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She __________ the answer before I finished the question.",
    "options": [
      "has known",
      "had known",
      "knows"
    ],
    "correctIndex": 1,
    "englishExplanation": "Past perfect: had known the answer before I finished. Not: has known / knows.",
    "urduExplanation": "ماضی سے قبل جاننے کے لیے \"had known\" آتا ہے۔",
    "baseSentenceKey": "shetheanswerbeforeifinishedthequestion"
  },
  {
    "id": "grammar-t29-q21",
    "pdfNumber": 721,
    "testNumber": 29,
    "questionNumber": 21,
    "category": "Wishes about present",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "I wish I __________ a car, but I can't afford one.",
    "options": [
      "had",
      "have",
      "would have"
    ],
    "correctIndex": 0,
    "englishExplanation": "Wishes: wish I had a car (past simple for present desire). Not: have / would have.",
    "urduExplanation": "موجودہ حسرت کے لیے \"had\" آتا ہے۔",
    "baseSentenceKey": "iwishiacarbuticantaffordone"
  },
  {
    "id": "grammar-t29-q22",
    "pdfNumber": 722,
    "testNumber": 29,
    "questionNumber": 22,
    "category": "Inversion with Not until",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Not until the end did he __________ the truth.",
    "options": [
      "told",
      "telling",
      "tell"
    ],
    "correctIndex": 2,
    "englishExplanation": "Inversion: Not until the end did he tell the truth (base verb after did). Not: told / telling.",
    "urduExplanation": "\"did\" کے بعد فعل کی پہلی شکل \"tell\" آتی ہے۔",
    "baseSentenceKey": "notuntiltheenddidhethetruth"
  },
  {
    "id": "grammar-t29-q23",
    "pdfNumber": 723,
    "testNumber": 29,
    "questionNumber": 23,
    "category": "Inverted third conditional",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Had she known, she __________ differently.",
    "options": [
      "would have acted",
      "had acted",
      "would act"
    ],
    "correctIndex": 0,
    "englishExplanation": "Inverted conditional: Had she known, she would have acted differently. Not: had acted / would act.",
    "urduExplanation": "تیسری شرط میں \"would have acted\" آتا ہے۔",
    "baseSentenceKey": "hadsheknownshedifferently"
  },
  {
    "id": "grammar-t29-q24",
    "pdfNumber": 724,
    "testNumber": 29,
    "questionNumber": 24,
    "category": "Relative clauses (possessive)",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "The firm __________ staff were on strike closed for a week.",
    "options": [
      "who",
      "which",
      "whose"
    ],
    "correctIndex": 2,
    "englishExplanation": "Relative clauses: The firm whose staff were on strike. Not: who / which.",
    "urduExplanation": "ملکیت کے لیے \"whose\" آتا ہے۔",
    "baseSentenceKey": "thefirmstaffwereonstrikeclosedforaweek"
  },
  {
    "id": "grammar-t29-q25",
    "pdfNumber": 725,
    "testNumber": 29,
    "questionNumber": 25,
    "category": "Unreal past",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "It's about time they __________ the road.",
    "options": [
      "repair",
      "repaired",
      "will repair"
    ],
    "correctIndex": 1,
    "englishExplanation": "Unreal past: It's about time they repaired the road. Not: repair / will repair.",
    "urduExplanation": "\"It's about time\" کے بعد Past simple (\"repaired\") آتا ہے۔",
    "baseSentenceKey": "itsabouttimetheytheroad"
  },
  {
    "id": "grammar-t30-q1",
    "pdfNumber": 726,
    "testNumber": 30,
    "questionNumber": 1,
    "category": "Present simple",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "He __________ in a hospital as a nurse.",
    "options": [
      "work",
      "working",
      "works"
    ],
    "correctIndex": 2,
    "englishExplanation": "Present simple: He works in a hospital as a nurse. Not: work / working.",
    "urduExplanation": "فاعل \"He\" کے ساتھ \"works\" آتا ہے۔",
    "baseSentenceKey": "heinahospitalasanurse"
  },
  {
    "id": "grammar-t30-q2",
    "pdfNumber": 727,
    "testNumber": 30,
    "questionNumber": 2,
    "category": "Verb be negative",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "They __________ not at school today.",
    "options": [
      "do",
      "is",
      "are"
    ],
    "correctIndex": 2,
    "englishExplanation": "Verb be: They are not at school today. Not: do / is.",
    "urduExplanation": "فاعل \"They\" کے ساتھ \"are not\" آتا ہے۔",
    "baseSentenceKey": "theynotatschooltoday"
  },
  {
    "id": "grammar-t30-q3",
    "pdfNumber": 728,
    "testNumber": 30,
    "questionNumber": 3,
    "category": "Have / Has",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "My aunt __________ three children.",
    "options": [
      "has",
      "is",
      "have"
    ],
    "correctIndex": 0,
    "englishExplanation": "Have / Has: My aunt has three children. Not: is / have.",
    "urduExplanation": "فاعل \"My aunt\" کے ساتھ \"has\" آتا ہے۔",
    "baseSentenceKey": "myauntthreechildren"
  },
  {
    "id": "grammar-t30-q4",
    "pdfNumber": 729,
    "testNumber": 30,
    "questionNumber": 4,
    "category": "Prepositions of place",
    "cefrLevel": "A1",
    "difficulty": "Easy",
    "question": "Please put the book __________ the shelf.",
    "options": [
      "by",
      "on",
      "at"
    ],
    "correctIndex": 1,
    "englishExplanation": "Prepositions: put the book on the shelf. Not: by / at.",
    "urduExplanation": "الماری کی سطح کے لیے \"on the shelf\" آتا ہے۔",
    "baseSentenceKey": "pleaseputthebooktheshelf"
  },
  {
    "id": "grammar-t30-q5",
    "pdfNumber": 730,
    "testNumber": 30,
    "questionNumber": 5,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She __________ a beautiful song at the party.",
    "options": [
      "sing",
      "sang",
      "sung"
    ],
    "correctIndex": 1,
    "englishExplanation": "Past simple: irregular sang a beautiful song. Not: sing / sung.",
    "urduExplanation": "ماضی کے لیے \"sang\" آتا ہے۔",
    "baseSentenceKey": "sheabeautifulsongattheparty"
  },
  {
    "id": "grammar-t30-q6",
    "pdfNumber": 731,
    "testNumber": 30,
    "questionNumber": 6,
    "category": "Comparatives",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "It is __________ here than in my city.",
    "options": [
      "hotter",
      "hottest",
      "more hot"
    ],
    "correctIndex": 0,
    "englishExplanation": "Comparatives: hotter here than in my city. Not: hottest / more hot.",
    "urduExplanation": "موازنے کے لیے \"hotter\" آتا ہے۔",
    "baseSentenceKey": "itisherethaninmycity"
  },
  {
    "id": "grammar-t30-q7",
    "pdfNumber": 732,
    "testNumber": 30,
    "questionNumber": 7,
    "category": "Future plans",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "We __________ a barbecue on Saturday.",
    "options": [
      "are having",
      "have",
      "has"
    ],
    "correctIndex": 0,
    "englishExplanation": "Future arrangements: We are having a barbecue on Saturday. Not: have / has.",
    "urduExplanation": "طے شدہ دعوت کے لیے \"are having\" آتا ہے۔",
    "baseSentenceKey": "weabarbecueonsaturday"
  },
  {
    "id": "grammar-t30-q8",
    "pdfNumber": 733,
    "testNumber": 30,
    "questionNumber": 8,
    "category": "Modals of ability",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "He __________ speak Spanish; he lived there.",
    "options": [
      "is",
      "can",
      "cans"
    ],
    "correctIndex": 1,
    "englishExplanation": "Modals: can speak Spanish. Not: is / cans.",
    "urduExplanation": "استطاعت کے لیے \"can\" آتا ہے۔",
    "baseSentenceKey": "hespeakspanishhelivedthere"
  },
  {
    "id": "grammar-t30-q9",
    "pdfNumber": 734,
    "testNumber": 30,
    "questionNumber": 9,
    "category": "Quantifiers",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "There are __________ chairs for everyone.",
    "options": [
      "enough",
      "little",
      "much"
    ],
    "correctIndex": 0,
    "englishExplanation": "Quantifiers: enough chairs for everyone. Not: little / much.",
    "urduExplanation": "کافی مقدار کے لیے \"enough\" آتا ہے۔",
    "baseSentenceKey": "therearechairsforeveryone"
  },
  {
    "id": "grammar-t30-q10",
    "pdfNumber": 735,
    "testNumber": 30,
    "questionNumber": 10,
    "category": "Adverbs of frequency",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "She __________ leaves her phone at home.",
    "options": [
      "oftens",
      "often",
      "usual"
    ],
    "correctIndex": 1,
    "englishExplanation": "Adverbs: often leaves her phone at home. Not: oftens / usual.",
    "urduExplanation": "تکرار کے لیے \"often\" آتا ہے۔",
    "baseSentenceKey": "sheleavesherphoneathome"
  },
  {
    "id": "grammar-t30-q11",
    "pdfNumber": 736,
    "testNumber": 30,
    "questionNumber": 11,
    "category": "Past simple",
    "cefrLevel": "A2",
    "difficulty": "Easy",
    "question": "They __________ the match yesterday.",
    "options": [
      "won",
      "win",
      "wins"
    ],
    "correctIndex": 0,
    "englishExplanation": "Past simple: irregular won the match yesterday. Not: win / wins.",
    "urduExplanation": "ماضی کے لیے \"won\" آتا ہے۔",
    "baseSentenceKey": "theythematchyesterday"
  },
  {
    "id": "grammar-t30-q12",
    "pdfNumber": 737,
    "testNumber": 30,
    "questionNumber": 12,
    "category": "Present perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I __________ him for ten years.",
    "options": [
      "have known",
      "know",
      "am knowing"
    ],
    "correctIndex": 0,
    "englishExplanation": "Present perfect: have known him for ten years (stative verb). Not: know / am knowing.",
    "urduExplanation": "شناسائی کی مدت کے لیے \"have known\" آتا ہے۔",
    "baseSentenceKey": "ihimfortenyears"
  },
  {
    "id": "grammar-t30-q13",
    "pdfNumber": 738,
    "testNumber": 30,
    "questionNumber": 13,
    "category": "First conditional",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "If you eat too much, you __________ ill.",
    "options": [
      "felt",
      "would feel",
      "will feel"
    ],
    "correctIndex": 2,
    "englishExplanation": "First conditional: If you eat too much, you will feel ill. Not: felt / would feel.",
    "urduExplanation": "پہلی شرط میں \"will feel\" آتا ہے۔",
    "baseSentenceKey": "ifyoueattoomuchyouill"
  },
  {
    "id": "grammar-t30-q14",
    "pdfNumber": 739,
    "testNumber": 30,
    "questionNumber": 14,
    "category": "Passive voice",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The test __________ by all the students.",
    "options": [
      "was taken",
      "took",
      "has took"
    ],
    "correctIndex": 0,
    "englishExplanation": "Passive voice: was taken by all the students. Not: took / has took.",
    "urduExplanation": "ماضی کے مجہول کے لیے \"was taken\" آتا ہے۔",
    "baseSentenceKey": "thetestbyallthestudents"
  },
  {
    "id": "grammar-t30-q15",
    "pdfNumber": 740,
    "testNumber": 30,
    "questionNumber": 15,
    "category": "Reported speech (future)",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "He said he __________ finish the job by Friday.",
    "options": [
      "can",
      "will",
      "would"
    ],
    "correctIndex": 2,
    "englishExplanation": "Reported speech: would finish the job by Friday. Not: can / will.",
    "urduExplanation": "بالواسطہ گفتگو میں \"would\" آتا ہے۔",
    "baseSentenceKey": "hesaidhefinishthejobbyfriday"
  },
  {
    "id": "grammar-t30-q16",
    "pdfNumber": 741,
    "testNumber": 30,
    "questionNumber": 16,
    "category": "Relative clauses (preposition)",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "The man __________ I work for is very kind.",
    "options": [
      "whose",
      "which",
      "whom"
    ],
    "correctIndex": 2,
    "englishExplanation": "Relative clauses: The man whom I work for. Not: whose / which.",
    "urduExplanation": "مفعولی صلے کے لیے \"whom\" آتا ہے۔",
    "baseSentenceKey": "themaniworkforisverykind"
  },
  {
    "id": "grammar-t30-q17",
    "pdfNumber": 742,
    "testNumber": 30,
    "questionNumber": 17,
    "category": "Prepositional verbs",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She apologised __________ the delay.",
    "options": [
      "for",
      "of",
      "to"
    ],
    "correctIndex": 0,
    "englishExplanation": "Prepositions: apologised for the delay. Not: of / to.",
    "urduExplanation": "\"apologised for\" درست پریپوزیشن ہے۔",
    "baseSentenceKey": "sheapologisedthedelay"
  },
  {
    "id": "grammar-t30-q18",
    "pdfNumber": 743,
    "testNumber": 30,
    "questionNumber": 18,
    "category": "Phrasal preposition + gerund",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "I look forward __________ from you.",
    "options": [
      "to hearing",
      "hearing",
      "to hear"
    ],
    "correctIndex": 0,
    "englishExplanation": "Phrasal verbs: look forward to hearing from you. Not: hearing / to hear.",
    "urduExplanation": "\"look forward to hearing\" درست اصطلاح ہے۔",
    "baseSentenceKey": "ilookforwardfromyou"
  },
  {
    "id": "grammar-t30-q19",
    "pdfNumber": 744,
    "testNumber": 30,
    "questionNumber": 19,
    "category": "Formal permission / prohibition",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "You __________ not smoke inside the building.",
    "options": [
      "would",
      "can to",
      "may"
    ],
    "correctIndex": 2,
    "englishExplanation": "Modals: may not smoke for official prohibition. Not: would / can to.",
    "urduExplanation": "رسمی ممانعت کے لیے \"may not\" آتا ہے۔",
    "baseSentenceKey": "younotsmokeinsidethebuilding"
  },
  {
    "id": "grammar-t30-q20",
    "pdfNumber": 745,
    "testNumber": 30,
    "questionNumber": 20,
    "category": "Past perfect",
    "cefrLevel": "B1",
    "difficulty": "Medium",
    "question": "She __________ in Rome before she moved to Milan.",
    "options": [
      "has lived",
      "had lived",
      "was lived"
    ],
    "correctIndex": 1,
    "englishExplanation": "Past perfect: had lived in Rome before she moved to Milan. Not: has lived / was lived.",
    "urduExplanation": "ماضی کی منتقلی سے قبل رہنے کے لیے \"had lived\" آتا ہے۔",
    "baseSentenceKey": "sheinromebeforeshemovedtomilan"
  },
  {
    "id": "grammar-t30-q21",
    "pdfNumber": 746,
    "testNumber": 30,
    "questionNumber": 21,
    "category": "Third conditional",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "If I __________ the keys, I would have opened the door.",
    "options": [
      "have found",
      "found",
      "had found"
    ],
    "correctIndex": 2,
    "englishExplanation": "Third conditional: If I had found the keys, I would have opened the door. Not: have found / found.",
    "urduExplanation": "تیسری شرط میں \"had found\" آتا ہے۔",
    "baseSentenceKey": "ifithekeysiwouldhaveopenedthedoor"
  },
  {
    "id": "grammar-t30-q22",
    "pdfNumber": 747,
    "testNumber": 30,
    "questionNumber": 22,
    "category": "Inversion with Rarely",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "Rarely __________ such a talented young player.",
    "options": [
      "we have seen",
      "we saw",
      "have we seen"
    ],
    "correctIndex": 2,
    "englishExplanation": "Inversion: Rarely have we seen such a talented young player. Not: we have seen / we saw.",
    "urduExplanation": "\"Rarely\" کے بعد \"have we seen\" آتا ہے۔",
    "baseSentenceKey": "rarelysuchatalentedyoungplayer"
  },
  {
    "id": "grammar-t30-q23",
    "pdfNumber": 748,
    "testNumber": 30,
    "questionNumber": 23,
    "category": "Subjunctive with important",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "It is important that he __________ the form today.",
    "options": [
      "completed",
      "completes",
      "complete"
    ],
    "correctIndex": 2,
    "englishExplanation": "Subjunctive: It is important that he complete the form (base form). Not: completed / completes.",
    "urduExplanation": "سبجنکٹیو میں تیسرے شخص کے ساتھ بھی بیس فارم \"complete\" آتی ہے۔",
    "baseSentenceKey": "itisimportantthathetheformtoday"
  },
  {
    "id": "grammar-t30-q24",
    "pdfNumber": 749,
    "testNumber": 30,
    "questionNumber": 24,
    "category": "Correlatives with No sooner",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "No sooner had she left __________ it started to rain.",
    "options": [
      "than",
      "when",
      "then"
    ],
    "correctIndex": 0,
    "englishExplanation": "Correlatives: No sooner had she left than it started to rain. Not: when / then.",
    "urduExplanation": "\"No sooner\" کے ساتھ \"than\" آتا ہے۔",
    "baseSentenceKey": "nosoonerhadsheleftitstartedtorain"
  },
  {
    "id": "grammar-t30-q25",
    "pdfNumber": 750,
    "testNumber": 30,
    "questionNumber": 25,
    "category": "Passive reporting verbs",
    "cefrLevel": "B2",
    "difficulty": "Hard",
    "question": "He is said __________ over ninety years old.",
    "options": [
      "be",
      "being",
      "to be"
    ],
    "correctIndex": 2,
    "englishExplanation": "Passive reporting: He is said to be over ninety years old. Not: be / being.",
    "urduExplanation": "\"said to be\" درست بناوٹ ہے۔",
    "baseSentenceKey": "heissaidoverninetyyearsold"
  }
];

export const TOTAL_GRAMMAR_QUESTIONS = GRAMMAR_QUESTION_BANK.length;

export function getGrammarQuestionsByTest(testNum: number): GrammarQuestionBankItem[] {
  return GRAMMAR_QUESTION_BANK.filter(q => q.testNumber === testNum);
}

export function getGrammarQuestionById(id: string): GrammarQuestionBankItem | undefined {
  return GRAMMAR_QUESTION_BANK.find(q => q.id === id);
}
