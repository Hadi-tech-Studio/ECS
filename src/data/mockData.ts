// Question data cleared - awaiting new question bank upload
import { Question, WritingScenario, WritingEvaluation, AudioDialogue, Flashcard, VideoLecture } from '../types';

export const INITIAL_EXAM_QUESTIONS: Question[] = [];
export const READING_MODULE_QUESTIONS: Question[] = [];
export const MOCK_WRITING_SCENARIOS: WritingScenario[] = [];
export const MOCK_WRITING_EVALUATION: WritingEvaluation = {
  score: 82,
  bandRating: 'CA Professional',
  toneRegister: 'Formal',
  summaryFeedback: 'Excellent professional structure with clear purpose, strong accounting vocabulary ("mitigating steps", "concluding verification"), and appropriate formal sign-offs. Minor preposition adjustments recommended.',
  urduSummary: 'بہترین پروفیشنل ای میل! آپ کا انداز مکمل طور پر باوقار اور آئی کیپ امتحانی معیار کے مطابق ہے۔ چند چھوٹی گرامر غلطیوں کی درستگی نیچے جدول میں درج ہے۔',
  grammarScore: 85,
  vocabularyScore: 84,
  cohesionScore: 78,
  sentences: [
    {
      originalSentence: "I am writing this email to telling you that audit is late.",
      correctedSentence: "I am writing to formally apprise you of an unforeseen delay in concluding the audit.",
      errorType: "Infinitive & Register Error",
      explanation: "Use 'to apprise' instead of 'to telling'. In formal audit correspondence, avoid casual phrasing like 'audit is late'.",
      urduExplanation: "'to' کے بعد ہمیشہ Verb کی پہلی شکل (infinitive) آتی ہے، اور پروفیشنل ای میل میں 'late' کے بجائے 'unforeseen delay' موزوں ہے۔"
    },
    {
      originalSentence: "The warehouse guy said we cannot count goods due to safety issues.",
      correctedSentence: "Warehouse management indicated that inventory verification was temporarily halted due to mandatory safety protocols.",
      errorType: "Informal Word Choice & Passive Shift",
      explanation: "Replace colloquial terms like 'warehouse guy' with 'warehouse management', and cite 'mandatory safety protocols' for clarity.",
      urduExplanation: "'Warehouse guy' غیر معیاری اور غیر رسمی لفظ ہے۔ اس کی جگہ 'warehouse management' کا استعمال کریں۔"
    },
    {
      originalSentence: "We have worked in night to finish fast.",
      correctedSentence: "The audit team scheduled evening shifts to expedite the verification process.",
      errorType: "Collocation & Preposition Error",
      explanation: "Use 'scheduled evening shifts to expedite' rather than 'worked in night to finish fast'.",
      urduExplanation: "کام جلدی ختم کرنے کے لیے پروفیشنل بزنس انگلش میں 'to expedite the process' کا فقرہ استعمال کیا جاتا ہے۔"
    },
    {
      originalSentence: "Please give us two more days to give report.",
      correctedSentence: "I respectfully request a 48-hour extension for submitting the finalized working paper report.",
      errorType: "Register & Politeness Tone",
      explanation: "Direct imperatives like 'Please give us...' can sound demanding. Use 'I respectfully request an extension...'.",
      urduExplanation: "سینئر پارٹنر سے گزارش کرتے وقت 'Please give' کے بجائے 'I respectfully request an extension' زیادہ مؤدبانہ ہے۔"
    }
  ]
};

export const MOCK_AUDIO_DIALOGUES: AudioDialogue[] = [
  {
    id: 'aud-1',
    title: 'Audit Partner Briefing on Materiality & Risk',
    speaker: 'Mr. Salman (Audit Partner) & Ayesha (Audit Senior)',
    duration: '2 min 15 sec',
    category: 'Audit & Assurance',
    script: `Good morning, team. Today we are initiating the statutory audit for Prime Logistics. Before we execute substantive procedures, I want everyone to revisit our materiality threshold. 

We have set planning materiality at 1.5% of gross revenue, which equates to forty-five million rupees. However, given recent turbulence in fuel hedging contracts, performance materiality is strictly capped at sixty percent of that figure. 

Ayesha, ensure your team substantiates all lease liabilities and scrutinizes any related-party transactions thoroughly. Remember, documentation must be robust enough to withstand independent regulatory scrutiny by ICAP quality review boards.`,
    highlightedTerms: [
      { term: 'Substantive procedures', definition: 'Audit testing designed to detect material misstatements at the assertion level.', urdu: 'آڈٹ کے وہ ٹیسٹ جن کے ذریعے مالیاتی کھاتوں میں غلطیوں کی چھان بین کی جاتی ہے۔' },
      { term: 'Performance materiality', definition: 'An amount set by the auditor at less than materiality for the financial statements as a whole.', urdu: 'وہ رقم جو خطرے سے بچنے کے لیے مجموعی میٹریلٹی سے کم رکھی جاتی ہے۔' },
      { term: 'Related-party transactions', definition: 'Business dealings between parties who have an existing close relationship or common ownership.', urdu: 'ایسے کاروباری لین دین جو آپس میں قریبی تعلق رکھنے والے اداروں کے درمیان ہوں۔' }
    ],
    quiz: [
      {
        question: 'What percentage of gross revenue was designated for planning materiality?',
        options: ['0.5%', '1.5%', '5.0%', '10.0%'],
        correctIndex: 1,
        explanation: 'The partner stated: "We have set planning materiality at 1.5% of gross revenue."',
        urduExplanation: 'پارٹنر نے واضح کہا تھا کہ پلاننگ میٹریلٹی مجموعی ریونیو کا 1.5 فیصد ہے۔'
      },
      {
        question: 'Why was performance materiality restricted to 60% of the threshold?',
        options: [
          'Because the client requested a discount.',
          'Due to turbulence and volatility in fuel hedging contracts.',
          'Because the audit team was short-staffed.',
          'To finish the audit one week early.'
        ],
        correctIndex: 1,
        explanation: 'The partner cited "recent turbulence in fuel hedging contracts" as the primary reason for a conservative performance materiality cap.',
        urduExplanation: 'ایندھن کے ہیجنگ معاہدوں میں غیر یقینی صورتحال کی وجہ سے پرفارمنس میٹریلٹی کو 60 فیصد تک محدود رکھا گیا۔'
      },
      {
        question: 'Which body was mentioned regarding independent quality review?',
        options: ['Tax Appeals Tribunal', 'ICAP Quality Review Board', 'Chamber of Commerce', 'State Bank Banking Court'],
        correctIndex: 1,
        explanation: 'The script emphasizes withstanding "independent regulatory scrutiny by ICAP quality review boards."',
        urduExplanation: 'آڈٹ دستاویزات ایسی ہونی چاہئیں جو ICAP کوالٹی ریویو بورڈ کی جانچ پر پوری اتریں۔'
      }
    ]
  },
  {
    id: 'aud-2',
    title: 'Board Audit Committee: Internal Control Deficiencies',
    speaker: 'Zubair Khan (Internal Audit Head) & Board Members',
    duration: '2 min 40 sec',
    category: 'Corporate Governance',
    script: `Respected committee members, our quarterly internal audit identified two material weaknesses in segregation of duties within the procurement division. 

Currently, single procurement officers possess authority to approve purchase orders, verify received goods, and initiate automated electronic vendor disbursements. This lack of dual authorization elevates the inherent risk of misappropriation. 

We strongly advise immediate segregation between goods receipt authorization and vendor payment release, alongside periodic third-party bank confirmations. Management has concurred with our findings and committed to implementing three-way matching controls within thirty calendar days.`,
    highlightedTerms: [
      { term: 'Segregation of duties', definition: 'Internal control principle assigning different steps of a transaction to different individuals to prevent fraud.', urdu: 'اختیارات کی تقسیم — یعنی ایک ہی فرد کو تمام مراحل کا اختیار نہ دینا تاکہ بدعنوانی روکی جا سکے۔' },
      { term: 'Three-way matching', definition: 'Verifying that Purchase Order, Receiving Report, and Vendor Invoice match before payment.', urdu: 'خریداری کا آرڈر، سامان کی رسید اور بل کا باہمی موازنہ۔' },
      { term: 'Inherent risk', definition: 'The susceptibility of an assertion to a misstatement before consideration of any related controls.', urdu: 'اندرونی کنٹرولز لاگو کرنے سے پہلے پایا جانے والا بنیادی خطرہ۔' }
    ],
    quiz: [
      {
        question: 'What was the primary control deficiency discovered in procurement?',
        options: [
          'Overpriced purchase orders',
          'Lack of segregation of duties allowing one officer to approve, receive, and pay',
          'Delayed quarterly tax filings',
          'Absence of physical warehouse security guards'
        ],
        correctIndex: 1,
        explanation: 'The speaker highlighted single officers having authority to approve, receive, and disburse without dual checks.',
        urduExplanation: 'بنیادی خامی یہ تھی کہ ایک ہی افسر کو سامان کی منظوری، وصولی اور ادائیگی کے تمام اختیارات حاصل تھے۔'
      },
      {
        question: 'What control mechanism did management agree to deploy within 30 days?',
        options: ['Cash on delivery', 'Three-way matching controls', 'Manual handwritten ledgers', 'Complete factory shutdown'],
        correctIndex: 1,
        explanation: 'Management committed to implementing "three-way matching controls within thirty calendar days."',
        urduExplanation: 'مینجمنٹ نے 30 دنوں میں Three-way matching لاگو کرنے پر اتفاق کیا۔'
      },
      {
        question: 'What risk does a single approval system elevate according to the auditor?',
        options: ['Interest rate fluctuation', 'Risk of misappropriation and fraud', 'Foreign exchange depreciation', 'Labor strikes'],
        correctIndex: 1,
        explanation: 'The speaker noted it "elevates the inherent risk of misappropriation."',
        urduExplanation: 'اس سے غبن اور دھوکہ دہی (Misappropriation) کا خطرہ بڑھ جاتا ہے۔'
      }
    ]
  },
  {
    id: 'aud-3',
    title: 'Client Meeting: Revenue Recognition (IFRS 15)',
    speaker: 'Fahad (Senior Consultant) & Client Controller',
    duration: '2 min 10 sec',
    category: 'Financial Reporting',
    script: `Under IFRS fifteen, revenue cannot be recognized upon signing a multi-year software licensing contract. Instead, we must delineate distinct performance obligations. 

If software customization and technical maintenance represent separate performance milestones, revenue must be apportioned according to relative stand-alone selling prices. 

Recognizing the total contract value upfront would lead to a material misstatement in your annual financial statements, potentially resulting in a qualified audit opinion.`,
    highlightedTerms: [
      { term: 'Performance obligations', definition: 'A promise in a contract with a customer to transfer a distinct good or service.', urdu: 'معاہدے کے تحت ادا کی جانے والی الگ الگ خدمات یا سامان کی ترسیل۔' },
      { term: 'Qualified audit opinion', definition: 'An audit opinion stating that financial statements are fairly presented except for a specific material matter.', urdu: 'ایسی آڈٹ رائے جس میں کسی مخصوص غلطی یا اعتراض کے علاوہ کھاتوں کو درست مانا جائے۔' },
      { term: 'Stand-alone selling price', definition: 'The price at which an entity would sell a promised good or service separately to a customer.', urdu: 'کسی سروس یا پروڈکٹ کی الگ سے فروخت کی جانے والی حقیقی قیمت۔' }
    ],
    quiz: [
      {
        question: 'According to IFRS 15, when is revenue recognized?',
        options: [
          'Immediately when cash is received in advance',
          'As each distinct performance obligation is satisfied over time',
          'Only at the end of ten fiscal years',
          'Whenever the CEO authorizes it verbally'
        ],
        correctIndex: 1,
        explanation: 'Revenue is recognized when or as distinct performance obligations are satisfied.',
        urduExplanation: 'IFRS 15 کے مطابق آمدنی تب تسلیم کی جاتی ہے جب معاہدے کی مخصوص ذمہ داریاں مکمل ہوں۔'
      },
      {
        question: 'What would happen if the entire contract revenue was recognized upfront?',
        options: [
          'The company would receive an award',
          'It would cause a material misstatement and potential qualified audit opinion',
          'The tax rate would drop to zero',
          'No impact on financial disclosures'
        ],
        correctIndex: 1,
        explanation: 'The consultant warned of "a material misstatement... potentially resulting in a qualified audit opinion."',
        urduExplanation: 'اس سے مالیاتی گوشواروں میں سنگین غلطی پیدا ہوگی اور کوالیفائیڈ آڈٹ رپورٹ جاری ہو سکتی ہے۔'
      },
      {
        question: 'How should revenue be apportioned between customization and maintenance?',
        options: [
          'Divided equally 50/50 arbitrarily',
          'According to relative stand-alone selling prices',
          'Based on client whims',
          'Ignored until the contract expires'
        ],
        correctIndex: 1,
        explanation: 'IFRS 15 requires allocation based on relative stand-alone selling prices.',
        urduExplanation: 'ہر سروس کی الگ مارکیٹ قیمت (Stand-alone selling price) کے تناسب سے تقسیم کیا جانا چاہیے۔'
      }
    ]
  }
];

export const MOCK_FLASHCARDS: Flashcard[] = [
  {
    id: 'fc-1',
    phrase: 'Mitigate Risk',
    pronunciation: '/ˈmɪt.ɪ.ɡeɪt rɪsk/',
    category: 'Audit & Assurance',
    definition: 'To take proactive measures to reduce the severity, likelihood, or negative impact of potential financial or operational loss.',
    exampleSentence: 'The internal audit team advised implementing dual authorization to mitigate the risk of fraudulent disbursements.',
    urduMeaning: 'خطرے کے اثرات یا امکان کو کم کرنا',
    romanUrdu: 'Khatray aur nuqsan ke asraat ko kam karna ya mehfooz tadabeer apnana.'
  },
  {
    id: 'fc-2',
    phrase: 'Adhere to Compliance',
    pronunciation: '/ədˈhɪər tuː kəmˈplaɪ.əns/',
    category: 'Corporate Law',
    definition: 'To strictly observe and follow statutory regulations, legal standards, and professional codes of governance.',
    exampleSentence: 'Chartered accountants must adhere to strict regulatory compliance guidelines issued by ICAP and SECP.',
    urduMeaning: 'قانونی ضوابط اور اصولوں کی سختی سے پابندی کرنا',
    romanUrdu: 'Qanooni qawaneen aur idarati usoolon par mukammal amal-dar-amad karna.'
  },
  {
    id: 'fc-3',
    phrase: 'Reconcile Accounts',
    pronunciation: '/ˈrek.ən.saɪl əˈkaʊnts/',
    category: 'Financial Reporting',
    definition: 'To compare two sets of financial records to ensure figures are in agreement and resolve discrepancies.',
    exampleSentence: 'The junior auditor was instructed to reconcile the general ledger bank balance with the year-end statement.',
    urduMeaning: 'کھاتوں کے فرق کو ملا کر درست کرنا (تطبیق دینا)',
    romanUrdu: 'Do mukhtalif khatajat ka aapas mein mawazna karke farq ko khatam karna.'
  },
  {
    id: 'fc-4',
    phrase: 'Substantiate Assertions',
    pronunciation: '/səbˈstæn.ʃi.eɪt əˈsɜː.ʃənz/',
    category: 'Audit & Assurance',
    definition: 'To provide sufficient, reliable, and appropriate documentary evidence to prove the accuracy of financial statement claims.',
    exampleSentence: 'Auditors must obtain third-party confirmations to substantiate management assertions regarding accounts receivable.',
    urduMeaning: 'ٹھوس شواہد اور ثبوتوں سے کسی دعوے کو ثابت کرنا',
    romanUrdu: 'Dastavezi sabooton ke zariye maali daawon ki tasdeeq karna.'
  },
  {
    id: 'fc-5',
    phrase: 'Material Misstatement',
    pronunciation: '/məˈtɪə.ri.əl ˌmɪsˈsteɪt.mənt/',
    category: 'Audit & Assurance',
    definition: 'Information in financial statements that is sufficiently incorrect, omitted, or obscured that it influences user economic decisions.',
    exampleSentence: 'Failing to record a major loan guarantee resulted in a material misstatement in the balance sheet.',
    urduMeaning: 'سنگین مالیاتی غلطی جو فیصلہ سازی پر اثر انداز ہو سکے',
    romanUrdu: 'Aisi bari ghalti ya jhol jo maali faisla sazi ko tabdeel kar sakti ho.'
  },
  {
    id: 'fc-6',
    phrase: 'Prudent Judgement',
    pronunciation: '/ˈpruː.dənt ˈdʒʌdʒ.mənt/',
    category: 'Business Ethics',
    definition: 'Exercising caution, sound reasoning, and professional skepticism when making accounting estimates under uncertainty.',
    exampleSentence: 'Exercising prudent judgement prevents the overstatement of assets and revenue in uncertain market conditions.',
    urduMeaning: 'دانشمندانہ اور محتاط پیشہ ورانہ رائے',
    romanUrdu: 'Ghair yaqeeni halaat mein ahtiyaat aur aqal-mandi se faisla karna.'
  },
  {
    id: 'fc-7',
    phrase: 'Due Diligence',
    pronunciation: '/djuː ˈdɪl.ɪ.dʒəns/',
    category: 'Corporate Law',
    definition: 'A comprehensive investigation or audit of a potential investment or product to confirm all material facts and liabilities.',
    exampleSentence: 'Before executing the merger, the advisory firm performed exhaustive financial due diligence on the target entity.',
    urduMeaning: 'مکمل اور گہری چھان بین و جانچ پڑتال',
    romanUrdu: 'Kisi karobari soday se pehle tamam maali records ki mukammal tehqeeq.'
  },
  {
    id: 'fc-8',
    phrase: 'Going Concern Assumption',
    pronunciation: '/ˈɡəʊ.ɪŋ kənˈsɜːn əˈsʌmp.ʃən/',
    category: 'Financial Reporting',
    definition: 'The fundamental accounting convention that an entity will continue operating in business for the foreseeable future (at least 12 months).',
    exampleSentence: 'If liabilities exceed assets significantly, the auditor must assess if the going concern assumption remains valid.',
    urduMeaning: 'کاروبار کے مستقبل میں جاری رہنے کا بنیادی مفروضہ',
    romanUrdu: 'Yeh bunyadi usool ke idara anay walay saal mein band nahi hoga balkay chalta rahega.'
  },
  {
    id: 'fc-9',
    phrase: 'Adverse Opinion',
    pronunciation: '/ˈæd.vɜːs əˈpɪn.jən/',
    category: 'Audit & Assurance',
    definition: 'An audit opinion issued when misstatements are both material and pervasive to the financial statements as a whole.',
    exampleSentence: 'The statutory auditor was forced to issue an adverse opinion due to pervasive unrecorded liabilities.',
    urduMeaning: 'منفی آڈٹ رائے (کھاتے مکمل طور پر غلط ہیں)',
    romanUrdu: 'Aisi audit report jahan ghaltiyan itni bari hon ke poore khate na-qabil e aitbaar hon.'
  },
  {
    id: 'fc-10',
    phrase: 'Fiduciary Duty',
    pronunciation: '/fɪˈdjuː.ʃi.ə.ri ˈdjuː.ti/',
    category: 'Business Ethics',
    definition: 'The highest standard of care, honesty, and loyalty owed by a professional holding financial trust for another entity.',
    exampleSentence: 'Corporate directors breach their fiduciary duty if they prioritize personal enrichment over shareholder wealth.',
    urduMeaning: 'امانت داری اور سچی وفاداری کا لازمی اخلاقی و قانونی فرض',
    romanUrdu: 'Doosron ke maali mafad ki mukammal imandari se hifazat karne ka farz.'
  }
];

export const MOCK_VIDEO_LECTURES: VideoLecture[] = [
  {
    id: 'vid-1',
    title: 'ICAP Functional English: Subject-Verb Agreement Masterclass',
    topic: 'Grammar Essentials for CA Students',
    youtubeId: 'dQw4w9WgXcQ', // Clean placeholder embed
    duration: '18 min',
    description: 'Learn the 10 crucial subject-verb agreement rules that frequently appear in ICAP PRC / CAF English examinations.',
    aiNotes: [
      'Singular subjects joined by "along with", "as well as", or "in addition to" take a singular verb.',
      'In "Neither... nor" and "Either... or" constructions, the verb agrees with the closer subject.',
      'Collective nouns (committee, jury, board) take singular verbs when acting as a unified entity.',
      'Indefinite pronouns like "each", "everyone", "neither" strictly take singular verbs.',
      'Inverted sentences (beginning with "Seldom", "Rarely", "There") place the auxiliary verb before the subject.'
    ]
  },
  {
    id: 'vid-2',
    title: 'Formal Business Email Writing for CA Articleship & Exams',
    topic: 'Professional Written Communication',
    youtubeId: 'VIDEO_ID_2',
    duration: '22 min',
    description: 'Master the 5-part email framework required for ICAP Business Writing scenarios and audit workplace communication.',
    aiNotes: [
      'Begin with a concise, polite purpose statement ("I am writing to apprise you of...").',
      'Use passive and non-accusatory voice when highlighting errors or audit discrepancies.',
      'Avoid casual contractions (use "do not" instead of "don\'t" in formal letters).',
      'Structure body into problem, mitigating actions taken, and explicit call-to-action.',
      'Close with professional sign-offs: "Yours sincerely" (known name) or "Yours faithfully" (unknown recipient).'
    ]
  },
  {
    id: 'vid-3',
    title: 'Active vs Passive Voice in Audit & Accounting Reports',
    topic: 'Tone, Register & Objectivity',
    youtubeId: 'VIDEO_ID_3',
    duration: '15 min',
    description: 'Why CA professionals prefer agentless passive voice in internal control reports and management representation letters.',
    aiNotes: [
      'Passive voice shifts focus from the person at fault to the actual financial discrepancy.',
      'Standard formula: Subject + Form of "to be" + Past Participle (e.g., "was inadvertently omitted").',
      'Avoid excessive nominalizations that make sentences overly dense and unreadable.',
      'Ensure introductory participial clauses modify the true subject to avoid dangling modifiers.',
      'Use modal hedging ("appears to be", "may indicate") when assertions are not yet 100% verified.'
    ]
  }
];
