import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  Award,
  BookOpen,
  RotateCcw,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  FileText,
  Moon,
  Sun
} from 'lucide-react';
import { GrammarQuestionBankItem } from '../../data/grammarQuestionBank';
import { VocabularyQuestionItem } from '../../data/vocabularyQuestionBank';
import { ReadingTestItem } from '../../data/readingQuestionBank';
import { WRITING_MARKING_GUIDE } from '../../data/writingQuestionBank';
import { AptisWritingModule } from '../../types';
import { countWords, useExamZoom, ZoomControlPill } from './examUtils';
import { AptisCandidateReport } from './AptisCandidateReport';

export type ExamSectionMode = 'core' | 'reading' | 'writing' | 'full';

export interface ExamResultsViewProps {
  mode: ExamSectionMode;
  testNumber: number;
  timeSpentSeconds: number;
  // Core data & answers
  grammarQuestions?: GrammarQuestionBankItem[];
  grammarAnswers?: Record<string, number>;
  vocabQuestions?: VocabularyQuestionItem[];
  vocabAnswers?: Record<string, string>;
  // Reading data & answers
  readingTest?: ReadingTestItem;
  readingSec1Answers?: Record<string, number>;
  readingSec2Task1Order?: number[];
  readingSec2Task2Order?: number[];
  readingSec3Answers?: Record<string, string>;
  readingSec4Answers?: Record<string, number>;
  // Writing data & answers
  writingTest?: AptisWritingModule;
  writingPart1Answers?: Record<string, string>;
  writingPart2Answer?: string;
  writingPart3Answers?: Record<string, string>;
  writingPart4AAnswer?: string;
  writingPart4BAnswer?: string;
  // Actions
  onRetake: () => void;
  onChangeTest: () => void;
  onExitToPlatform?: () => void;
}

function estimateCefrBand(percentage: number): { band: string; label: string; colorClass: string } {
  if (percentage >= 85) return { band: 'C / B2+', label: 'Upper-Intermediate / Proficient', colorClass: 'text-emerald-600 dark:text-emerald-400' };
  if (percentage >= 65) return { band: 'B2', label: 'Upper-Intermediate (Target Pass)', colorClass: 'text-blue-600 dark:text-blue-400' };
  if (percentage >= 45) return { band: 'B1', label: 'Intermediate', colorClass: 'text-amber-600 dark:text-amber-400' };
  if (percentage >= 25) return { band: 'A2', label: 'Elementary', colorClass: 'text-orange-600 dark:text-orange-400' };
  return { band: 'A1', label: 'Beginner', colorClass: 'text-red-600 dark:text-red-400' };
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${s}s`;
}

export const ExamResultsView: React.FC<ExamResultsViewProps> = ({
  mode,
  testNumber,
  timeSpentSeconds,
  grammarQuestions = [],
  grammarAnswers = {},
  vocabQuestions = [],
  vocabAnswers = {},
  readingTest,
  readingSec1Answers = {},
  readingSec2Task1Order = [],
  readingSec2Task2Order = [],
  readingSec3Answers = {},
  readingSec4Answers = {},
  writingTest,
  writingPart1Answers = {},
  writingPart2Answer = '',
  writingPart3Answers = {},
  writingPart4AAnswer = '',
  writingPart4BAnswer = '',
  onRetake,
  onChangeTest,
  onExitToPlatform
}) => {
  const [showReview, setShowReview] = useState(false);
  const { fontScale, zoomIn, zoomOut, resetZoom } = useExamZoom(true);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return typeof window !== 'undefined' && localStorage.getItem('ECS_A11Y_DARK') === 'true';
  });

  const toggleDarkMode = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    try {
      localStorage.setItem('ECS_A11Y_DARK', String(next));
    } catch {
      // Ignore
    }
  };

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (isDarkMode) {
      document.documentElement.classList.remove('ecs-exam-light');
    } else {
      document.documentElement.classList.add('ecs-exam-light');
    }
    return () => {
      document.documentElement.classList.remove('ecs-exam-light');
    };
  }, [isDarkMode]);

  // --- CORE SCORING ---
  let grammarCorrect = 0;
  grammarQuestions.forEach((q) => {
    if (grammarAnswers[q.id] === q.correctIndex) grammarCorrect++;
  });

  let vocabCorrect = 0;
  vocabQuestions.forEach((q) => {
    if (vocabAnswers[q.id] && vocabAnswers[q.id] === q.correctAnswer) vocabCorrect++;
  });

  const coreRaw = grammarCorrect + vocabCorrect;
  const coreMax = (grammarQuestions.length || 25) + (vocabQuestions.length || 25);

  // --- READING SCORING ---
  let rPart1Correct = 0;
  let rPart2Correct = 0;
  let rPart3Correct = 0;
  let rPart4Correct = 0;

  if (readingTest) {
    readingTest.section1.paragraphs.forEach((p) => {
      if (readingSec1Answers[p.gapId] === p.correctIndex) rPart1Correct++;
    });

    const t1 = readingTest.section2.tasks?.[0] || {
      correctOrder: readingTest.section2.correctOrder,
      sentences: readingTest.section2.sentences
    };
    const t2 = readingTest.section2.tasks?.[1];

    const scoreOrderTask = (userOrder: number[], correctOrder: number[]) => {
      let pts = 0;
      const startIdx = correctOrder[0] === 0 ? 1 : 0; // Position 0 is fixed Example when correctOrder[0]===0
      for (let i = startIdx; i < correctOrder.length; i++) {
        if (userOrder[i] === correctOrder[i]) pts++;
      }
      return pts;
    };

    rPart2Correct += scoreOrderTask(readingSec2Task1Order, t1.correctOrder);
    if (t2) {
      rPart2Correct += scoreOrderTask(readingSec2Task2Order, t2.correctOrder);
    }

    readingTest.section3.questions.forEach((q) => {
      if (readingSec3Answers[q.id] === q.correctPersonId) rPart3Correct++;
    });

    readingTest.section4.paragraphs.forEach((p) => {
      if (readingSec4Answers[p.id] === p.correctHeadingIndex) rPart4Correct++;
    });
  }

  const readingRaw = rPart1Correct + rPart2Correct + rPart3Correct + rPart4Correct;
  const readingRawMax = readingTest?.totalQuestions || 29;
  const readingScaled = Math.round((readingRaw / readingRawMax) * 50);

  // --- WRITING RUBRIC EVALUATION ---
  let writingScore50 = 0;
  let writingTasksCompleted = 0;
  const writingTotalTasks = 11; // 5 (P1) + 1 (P2) + 3 (P3) + 2 (P4)

  if (writingTest) {
    // Part 1: up to 10 marks (2 per item)
    writingTest.part1.questions.forEach((q) => {
      const wc = countWords(writingPart1Answers[q.id] || '');
      if (wc >= 1) {
        writingTasksCompleted++;
        writingScore50 += wc <= (q.maxWords || 5) ? 2 : 1;
      }
    });
    // Part 2: up to 10 marks
    const p2wc = countWords(writingPart2Answer);
    if (p2wc > 0) {
      writingTasksCompleted++;
      const min2 = writingTest.part2.minWords || 20;
      const max2 = writingTest.part2.maxWords || 30;
      writingScore50 += p2wc >= min2 && p2wc <= max2 ? 10 : p2wc >= 10 ? 7 : 4;
    }
    // Part 3: up to 15 marks (5 per chat)
    writingTest.part3.memberChats.forEach((c) => {
      const wc = countWords(writingPart3Answers[c.id] || '');
      if (wc > 0) {
        writingTasksCompleted++;
        const min3 = c.minWords || 30;
        const max3 = c.maxWords || 40;
        writingScore50 += wc >= min3 && wc <= max3 ? 5 : wc >= 15 ? 3.5 : 2;
      }
    });
    // Part 4A: up to 6 marks, Part 4B: up to 9 marks
    const p4awc = countWords(writingPart4AAnswer);
    if (p4awc > 0) {
      writingTasksCompleted++;
      writingScore50 +=
        p4awc >= (writingTest.part4.taskA.minWords || 40) &&
        p4awc <= (writingTest.part4.taskA.maxWords || 60)
          ? 6
          : p4awc >= 25
          ? 4
          : 2;
    }
    const p4bwc = countWords(writingPart4BAnswer);
    if (p4bwc > 0) {
      writingTasksCompleted++;
      writingScore50 +=
        p4bwc >= (writingTest.part4.taskB.minWords || 120) &&
        p4bwc <= (writingTest.part4.taskB.maxWords || 150)
          ? 9
          : p4bwc >= 70
          ? 6
          : 3;
    }
    writingScore50 = Math.round(writingScore50);
  }

  const fullTotal = coreRaw + readingScaled + writingScore50;
  const fullMax = coreMax + 100;

  const primaryPercentage =
    mode === 'core'
      ? Math.round((coreRaw / coreMax) * 100)
      : mode === 'reading'
      ? Math.round((readingRaw / readingRawMax) * 100)
      : mode === 'writing'
      ? Math.round((writingScore50 / 50) * 100)
      : Math.round((fullTotal / fullMax) * 100);

  const cefr = estimateCefrBand(primaryPercentage);

  return (
    <div
      className={`min-h-screen transition-colors duration-200 py-8 px-4 sm:px-6 ${
        isDarkMode
          ? 'ecs-exam-dark bg-[#090d16] text-slate-100'
          : 'ecs-exam-light bg-[#f8fafc] text-slate-900'
      }`}
    >
      <div className="max-w-4xl mx-auto space-y-6">
        {mode === 'full' ? (
          <>
            <AptisCandidateReport
              testNumber={testNumber}
              timeSpentFormatted={formatDuration(timeSpentSeconds)}
              readingScore={readingScaled}
              readingRaw={readingRaw}
              readingRawMax={readingRawMax}
              writingScore={writingScore50}
              coreScore={coreRaw}
              grammarCorrect={grammarCorrect}
              grammarTotal={grammarQuestions.length}
              vocabCorrect={vocabCorrect}
              vocabTotal={vocabQuestions.length}
            />
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5 flex flex-wrap items-center gap-3 print:hidden">
              <button
                type="button"
                onClick={() => setShowReview((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1e3a8a] hover:bg-blue-900 text-white text-sm font-semibold transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>{showReview ? 'Hide Answer Review & Explanations' : 'View Answer Review & Explanations'}</span>
                {showReview ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={onRetake}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 text-sm font-semibold transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake Test</span>
              </button>

              <button
                type="button"
                onClick={onChangeTest}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 text-sm font-semibold transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>Back to Exam Setup</span>
              </button>

              {onExitToPlatform && (
                <button
                  type="button"
                  onClick={onExitToPlatform}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
              )}

              <div className="ml-auto flex flex-wrap items-center gap-2">
                <ZoomControlPill
                  fontScale={fontScale}
                  onZoomOut={zoomOut}
                  onZoomIn={zoomIn}
                  onResetZoom={resetZoom}
                />
                <button
                  type="button"
                  onClick={toggleDarkMode}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  {isDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" />}
                  <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
              </div>
            </div>
          </>
        ) : (
        /* Top Result Summary Card for Individual Sections */
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 mb-2">
                <Award className="w-3.5 h-3.5" />
                {mode.toUpperCase()} &bull; Practice Test {testNumber} Complete
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Examination Results &amp; Evaluation
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Time Spent: <span className="font-mono font-semibold">{formatDuration(timeSpentSeconds)}</span>
              </p>
            </div>

            <div className="text-left sm:text-right">
              <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                Estimated CEFR Band
              </div>
              <div className={`text-3xl sm:text-4xl font-extrabold ${cefr.colorClass}`}>
                {cefr.band}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">{cefr.label}</div>
            </div>
          </div>

          {/* Section Breakdown Grid */}
          {mode === 'core' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Grammar</div>
                <div className="text-2xl font-bold mt-1 text-slate-900 dark:text-white">
                  {grammarCorrect} <span className="text-sm font-normal text-slate-400">/ {grammarQuestions.length}</span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Vocabulary</div>
                <div className="text-2xl font-bold mt-1 text-slate-900 dark:text-white">
                  {vocabCorrect} <span className="text-sm font-normal text-slate-400">/ {vocabQuestions.length}</span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800">
                <div className="text-xs font-semibold uppercase text-blue-700 dark:text-blue-300">Core Total</div>
                <div className="text-2xl font-bold mt-1 text-blue-900 dark:text-blue-100">
                  {coreRaw} <span className="text-sm font-normal opacity-70">/ {coreMax} ({primaryPercentage}%)</span>
                </div>
              </div>
            </div>
          )}

          {mode === 'reading' && (
            <div className="space-y-4 pt-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Part 1 (Cloze)</div>
                  <div className="text-xl font-bold mt-1">{rPart1Correct} / 5</div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Part 2 (Order)</div>
                  <div className="text-xl font-bold mt-1">{rPart2Correct} / 10</div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Part 3 (Opinion)</div>
                  <div className="text-xl font-bold mt-1">{rPart3Correct} / 7</div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Part 4 (Heading)</div>
                  <div className="text-xl font-bold mt-1">{rPart4Correct} / 7</div>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-blue-900 dark:text-blue-200">
                  Reading Score (Scaled to 50 Marks)
                </span>
                <span className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                  {readingScaled} / 50 <span className="text-sm font-normal opacity-75">(Raw: {readingRaw}/{readingRawMax})</span>
                </span>
              </div>
            </div>
          )}

          {mode === 'writing' && (
            <div className="space-y-4 pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <div className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Tasks Attempted</div>
                  <div className="text-2xl font-bold mt-1">{writingTasksCompleted} / {writingTotalTasks}</div>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                  <div className="text-xs font-semibold uppercase text-emerald-700 dark:text-emerald-300">
                    Word-Range &amp; Completion Score
                  </div>
                  <div className="text-2xl font-bold mt-1 text-emerald-900 dark:text-emerald-100">
                    {writingScore50} / 50
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Note: Writing responses are scored automatically for task completion and word-count compliance. Review the official B2 model answers and marking criteria below to self-evaluate grammar, vocabulary, register, and cohesion.
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowReview((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1e3a8a] hover:bg-blue-900 text-white text-sm font-semibold transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              <span>{showReview ? 'Hide Answer Review & Explanations' : 'View Answer Review & Explanations'}</span>
              {showReview ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onRetake}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 text-sm font-semibold transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake Test</span>
            </button>

            <button
              type="button"
              onClick={onChangeTest}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 text-sm font-semibold transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>Back to Exam Setup</span>
            </button>

            {onExitToPlatform && (
              <button
                type="button"
                onClick={onExitToPlatform}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            )}

            <div className="ml-auto flex flex-wrap items-center gap-2">
              <ZoomControlPill
                fontScale={fontScale}
                onZoomOut={zoomOut}
                onZoomIn={zoomIn}
                onResetZoom={resetZoom}
              />
              <button
                type="button"
                onClick={toggleDarkMode}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                {isDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" />}
                <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
            </div>
          </div>
        </div>
        )}

        {/* Detailed Answer Review & Bilingual Explanations */}
        {showReview && (
          <div className="space-y-6">
            {(mode === 'core' || mode === 'full') && (
              <>
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
                  <h2 className="text-lg font-bold mb-4">Grammar Review ({grammarCorrect}/{grammarQuestions.length})</h2>
                  <div className="space-y-4">
                    {grammarQuestions.map((q, idx) => {
                      const userIdx = grammarAnswers[q.id];
                      const isCorrect = userIdx === q.correctIndex;
                      return (
                        <div key={q.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <span className="text-sm font-semibold">
                              Q{idx + 1}. {q.question}
                            </span>
                            {isCorrect ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                            ) : (
                              <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                            )}
                          </div>
                          <div className="text-xs space-y-1 text-slate-600 dark:text-slate-300">
                            <div>
                              Your Answer:{' '}
                              <span className={isCorrect ? 'text-emerald-600 font-semibold' : 'text-red-600 font-semibold'}>
                                {userIdx !== undefined ? q.options[userIdx] : 'Not answered'}
                              </span>
                              {' | '}
                              Correct Answer:{' '}
                              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                                {q.options[q.correctIndex]}
                              </span>
                            </div>
                            <p className="text-slate-500 dark:text-slate-400 pt-1">{q.englishExplanation}</p>
                            <p className="text-slate-500 dark:text-slate-400" dir="rtl">{q.urduExplanation}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
                  <h2 className="text-lg font-bold mb-4">Vocabulary Review ({vocabCorrect}/{vocabQuestions.length})</h2>
                  <div className="space-y-4">
                    {vocabQuestions.map((q, idx) => {
                      const userAns = vocabAnswers[q.id];
                      const isCorrect = userAns === q.correctAnswer;
                      return (
                        <div key={q.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <span className="text-sm font-semibold">
                              Q{idx + 26} (Task {q.taskNumber}): {q.prompt}
                            </span>
                            {isCorrect ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                            ) : (
                              <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                            )}
                          </div>
                          <div className="text-xs space-y-1 text-slate-600 dark:text-slate-300">
                            <div>
                              Your Answer:{' '}
                              <span className={isCorrect ? 'text-emerald-600 font-semibold' : 'text-red-600 font-semibold'}>
                                {userAns || 'Not answered'}
                              </span>
                              {' | '}
                              Correct Answer:{' '}
                              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{q.correctAnswer}</span>
                            </div>
                            <p className="text-slate-500 dark:text-slate-400 pt-1">{q.explanation}</p>
                            <p className="text-slate-500 dark:text-slate-400" dir="rtl">{q.urduExplanation}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {(mode === 'reading' || mode === 'full') && readingTest && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
                <h2 className="text-lg font-bold">Reading Answer Key &amp; Explanations</h2>

                <div>
                  <h3 className="text-sm font-bold uppercase text-slate-500 mb-3">Part 1 — Email Cloze</h3>
                  <div className="space-y-3">
                    {readingTest.section1.paragraphs.map((p, idx) => {
                      const uIdx = readingSec1Answers[p.gapId];
                      const ok = uIdx === p.correctIndex;
                      const exp = readingTest.section1.explanations?.[p.gapId];
                      return (
                        <div key={p.gapId} className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                          <div className="font-semibold flex items-center justify-between">
                            <span>Gap {idx + 1}: {p.textBefore} [____] {p.textAfter}</span>
                            {ok ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <XCircle className="w-4 h-4 text-red-500" />}
                          </div>
                          <div>
                            Your Answer: <strong>{uIdx !== undefined && uIdx >= 0 ? p.options[uIdx] : 'None'}</strong> | Correct:{' '}
                            <strong className="text-emerald-600 dark:text-emerald-400">{p.options[p.correctIndex]}</strong>
                          </div>
                          {exp && <p className="text-slate-500">{exp.english}</p>}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold uppercase text-slate-500 mb-3">Part 2 — Sentence Ordering</h3>
                  <div className="space-y-3">
                    {[
                      {
                        label: 'Task 1',
                        task: readingTest.section2.tasks?.[0] || {
                          topic: readingTest.section2.topic,
                          sentences: readingTest.section2.sentences,
                          correctOrder: readingTest.section2.correctOrder,
                          explanation: readingTest.section2.explanation
                        },
                        userOrder: readingSec2Task1Order
                      },
                      ...(readingTest.section2.tasks?.[1]
                        ? [
                            {
                              label: 'Task 2',
                              task: readingTest.section2.tasks[1],
                              userOrder: readingSec2Task2Order
                            }
                          ]
                        : [])
                    ].map(({ label, task, userOrder }) => {
                      const formatOrder = (ord: number[]) =>
                        ord.map((idx) => String.fromCharCode(65 + idx)).join(' → ');
                      return (
                        <div key={label} className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs space-y-1.5">
                          <div className="font-semibold">
                            {label}: {task.topic}
                          </div>
                          <div>
                            Your Order: <strong>{formatOrder(userOrder)}</strong> | Correct Order:{' '}
                            <strong className="text-emerald-600 dark:text-emerald-400">{formatOrder(task.correctOrder)}</strong>
                          </div>
                          {task.explanation && <p className="text-slate-500">{task.explanation}</p>}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold uppercase text-slate-500 mb-3">Part 3 — Opinion Matching</h3>
                  <div className="space-y-2.5">
                    {readingTest.section3.questions.map((q, idx) => {
                      const uAns = readingSec3Answers[q.id];
                      const ok = uAns === q.correctPersonId;
                      return (
                        <div key={q.id} className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                          <div className="font-semibold flex items-center justify-between">
                            <span>{idx + 1}. {q.statement}</span>
                            {ok ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <XCircle className="w-4 h-4 text-red-500" />}
                          </div>
                          <div>
                            Your Answer: <strong>{uAns || 'None'}</strong> | Correct:{' '}
                            <strong className="text-emerald-600 dark:text-emerald-400">{q.correctPersonId}</strong>
                          </div>
                          <p className="text-slate-500">{q.explanation}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold uppercase text-slate-500 mb-3">Part 4 — Heading Matching</h3>
                  <div className="space-y-2.5">
                    {readingTest.section4.paragraphs.map((p) => {
                      const uIdx = readingSec4Answers[p.id];
                      const ok = uIdx === p.correctHeadingIndex;
                      return (
                        <div key={p.id} className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                          <div className="font-semibold flex items-center justify-between">
                            <span>Paragraph {p.paragraphNumber}</span>
                            {ok ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <XCircle className="w-4 h-4 text-red-500" />}
                          </div>
                          <div>
                            Your Heading: <strong>{uIdx !== undefined && uIdx >= 0 ? readingTest.section4.headings[uIdx] : 'None'}</strong> | Correct:{' '}
                            <strong className="text-emerald-600 dark:text-emerald-400">
                              {readingTest.section4.headings[p.correctHeadingIndex]}
                            </strong>
                          </div>
                          <p className="text-slate-500">{p.explanation}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {(mode === 'writing' || mode === 'full') && writingTest && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
                <h2 className="text-lg font-bold">Writing Model Answers &amp; Marking Guide</h2>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs space-y-2">
                  <div className="font-bold uppercase text-slate-600 dark:text-slate-300">Official Marking Criteria</div>
                  <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300">
                    <li><strong>Part 1:</strong> {WRITING_MARKING_GUIDE.part1.criteria.join(' ')}</li>
                    <li><strong>Part 2:</strong> {WRITING_MARKING_GUIDE.part2.criteria.join(' ')}</li>
                    <li><strong>Part 3:</strong> {WRITING_MARKING_GUIDE.part3.criteria.join(' ')}</li>
                    <li><strong>Part 4A (Informal):</strong> {WRITING_MARKING_GUIDE.part4.taskA.criteria.join(' ')}</li>
                    <li><strong>Part 4B (Formal):</strong> {WRITING_MARKING_GUIDE.part4.taskB.criteria.join(' ')}</li>
                  </ul>
                </div>

                {/* Model Answers & Submitted Responses */}
                <div className="space-y-4 text-sm">
                  <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                    <div className="font-bold mb-2">Part 1 — Word-Level Responses</div>
                    <div className="space-y-2 text-xs">
                      {writingTest.part1.questions.map((q, idx) => (
                        <div key={q.id} className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/40">
                          <div className="font-semibold text-slate-700 dark:text-slate-200">
                            {idx + 1}. {q.prompt}
                          </div>
                          <div className="mt-1 text-slate-600 dark:text-slate-300">
                            Your Answer: <strong>{writingPart1Answers[q.id]?.trim() || 'Not answered'}</strong> | Sample:{' '}
                            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{q.sampleAnswer}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                    <div className="font-bold">Part 2 — Form Completion</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      <strong>Your Response ({countWords(writingPart2Answer)} words):</strong>{' '}
                      {writingPart2Answer.trim() || 'Not answered'}
                    </div>
                    <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 pt-1">Model Answer:</div>
                    <p className="text-slate-600 dark:text-slate-300 whitespace-pre-line">{writingTest.part2.sampleAnswer}</p>
                  </div>
                  <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                    <div className="font-bold mb-2">Part 3 — Club Chat Replies</div>
                    <div className="space-y-3">
                      {writingTest.part3.memberChats.map((c) => {
                        const ans = writingPart3Answers[c.id] || '';
                        return (
                          <div key={c.id} className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/40 space-y-1 text-xs">
                            <div className="font-bold">{c.memberName}</div>
                            <div className="text-slate-500 dark:text-slate-400">
                              <strong>Your Reply ({countWords(ans)} words):</strong> {ans.trim() || 'Not answered'}
                            </div>
                            <div className="text-emerald-700 dark:text-emerald-400">
                              <strong>Model Reply:</strong> {c.sampleAnswer}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                    <div>
                      <div className="font-bold mb-1">Part 4 Task A — Informal Email</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mb-1.5 whitespace-pre-line">
                        <strong>Your Email ({countWords(writingPart4AAnswer)} words):</strong>{' '}
                        {writingPart4AAnswer.trim() || 'Not answered'}
                      </div>
                      <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Model Answer:</div>
                      <p className="text-slate-600 dark:text-slate-300 whitespace-pre-line">{writingTest.part4.taskA.sampleAnswer}</p>
                    </div>
                    <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                      <div className="font-bold mb-1">Part 4 Task B — Formal Email</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mb-1.5 whitespace-pre-line">
                        <strong>Your Email ({countWords(writingPart4BAnswer)} words):</strong>{' '}
                        {writingPart4BAnswer.trim() || 'Not answered'}
                      </div>
                      <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Model Answer:</div>
                      <p className="text-slate-600 dark:text-slate-300 whitespace-pre-line">{writingTest.part4.taskB.sampleAnswer}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
