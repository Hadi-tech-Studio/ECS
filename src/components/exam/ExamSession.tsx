import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  BookOpen,
  Clock,
  GraduationCap,
  Layers,
  Moon,
  PenTool,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  Sun
} from 'lucide-react';
import { ExamShell } from './ExamShell';
import { QuestionStatusItem } from './QuestionListDrawer';
import { GrammarQuestionCard } from './GrammarQuestionCard';
import { VocabDropdownTask } from './VocabDropdownTask';
import { ReadingPart1Cloze } from './ReadingPart1Cloze';
import { ReadingPart2Ordering } from './ReadingPart2Ordering';
import { ReadingPart3OpinionMatch } from './ReadingPart3OpinionMatch';
import { ReadingPart4HeadingMatch } from './ReadingPart4HeadingMatch';
import { WritingPart1WordLevel } from './WritingPart1WordLevel';
import { WritingPart2FormFill } from './WritingPart2FormFill';
import { WritingPart3Chat } from './WritingPart3Chat';
import { WritingPart4Emails } from './WritingPart4Emails';
import { ExamResultsView, ExamSectionMode } from './ExamResultsView';
import {
  getStudentHistory,
  markTestUsed,
  pickRandomUnusedTest,
  resetSectionCycle,
  SECTION_TOTAL_TESTS
} from './studentTestHistory';

import {
  getGrammarQuestionsByTest,
  TOTAL_GRAMMAR_QUESTIONS
} from '../../data/grammarQuestionBank';
import {
  getVocabularyQuestionsByTest,
  TOTAL_VOCABULARY_QUESTIONS,
  VocabularyQuestionItem
} from '../../data/vocabularyQuestionBank';
import {
  getReadingTestByNumber,
  TOTAL_READING_TESTS,
  TOTAL_READING_QUESTIONS,
  TOTAL_READING_PASSAGES
} from '../../data/readingQuestionBank';
import {
  getWritingTest,
  getWritingTestsCount
} from '../../data/writingQuestionBank';
import { countWords } from './examUtils';

const DURATIONS: Record<ExamSectionMode, number> = {
  core: 25 * 60, // 25 minutes (1,500s)
  reading: 30 * 60, // 30 minutes (1,800s)
  writing: 50 * 60, // 50 minutes (3,000s)
  full: 105 * 60 // 105 minutes / 1h 45m continuous (6,300s)
};

export interface ExamSessionProps {
  initialMode?: ExamSectionMode;
  initialTestNumber?: number;
  autoStart?: boolean;
  onExitToPlatform?: () => void;
  onExamActiveChange?: (isActive: boolean) => void;
}

export const ExamSession: React.FC<ExamSessionProps> = ({
  initialMode = 'core',
  initialTestNumber = 1,
  autoStart = false,
  onExitToPlatform,
  onExamActiveChange
}) => {
  const [phase, setPhase] = useState<'setup' | 'active' | 'results'>(autoStart ? 'active' : 'setup');
  const [mode, setMode] = useState<ExamSectionMode>(initialMode);
  const [testNumber, setTestNumber] = useState<number>(initialTestNumber);

  // Guest student history stored locally (no authentication required)
  const studentId = 'guest';
  const [historyVersion, setHistoryVersion] = useState<number>(0);

  // Accessibility Dark Mode state synced with ExamShell
  const [setupDarkMode, setSetupDarkMode] = useState<boolean>(() => {
    return typeof window !== 'undefined' && localStorage.getItem('ECS_A11Y_DARK') === 'true';
  });

  const toggleSetupDarkMode = () => {
    const next = !setupDarkMode;
    setSetupDarkMode(next);
    try {
      localStorage.setItem('ECS_A11Y_DARK', String(next));
    } catch {
      // Ignore
    }
  };

  // Notify parent layout whether a test is actively running (for full-screen mode)
  useEffect(() => {
    onExamActiveChange?.(phase === 'active');
    return () => {
      onExamActiveChange?.(false);
    };
  }, [phase, onExamActiveChange]);

  // Refresh setupDarkMode when returning from active ExamShell
  useEffect(() => {
    if (phase === 'setup') {
      setSetupDarkMode(localStorage.getItem('ECS_A11Y_DARK') === 'true');
    }
  }, [phase]);

  // Isolate setup screen theme from global ThemeContext (html.dark)
  useEffect(() => {
    if (phase !== 'setup' || typeof document === 'undefined') return;
    if (setupDarkMode) {
      document.documentElement.classList.remove('ecs-exam-light');
    } else {
      document.documentElement.classList.add('ecs-exam-light');
    }
    return () => {
      document.documentElement.classList.remove('ecs-exam-light');
    };
  }, [phase, setupDarkMode]);

  // Active exam state
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(DURATIONS[initialMode]);
  const [bookmarks, setBookmarks] = useState<Record<number, boolean>>({});
  const [visited, setVisited] = useState<Record<number, boolean>>({ 0: true });

  // Answers state
  const [grammarAnswers, setGrammarAnswers] = useState<Record<string, number>>({});
  const [vocabAnswers, setVocabAnswers] = useState<Record<string, string>>({});
  const [readingSec1Answers, setReadingSec1Answers] = useState<Record<string, number>>({});
  const [readingSec2Task1Order, setReadingSec2Task1Order] = useState<number[]>([0, 1, 2, 3, 4, 5]);
  const [readingSec2Task2Order, setReadingSec2Task2Order] = useState<number[]>([0, 1, 2, 3, 4, 5]);
  const [readingSec2Task1Touched, setReadingSec2Task1Touched] = useState<boolean>(false);
  const [readingSec2Task2Touched, setReadingSec2Task2Touched] = useState<boolean>(false);
  const [readingSec3Answers, setReadingSec3Answers] = useState<Record<string, string>>({});
  const [readingSec4Answers, setReadingSec4Answers] = useState<Record<string, number>>({});
  const [writingPart1Answers, setWritingPart1Answers] = useState<Record<string, string>>({});
  const [writingPart2Answer, setWritingPart2Answer] = useState<string>('');
  const [writingPart3Answers, setWritingPart3Answers] = useState<Record<string, string>>({});
  const [writingPart4AAnswer, setWritingPart4AAnswer] = useState<string>('');
  const [writingPart4BAnswer, setWritingPart4BAnswer] = useState<string>('');

  const studentHistory = useMemo(() => {
    void historyVersion;
    return studentId ? getStudentHistory(studentId) : { core: [], reading: [], writing: [], full: [] };
  }, [studentId, historyVersion]);

  const getInProgressKey = useCallback(
    (sId: string, m: ExamSectionMode) => `ECS_PHASE2_ACTIVE_${sId}_${m}`,
    []
  );

  // Check if there is an in-progress session for the current student & mode
  const inProgressTestNumber = useMemo(() => {
    if (!studentId) return null;
    try {
      const raw = localStorage.getItem(getInProgressKey(studentId, mode));
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return typeof parsed.testNumber === 'number' ? parsed.testNumber : null;
    } catch {
      return null;
    }
  }, [studentId, mode, phase, historyVersion, getInProgressKey]);

  // Load current test data from banks
  const grammarQuestions = useMemo(
    () => (mode === 'core' || mode === 'full' ? getGrammarQuestionsByTest(testNumber) : []),
    [mode, testNumber]
  );

  const vocabQuestions = useMemo(
    () => (mode === 'core' || mode === 'full' ? getVocabularyQuestionsByTest(testNumber) : []),
    [mode, testNumber]
  );

  const vocabTasks = useMemo(() => {
    const groups: Record<number, VocabularyQuestionItem[]> = { 1: [], 2: [], 3: [], 4: [], 5: [] };
    vocabQuestions.forEach((q) => {
      if (groups[q.taskNumber]) groups[q.taskNumber].push(q);
    });
    return [1, 2, 3, 4, 5].map((taskNum) => groups[taskNum]);
  }, [vocabQuestions]);

  const readingTest = useMemo(
    () => (mode === 'reading' || mode === 'full' ? getReadingTestByNumber(testNumber) : undefined),
    [mode, testNumber]
  );

  const writingTest = useMemo(
    () => (mode === 'writing' || mode === 'full' ? getWritingTest(testNumber) : undefined),
    [mode, testNumber]
  );

  const totalScreens = mode === 'full' ? 39 : mode === 'core' ? 30 : mode === 'reading' ? 5 : 4;
  const totalDurationSeconds = DURATIONS[mode];

  const clearSavedSession = useCallback(
    (sId: string | null, m: ExamSectionMode) => {
      if (!sId) return;
      try {
        localStorage.removeItem(getInProgressKey(sId, m));
      } catch {
        // Ignore
      }
    },
    [getInProgressKey]
  );

  // Start a specific test number (either newly randomly assigned or retaken)
  const startTestNumber = useCallback(
    (selectedMode: ExamSectionMode, selectedTestNum: number) => {
      clearSavedSession(studentId, selectedMode);
      setMode(selectedMode);
      setTestNumber(selectedTestNum);
      setCurrentIndex(0);
      setSecondsRemaining(DURATIONS[selectedMode]);
      setBookmarks({});
      setVisited({ 0: true });

      setGrammarAnswers({});
      setVocabAnswers({});
      setReadingSec1Answers({});

      if (selectedMode === 'reading' || selectedMode === 'full') {
        const rt = getReadingTestByNumber(selectedTestNum);
        const t1Len = rt?.section2.tasks?.[0]?.sentences.length ?? rt?.section2.sentences.length ?? 6;
        const t2Len = rt?.section2.tasks?.[1]?.sentences.length ?? 6;
        setReadingSec2Task1Order(Array.from({ length: t1Len }, (_, i) => i));
        setReadingSec2Task2Order(Array.from({ length: t2Len }, (_, i) => i));
      } else {
        setReadingSec2Task1Order([0, 1, 2, 3, 4, 5]);
        setReadingSec2Task2Order([0, 1, 2, 3, 4, 5]);
      }
      setReadingSec2Task1Touched(false);
      setReadingSec2Task2Touched(false);

      setReadingSec3Answers({});
      setReadingSec4Answers({});
      setWritingPart1Answers({});
      setWritingPart2Answer('');
      setWritingPart3Answers({});
      setWritingPart4AAnswer('');
      setWritingPart4BAnswer('');

      setPhase('active');
    },
    [clearSavedSession, studentId]
  );

  // Assign a random unused test for the guest user
  const handleStartRandomTest = () => {
    const assignment = pickRandomUnusedTest(studentId, mode);
    if (assignment.exhausted || assignment.testNumber === null) {
      return;
    }
    markTestUsed(studentId, mode, assignment.testNumber);
    setHistoryVersion((v) => v + 1);
    startTestNumber(mode, assignment.testNumber);
  };

  // Resume an in-progress session for the current student & mode
  const handleResumeTest = () => {
    if (!studentId) return;
    try {
      const raw = localStorage.getItem(getInProgressKey(studentId, mode));
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (typeof saved.testNumber !== 'number') return;

      setTestNumber(saved.testNumber);
      setCurrentIndex(typeof saved.currentIndex === 'number' ? saved.currentIndex : 0);
      setSecondsRemaining(
        typeof saved.secondsRemaining === 'number' && saved.secondsRemaining > 0
          ? saved.secondsRemaining
          : DURATIONS[mode]
      );
      setBookmarks(saved.bookmarks || {});
      setVisited(saved.visited || { 0: true });
      setGrammarAnswers(saved.grammarAnswers || {});
      setVocabAnswers(saved.vocabAnswers || {});
      setReadingSec1Answers(saved.readingSec1Answers || {});
      setReadingSec2Task1Order(saved.readingSec2Task1Order || [0, 1, 2, 3, 4, 5]);
      setReadingSec2Task2Order(saved.readingSec2Task2Order || [0, 1, 2, 3, 4, 5]);
      setReadingSec2Task1Touched(!!saved.readingSec2Task1Touched);
      setReadingSec2Task2Touched(!!saved.readingSec2Task2Touched);
      setReadingSec3Answers(saved.readingSec3Answers || {});
      setReadingSec4Answers(saved.readingSec4Answers || {});
      setWritingPart1Answers(saved.writingPart1Answers || {});
      setWritingPart2Answer(saved.writingPart2Answer || '');
      setWritingPart3Answers(saved.writingPart3Answers || {});
      setWritingPart4AAnswer(saved.writingPart4AAnswer || '');
      setWritingPart4BAnswer(saved.writingPart4BAnswer || '');
      setPhase('active');
    } catch {
      // Ignore corrupt storage
    }
  };

  const handleSubmitExam = useCallback(() => {
    clearSavedSession(studentId, mode);
    setPhase('results');
  }, [clearSavedSession, studentId, mode]);

  // Countdown timer
  useEffect(() => {
    if (phase !== 'active') return;
    const timer = window.setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          clearSavedSession(studentId, mode);
          setPhase('results');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, clearSavedSession, studentId, mode]);

  // Persist session answers in localStorage per student & mode
  useEffect(() => {
    if (phase !== 'active' || !studentId) return;
    try {
      const payload = {
        testNumber,
        currentIndex,
        secondsRemaining,
        bookmarks,
        visited,
        grammarAnswers,
        vocabAnswers,
        readingSec1Answers,
        readingSec2Task1Order,
        readingSec2Task2Order,
        readingSec2Task1Touched,
        readingSec2Task2Touched,
        readingSec3Answers,
        readingSec4Answers,
        writingPart1Answers,
        writingPart2Answer,
        writingPart3Answers,
        writingPart4AAnswer,
        writingPart4BAnswer
      };
      localStorage.setItem(getInProgressKey(studentId, mode), JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    phase,
    studentId,
    mode,
    testNumber,
    currentIndex,
    secondsRemaining,
    bookmarks,
    visited,
    grammarAnswers,
    vocabAnswers,
    readingSec1Answers,
    readingSec2Task1Order,
    readingSec2Task2Order,
    readingSec2Task1Touched,
    readingSec2Task2Touched,
    readingSec3Answers,
    readingSec4Answers,
    writingPart1Answers,
    writingPart2Answer,
    writingPart3Answers,
    writingPart4AAnswer,
    writingPart4BAnswer,
    getInProgressKey
  ]);

  // Determine whether each screen is attempted
  const isScreenAttempted = useCallback(
    (idx: number): boolean => {
      const checkCore = (cIdx: number) => {
        if (cIdx < 25) {
          const q = grammarQuestions[cIdx];
          return q ? grammarAnswers[q.id] !== undefined : false;
        }
        const taskItems = vocabTasks[cIdx - 25] || [];
        return taskItems.some((item) => !!vocabAnswers[item.id]);
      };

      const checkReading = (rIdx: number) => {
        if (!readingTest) return false;
        if (rIdx === 0) {
          return readingTest.section1.paragraphs.some(
            (p) => readingSec1Answers[p.gapId] !== undefined && readingSec1Answers[p.gapId] >= 0
          );
        }
        if (rIdx === 1) return readingSec2Task1Touched;
        if (rIdx === 2) return readingSec2Task2Touched;
        if (rIdx === 3) {
          return readingTest.section3.questions.some((q) => !!readingSec3Answers[q.id]);
        }
        if (rIdx === 4) {
          return readingTest.section4.paragraphs.some(
            (p) => readingSec4Answers[p.id] !== undefined && readingSec4Answers[p.id] >= 0
          );
        }
        return false;
      };

      const checkWriting = (wIdx: number) => {
        if (!writingTest) return false;
        if (wIdx === 0) {
          return writingTest.part1.questions.some((q) => countWords(writingPart1Answers[q.id] || '') > 0);
        }
        if (wIdx === 1) return countWords(writingPart2Answer) > 0;
        if (wIdx === 2) {
          return writingTest.part3.memberChats.some((c) => countWords(writingPart3Answers[c.id] || '') > 0);
        }
        if (wIdx === 3) {
          return countWords(writingPart4AAnswer) > 0 || countWords(writingPart4BAnswer) > 0;
        }
        return false;
      };

      if (mode === 'core') return checkCore(idx);
      if (mode === 'reading') return checkReading(idx);
      if (mode === 'writing') return checkWriting(idx);
      if (mode === 'full') {
        if (idx < 30) return checkCore(idx);
        if (idx < 35) return checkReading(idx - 30);
        return checkWriting(idx - 35);
      }

      return false;
    },
    [
      mode,
      grammarQuestions,
      grammarAnswers,
      vocabTasks,
      vocabAnswers,
      readingTest,
      readingSec1Answers,
      readingSec2Task1Touched,
      readingSec2Task2Touched,
      readingSec3Answers,
      readingSec4Answers,
      writingTest,
      writingPart1Answers,
      writingPart2Answer,
      writingPart3Answers,
      writingPart4AAnswer,
      writingPart4BAnswer
    ]
  );

  const questionsStatus: QuestionStatusItem[] = useMemo(
    () =>
      Array.from({ length: totalScreens }, (_, i) => {
        let label = (i + 1).toString().padStart(2, '0');
        if (mode === 'full') {
          if (i < 25) label = `G${(i + 1).toString().padStart(2, '0')}`;
          else if (i < 30) label = `V${(i + 1).toString().padStart(2, '0')}`;
          else if (i < 35) label = `R${(i - 29).toString().padStart(2, '0')}`;
          else label = `W${(i - 34).toString().padStart(2, '0')}`;
        }
        return {
          index: i,
          label,
          isSeen: !!visited[i],
          isAttempted: isScreenAttempted(i),
          isBookmarked: !!bookmarks[i]
        };
      }),
    [totalScreens, mode, visited, isScreenAttempted, bookmarks]
  );

  const handleNavigate = (newIdx: number) => {
    if (newIdx >= 0 && newIdx < totalScreens) {
      setCurrentIndex(newIdx);
      setVisited((prev) => ({ ...prev, [newIdx]: true }));
    }
  };

  const handleToggleBookmark = () => {
    setBookmarks((prev) => ({ ...prev, [currentIndex]: !prev[currentIndex] }));
  };

  // --- RENDER RESULTS ---
  if (phase === 'results') {
    return (
      <ExamResultsView
        mode={mode}
        testNumber={testNumber}
        timeSpentSeconds={totalDurationSeconds - secondsRemaining}
        grammarQuestions={grammarQuestions}
        grammarAnswers={grammarAnswers}
        vocabQuestions={vocabQuestions}
        vocabAnswers={vocabAnswers}
        readingTest={readingTest}
        readingSec1Answers={readingSec1Answers}
        readingSec2Task1Order={readingSec2Task1Order}
        readingSec2Task2Order={readingSec2Task2Order}
        readingSec3Answers={readingSec3Answers}
        readingSec4Answers={readingSec4Answers}
        writingTest={writingTest}
        writingPart1Answers={writingPart1Answers}
        writingPart2Answer={writingPart2Answer}
        writingPart3Answers={writingPart3Answers}
        writingPart4AAnswer={writingPart4AAnswer}
        writingPart4BAnswer={writingPart4BAnswer}
        onRetake={() => startTestNumber(mode, testNumber)}
        onChangeTest={() => setPhase('setup')}
        onExitToPlatform={onExitToPlatform}
      />
    );
  }

  // --- RENDER RANDOM TEST LAUNCHER / SETUP ---
  if (phase === 'setup') {
    const totalForMode = SECTION_TOTAL_TESTS[mode];
    const usedForMode = studentHistory[mode].length;
    const remainingForMode = Math.max(0, totalForMode - usedForMode);
    const isExhausted = !!studentId && remainingForMode === 0;

    return (
      <div
        className={`min-h-screen transition-colors duration-200 py-8 sm:py-10 px-4 sm:px-6 ${
          setupDarkMode
            ? 'ecs-exam-dark bg-[#090d16] text-slate-100'
            : 'ecs-exam-light bg-[#f8fafc] text-slate-900'
        }`}
      >
        <div className="max-w-4xl mx-auto">
          {/* Top Bar: Practice Mode Info + Light/Dark Mode Toggle */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 shadow-sm">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-[#1e3a8a] text-white font-bold text-xs flex items-center justify-center shrink-0">
                ECS
              </span>
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  ICAP ECS Practice Portal
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Open Access &bull; Progress saved locally on this device
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={toggleSetupDarkMode}
                aria-label="Toggle Dark Mode"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                {setupDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" />}
                <span>{setupDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
            </div>
          </div>

          <div className="mb-8 text-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              ICAP ECS Official Exam Engine
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Random Practice Test System
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2 max-w-2xl mx-auto">
              All {TOTAL_GRAMMAR_QUESTIONS} Grammar MCQs, {TOTAL_VOCABULARY_QUESTIONS} Vocabulary items, {TOTAL_READING_QUESTIONS} Reading questions ({TOTAL_READING_PASSAGES} passages), and {getWritingTestsCount()} Writing tests are assigned randomly without repeats until all tests in the section are completed.
            </p>
          </div>

          {/* Section Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <button
              type="button"
              onClick={() => setMode('full')}
              className={`text-left p-5 rounded-2xl border-2 transition-all relative ${
                mode === 'full'
                  ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/30 shadow-md'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <span className="absolute top-3.5 right-3.5 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                Full Mock
              </span>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center mb-3">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h2 className="font-bold text-base text-slate-900 dark:text-white">
                Full ECS Mock Test
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                All 3 Sections (39 Screens, 150 Marks) &bull; {SECTION_TOTAL_TESTS.full} Tests
              </p>
              <div className="mt-3 flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-blue-700 dark:text-blue-400">
                  <Clock className="w-3.5 h-3.5" /> 1h 45m
                </span>
                {studentId && (
                  <span className="text-slate-500 dark:text-slate-400">
                    {studentHistory.full.length}/{SECTION_TOTAL_TESTS.full} used
                  </span>
                )}
              </div>
            </button>

            <button
              type="button"
              onClick={() => setMode('core')}
              className={`text-left p-5 rounded-2xl border-2 transition-all ${
                mode === 'core'
                  ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/30 shadow-md'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-3">
                <Layers className="w-5 h-5" />
              </div>
              <h2 className="font-bold text-base text-slate-900 dark:text-white">
                Grammar &amp; Vocabulary
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                30 Screens (Q1–25 Grammar, Q26–30 Vocab) &bull; {TOTAL_READING_TESTS} Tests
              </p>
              <div className="mt-3 flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-blue-700 dark:text-blue-400">
                  <Clock className="w-3.5 h-3.5" /> 25 Minutes
                </span>
                {studentId && (
                  <span className="text-slate-500 dark:text-slate-400">
                    {studentHistory.core.length}/{SECTION_TOTAL_TESTS.core} used
                  </span>
                )}
              </div>
            </button>

            <button
              type="button"
              onClick={() => setMode('reading')}
              className={`text-left p-5 rounded-2xl border-2 transition-all ${
                mode === 'reading'
                  ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/30 shadow-md'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center mb-3">
                <BookOpen className="w-5 h-5" />
              </div>
              <h2 className="font-bold text-base text-slate-900 dark:text-white">
                Reading Comprehension
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                4 Parts across 5 Screens (29 Items) &bull; {TOTAL_READING_TESTS} Tests
              </p>
              <div className="mt-3 flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-indigo-700 dark:text-indigo-400">
                  <Clock className="w-3.5 h-3.5" /> 30 Minutes
                </span>
                {studentId && (
                  <span className="text-slate-500 dark:text-slate-400">
                    {studentHistory.reading.length}/{SECTION_TOTAL_TESTS.reading} used
                  </span>
                )}
              </div>
            </button>

            <button
              type="button"
              onClick={() => setMode('writing')}
              className={`text-left p-5 rounded-2xl border-2 transition-all ${
                mode === 'writing'
                  ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/30 shadow-md'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-3">
                <PenTool className="w-5 h-5" />
              </div>
              <h2 className="font-bold text-base text-slate-900 dark:text-white">
                Writing Skills
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                4 Parts across 4 Screens (11 Tasks) &bull; {getWritingTestsCount()} Tests
              </p>
              <div className="mt-3 flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                  <Clock className="w-3.5 h-3.5" /> 50 Minutes
                </span>
                {studentId && (
                  <span className="text-slate-500 dark:text-slate-400">
                    {studentHistory.writing.length}/{SECTION_TOTAL_TESTS.writing} used
                  </span>
                )}
              </div>
            </button>
          </div>

          {/* Random Assignment Action Panel (No Manual Selection) */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
            {isExhausted ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-amber-700 dark:text-amber-400">
                    All {totalForMode} {mode.toUpperCase()} Tests Completed!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                    You have completed every eligible test in this section without repeats. Reset your cycle to practice them again in a new random order.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    resetSectionCycle(studentId, mode);
                    setHistoryVersion((v) => v + 1);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-sm transition-all shrink-0"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Start New Cycle</span>
                </button>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Shuffle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>{mode === 'full' ? 'FULL ECS MOCK TEST' : mode.toUpperCase()} — Random Assignment</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Remaining unused tests: <strong className="text-blue-600 dark:text-blue-400">{remainingForMode}</strong> of {totalForMode}. The system will assign an unseen test automatically.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {inProgressTestNumber !== null && (
                    <button
                      type="button"
                      onClick={handleResumeTest}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-all active:scale-95"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>Resume In-Progress Test</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleStartRandomTest}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1e3a8a] hover:bg-blue-900 text-white font-bold text-sm shadow-sm transition-all active:scale-95"
                  >
                    <Shuffle className="w-4 h-4" />
                    <span>Start Random Practice Test</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- RENDER ACTIVE EXAM SCREEN ---
  const sectionTitle =
    mode === 'core'
      ? 'GRAMMAR AND VOCABULARY'
      : mode === 'reading'
      ? 'READING'
      : mode === 'writing'
      ? 'WRITING'
      : currentIndex < 30
      ? 'SECTION 1: GRAMMAR AND VOCABULARY'
      : currentIndex < 35
      ? 'SECTION 2: READING'
      : 'SECTION 3: WRITING';

  const renderCoreScreen = (cIdx: number) => {
    if (cIdx < 25) {
      const q = grammarQuestions[cIdx];
      if (!q) return null;
      return (
        <GrammarQuestionCard
          questionNumber={cIdx + 1}
          prompt={q.question}
          options={q.options}
          selectedIndex={grammarAnswers[q.id] ?? null}
          onSelectOption={(optIdx) =>
            setGrammarAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
          }
        />
      );
    }

    const taskIdx = cIdx - 25; // 0..4
    const taskItems = vocabTasks[taskIdx] || [];
    const firstItem = taskItems[0];
    if (!firstItem) return null;

    return (
      <VocabDropdownTask
        screenNumber={cIdx + 1}
        taskNumber={taskIdx + 1}
        taskType={firstItem.taskType}
        questions={taskItems}
        selectedAnswers={vocabAnswers}
        onSelectAnswer={(qId, ans) =>
          setVocabAnswers((prev) => ({ ...prev, [qId]: ans }))
        }
      />
    );
  };

  const renderReadingScreen = (rIdx: number) => {
    if (!readingTest) return null;
    if (rIdx === 0) {
      return (
        <ReadingPart1Cloze
          section={readingTest.section1}
          selectedAnswers={readingSec1Answers}
          onSelectAnswer={(gapId, optIdx) =>
            setReadingSec1Answers((prev) => ({ ...prev, [gapId]: optIdx }))
          }
        />
      );
    }
    if (rIdx === 1) {
      const t1 = readingTest.section2.tasks?.[0] || {
        title: readingTest.section2.title,
        topic: readingTest.section2.topic,
        sentences: readingTest.section2.sentences
      };
      return (
        <ReadingPart2Ordering
          taskNumber={1}
          title={t1.title}
          topic={t1.topic}
          sentences={t1.sentences}
          currentOrder={readingSec2Task1Order}
          onUpdateOrder={(ord) => {
            setReadingSec2Task1Order(ord);
            setReadingSec2Task1Touched(true);
          }}
        />
      );
    }
    if (rIdx === 2) {
      const t2 = readingTest.section2.tasks?.[1] || {
        title: readingTest.section2.title,
        topic: readingTest.section2.topic,
        sentences: readingTest.section2.sentences
      };
      return (
        <ReadingPart2Ordering
          taskNumber={2}
          title={t2.title}
          topic={t2.topic}
          sentences={t2.sentences}
          currentOrder={readingSec2Task2Order}
          onUpdateOrder={(ord) => {
            setReadingSec2Task2Order(ord);
            setReadingSec2Task2Touched(true);
          }}
        />
      );
    }
    if (rIdx === 3) {
      return (
        <ReadingPart3OpinionMatch
          section={readingTest.section3}
          selectedAnswers={readingSec3Answers}
          onSelectAnswer={(qId, personId) =>
            setReadingSec3Answers((prev) => ({ ...prev, [qId]: personId }))
          }
        />
      );
    }
    if (rIdx === 4) {
      return (
        <ReadingPart4HeadingMatch
          section={readingTest.section4}
          selectedAnswers={readingSec4Answers}
          onSelectAnswer={(pId, hIdx) =>
            setReadingSec4Answers((prev) => ({ ...prev, [pId]: hIdx }))
          }
        />
      );
    }
    return null;
  };

  const renderWritingScreen = (wIdx: number) => {
    if (!writingTest) return null;
    if (wIdx === 0) {
      return (
        <WritingPart1WordLevel
          part={writingTest.part1}
          answers={writingPart1Answers}
          onUpdateAnswer={(qId, val) =>
            setWritingPart1Answers((prev) => ({ ...prev, [qId]: val }))
          }
        />
      );
    }
    if (wIdx === 1) {
      return (
        <WritingPart2FormFill
          part={writingTest.part2}
          answer={writingPart2Answer}
          onUpdateAnswer={setWritingPart2Answer}
        />
      );
    }
    if (wIdx === 2) {
      return (
        <WritingPart3Chat
          part={writingTest.part3}
          answers={writingPart3Answers}
          onUpdateAnswer={(cId, val) =>
            setWritingPart3Answers((prev) => ({ ...prev, [cId]: val }))
          }
        />
      );
    }
    if (wIdx === 3) {
      return (
        <WritingPart4Emails
          part={writingTest.part4}
          taskAAnswer={writingPart4AAnswer}
          taskBAnswer={writingPart4BAnswer}
          onUpdateTaskA={setWritingPart4AAnswer}
          onUpdateTaskB={setWritingPart4BAnswer}
        />
      );
    }
    return null;
  };

  const renderScreenContent = () => {
    if (mode === 'core') return renderCoreScreen(currentIndex);
    if (mode === 'reading') return renderReadingScreen(currentIndex);
    if (mode === 'writing') return renderWritingScreen(currentIndex);
    if (mode === 'full') {
      if (currentIndex < 30) return renderCoreScreen(currentIndex);
      if (currentIndex < 35) return renderReadingScreen(currentIndex - 30);
      return renderWritingScreen(currentIndex - 35);
    }
    return null;
  };

  const sectionProgressBar =
    mode === 'full' ? (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {[
          {
            id: 'core',
            label: '1. Grammar & Vocab',
            startIdx: 0,
            endIdx: 29,
            attempted: questionsStatus.slice(0, 30).filter((q) => q.isAttempted).length,
            total: 30
          },
          {
            id: 'reading',
            label: '2. Reading',
            startIdx: 30,
            endIdx: 34,
            attempted: questionsStatus.slice(30, 35).filter((q) => q.isAttempted).length,
            total: 5
          },
          {
            id: 'writing',
            label: '3. Writing',
            startIdx: 35,
            endIdx: 38,
            attempted: questionsStatus.slice(35, 39).filter((q) => q.isAttempted).length,
            total: 4
          }
        ].map((sec) => {
          const isActiveSec = currentIndex >= sec.startIdx && currentIndex <= sec.endIdx;
          const pct = Math.round((sec.attempted / sec.total) * 100);
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => handleNavigate(sec.startIdx)}
              className={`text-left px-3.5 py-2.5 rounded-xl border transition-all ${
                isActiveSec
                  ? 'border-blue-600 bg-blue-50/90 dark:bg-blue-950/40 shadow-sm'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs font-bold">
                <span className={isActiveSec ? 'text-blue-700 dark:text-blue-300' : 'text-slate-700 dark:text-slate-200'}>
                  {sec.label}
                </span>
                <span className="font-mono text-slate-500 dark:text-slate-400">
                  {sec.attempted}/{sec.total}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    isActiveSec ? 'bg-blue-600 dark:bg-blue-400' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>
    ) : undefined;

  return (
    <ExamShell
      title={mode === 'full' ? 'ICAP ECS Full Mock Test' : 'ICAP ECS Practice Test'}
      sectionTitle={sectionTitle}
      testVersion={`Test ${testNumber.toString().padStart(3, '0')}`}
      currentQuestionIndex={currentIndex}
      totalQuestions={totalScreens}
      secondsRemaining={secondsRemaining}
      totalDurationSeconds={totalDurationSeconds}
      isBookmarked={!!bookmarks[currentIndex]}
      onToggleBookmark={handleToggleBookmark}
      questionsStatus={questionsStatus}
      onSelectQuestion={handleNavigate}
      onPrevious={() => handleNavigate(currentIndex - 1)}
      onNext={() => handleNavigate(currentIndex + 1)}
      onSubmit={handleSubmitExam}
      canGoPrevious={currentIndex > 0}
      isLastQuestion={currentIndex === totalScreens - 1}
      nextButtonText={currentIndex === totalScreens - 1 ? 'Submit' : 'Next'}
      onBack={() => setPhase('setup')}
      sectionProgressBar={sectionProgressBar}
    >
      {renderScreenContent()}
    </ExamShell>
  );
};
