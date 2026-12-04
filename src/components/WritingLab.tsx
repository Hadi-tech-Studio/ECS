import React, { useState, useMemo } from 'react';
import {
  PenTool,
  CheckCircle2,
  AlertCircle,
  Gauge,
  RefreshCw,
  FileText,
  Copy,
  BookOpen,
  ShieldAlert,
  Loader2,
  Check,
  ArrowLeft,
  Shuffle,
  ListChecks,
  Mail,
  RotateCcw
} from 'lucide-react';
import { WRITING_TESTS, WRITING_MARKING_GUIDE } from '../data/writingQuestionBank';
import { AptisWritingModule } from '../types';
import { analyzeWritingWithMistakes, WritingFeedbackResult } from '../lib/writingFeedback';
import { WritingFeedbackDisplay } from './WritingFeedbackDisplay';

export type EmailPracticeCategory = 'informal' | 'formal';

interface WritingLabProps {
  onBackToMain?: () => void;
}

const SEEN_KEY_PREFIX = 'ECS_WRITING_LAB_SEEN_';

function readSeenTests(category: EmailPracticeCategory): number[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(`${SEEN_KEY_PREFIX}${category}`);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveSeenTests(category: EmailPracticeCategory, nums: number[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(`${SEEN_KEY_PREFIX}${category}`, JSON.stringify(nums));
  } catch {
    // Ignore storage errors
  }
}

function pickNextUnseenTestNumber(category: EmailPracticeCategory, currentTestNum?: number): number {
  const seen = new Set(readSeenTests(category));
  const allNums = WRITING_TESTS.map((_, idx) => idx + 1);
  let candidates = allNums.filter((num) => !seen.has(num) && num !== currentTestNum);
  if (candidates.length === 0) {
    // Cycle complete — reset seen history (excluding current so we don't repeat immediately)
    saveSeenTests(category, currentTestNum ? [currentTestNum] : []);
    candidates = allNums.filter((num) => num !== currentTestNum);
  }
  const chosen = candidates[Math.floor(Math.random() * candidates.length)] || 1;
  const updated = Array.from(new Set([...readSeenTests(category), chosen]));
  saveSeenTests(category, updated);
  return chosen;
}

export const WritingLab: React.FC<WritingLabProps> = ({ onBackToMain }) => {
  const [category, setCategory] = useState<EmailPracticeCategory>('informal');
  const [testNumber, setTestNumber] = useState<number>(() => pickNextUnseenTestNumber('informal'));
  const [showTopicBrowser, setShowTopicBrowser] = useState<boolean>(false);

  const [studentText, setStudentText] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [feedbackResult, setFeedbackResult] = useState<WritingFeedbackResult | null>(null);
  const [copiedSample, setCopiedSample] = useState<boolean>(false);

  const currentModule: AptisWritingModule = useMemo(() => {
    return WRITING_TESTS[testNumber - 1] || WRITING_TESTS[0];
  }, [testNumber]);

  const activeTask = category === 'informal' ? currentModule.part4.taskA : currentModule.part4.taskB;
  const targetMinWords = activeTask.minWords || (category === 'informal' ? 40 : 120);
  const targetMaxWords = activeTask.maxWords || (category === 'informal' ? 60 : 150);
  const recipientLabel =
    category === 'informal'
      ? `Friend (${currentModule.part4.friendName || 'Friend'})`
      : currentModule.part4.recipientTitle || currentModule.part4.recipientName || 'Club Manager';
  const taskTitle = `Test ${testNumber}: ${currentModule.part4.clubName} — ${
    category === 'informal' ? 'Informal Email (Task A)' : 'Formal Email (Task B)'
  }`;
  const markingGuide =
    category === 'informal' ? WRITING_MARKING_GUIDE.part4.taskA : WRITING_MARKING_GUIDE.part4.taskB;

  const wordCount = useMemo(() => {
    return studentText.trim() ? studentText.trim().split(/\s+/).filter(Boolean).length : 0;
  }, [studentText]);

  const charCount = useMemo(() => studentText.length, [studentText]);

  const isWordCountValid = wordCount >= targetMinWords && wordCount <= targetMaxWords;
  const isTooShort = wordCount > 0 && wordCount < targetMinWords;
  const isTooLong = wordCount > targetMaxWords;

  const handleCategoryChange = (nextCategory: EmailPracticeCategory) => {
    if (nextCategory === category) return;
    setCategory(nextCategory);
    setTestNumber(pickNextUnseenTestNumber(nextCategory));
    setStudentText('');
    setFeedbackResult(null);
    setAnalysisError(null);
    setShowTopicBrowser(false);
  };

  const handleNextRandomTopic = () => {
    const nextNum = pickNextUnseenTestNumber(category, testNumber);
    setTestNumber(nextNum);
    setStudentText('');
    setFeedbackResult(null);
    setAnalysisError(null);
  };

  const handleSelectSpecificTopic = (num: number) => {
    setTestNumber(num);
    const updated = Array.from(new Set([...readSeenTests(category), num]));
    saveSeenTests(category, updated);
    setStudentText('');
    setFeedbackResult(null);
    setAnalysisError(null);
    setShowTopicBrowser(false);
  };

  const handleAnalyzeWriting = async () => {
    if (!studentText.trim() || isAnalyzing) return;
    setIsAnalyzing(true);
    setAnalysisError(null);

    try {
      const detailedFeedback = await analyzeWritingWithMistakes(
        studentText,
        {
          title: taskTitle,
          prompt: activeTask.prompt,
          contextNotice: currentModule.part4.contextNotice,
          recipient: recipientLabel,
          sampleAnswer: activeTask.sampleAnswer,
          taskType: category === 'informal' ? 'part4A' : 'part4B',
          customRange: { min: targetMinWords, max: targetMaxWords }
        },
        category
      );
      setFeedbackResult(detailedFeedback);

      try {
        const prevStr = localStorage.getItem('icap_writing_results');
        const prev = prevStr ? JSON.parse(prevStr) : [];
        prev.unshift({
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          scenarioTitle: taskTitle,
          score: detailedFeedback.score,
          bandRating: detailedFeedback.bandRating,
          toneRegister: detailedFeedback.toneRegister,
          wordCount
        });
        localStorage.setItem('icap_writing_results', JSON.stringify(prev.slice(0, 15)));
      } catch {
        // Ignore storage errors
      }
    } catch (err) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : 'Unable to complete AI qualitative assessment right now. Please retry.';
      setAnalysisError(msg);
      setFeedbackResult(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCopyModelAnswer = () => {
    if (activeTask.sampleAnswer && navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(activeTask.sampleAnswer)
        .then(() => {
          setCopiedSample(true);
          setTimeout(() => setCopiedSample(false), 2000);
        })
        .catch(() => {});
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Back to Main Page Navigation */}
      {onBackToMain && (
        <div className="flex items-center">
          <button
            onClick={onBackToMain}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-blue-400" />
            <span>Back to Main Page</span>
          </button>
        </div>
      )}

      {/* HEADER SECTION */}
      <div className="bg-slate-900 text-white rounded-3xl p-5 sm:p-6 shadow-xl border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-500/40">
              ICAP ECS Writing Practice
            </span>
            <span className="text-xs text-slate-300 font-semibold">
              Required Word Limit: {targetMinWords}–{targetMaxWords} words ({category === 'informal' ? 'Informal' : 'Formal'} Register)
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-display font-extrabold text-white">
            Email Writing Practice &amp; Diagnostic Evaluator
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Practice all 70 original ICAP ECS Part 4 email tasks (35 Informal + 35 Formal) with strict two-stage validation, mistake detection, and official model answers.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowTopicBrowser((prev) => !prev)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all cursor-pointer"
          >
            <ListChecks className="w-4 h-4 text-blue-400" />
            <span>{showTopicBrowser ? 'Hide Topic List' : 'Browse All 35 Topics'}</span>
          </button>

          <button
            type="button"
            onClick={handleNextRandomTopic}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-blue-500 hover:bg-blue-400 text-slate-950 shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
          >
            <Shuffle className="w-4 h-4" />
            <span>Next Random Topic</span>
          </button>
        </div>
      </div>

      {/* TWO SEPARATE EMAIL PRACTICE CATEGORIES */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => handleCategoryChange('informal')}
          className={`text-left p-5 rounded-2xl border-2 transition-all cursor-pointer ${
            category === 'informal'
              ? 'border-blue-600 bg-blue-50/80 dark:bg-blue-950/30 shadow-md'
              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
              <Mail className="w-4 h-4" /> Category A &bull; Task A
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200">
              40–60 words
            </span>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            Informal Email Practice
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Friendly, conversational tone to a friend ({WRITING_TESTS.length} original tasks). Appropriate casual greetings, closings, and natural expressions.
          </p>
        </button>

        <button
          type="button"
          onClick={() => handleCategoryChange('formal')}
          className={`text-left p-5 rounded-2xl border-2 transition-all cursor-pointer ${
            category === 'formal'
              ? 'border-indigo-600 bg-indigo-50/80 dark:bg-indigo-950/30 shadow-md'
              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
              <Mail className="w-4 h-4" /> Category B &bull; Task B
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200">
              120–150 words
            </span>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            Formal Email Practice
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Professional, polite tone to a manager/authority ({WRITING_TESTS.length} original tasks). Clear paragraphing, formal salutations, and complete responses.
          </p>
        </button>
      </div>

      {/* TOPIC BROWSER FOR REVISION (All 35 Original Tasks in Active Category) */}
      {showTopicBrowser && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              All {WRITING_TESTS.length} Original {category === 'informal' ? 'Informal (Task A)' : 'Formal (Task B)'} Email Topics
            </h3>
            <span className="text-xs text-slate-500">Select any topic for revision</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-64 overflow-y-auto pr-1">
            {WRITING_TESTS.map((mod, idx) => {
              const modNum = idx + 1;
              const isSelected = modNum === testNumber;
              return (
                <button
                  key={mod.part4.id || modNum}
                  type="button"
                  onClick={() => handleSelectSpecificTopic(modNum)}
                  className={`text-left px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 font-bold'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span className="font-mono font-bold mr-1.5">#{modNum}</span>
                  <span>{mod.part4.clubName}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ORIGINAL QUESTION & CONTEXT NOTICE CARD */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold text-xs shrink-0">
              <FileText className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{taskTitle}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Recipient:</span> {recipientLabel}
                {' | '}
                <span className="font-semibold text-slate-700 dark:text-slate-300">Word Limit:</span> {targetMinWords}–{targetMaxWords} words
              </p>
            </div>
          </div>

          {activeTask.sampleAnswer && (
            <button
              type="button"
              onClick={handleCopyModelAnswer}
              className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition cursor-pointer"
            >
              {copiedSample ? <Check className="w-3.5 h-3.5 text-blue-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSample ? 'Copied Model!' : 'Copy Model Answer'}</span>
            </button>
          )}
        </div>

        {/* Original Club Notice */}
        <div className="bg-slate-50 dark:bg-slate-950/60 p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Original Notice / Situation ({currentModule.part4.clubName})
          </div>
          <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
            {currentModule.part4.contextNotice}
          </p>
        </div>

        {/* Original Task Prompt */}
        <div className="p-4 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/60">
          <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300 mb-1">
            Your Task ({category === 'informal' ? 'Informal Email — 40–60 words' : 'Formal Email — 120–150 words'})
          </div>
          <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white leading-relaxed">
            {activeTask.prompt}
          </p>
        </div>

        {/* Official Marking Criteria */}
        <div className="text-xs text-slate-600 dark:text-slate-400">
          <strong className="text-slate-800 dark:text-slate-200 flex items-center gap-1.5 mb-1.5">
            <BookOpen className="w-3.5 h-3.5 text-blue-600" />
            ICAP ECS Marking Criteria ({category === 'informal' ? 'Task A' : 'Task B'}):
          </strong>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {markingGuide.criteria.map((c, idx) => (
              <div key={idx} className="flex items-start gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0 mt-1.5" />
                <span>{c}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* WRITING WORKSPACE */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <label className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <PenTool className="w-4 h-4 text-blue-600" />
            <span>Your {category === 'informal' ? 'Informal' : 'Formal'} Email Response</span>
          </label>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="text-xs px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-mono text-slate-700 dark:text-slate-200 font-semibold">
              {charCount} chars &bull; {wordCount} / {targetMinWords}–{targetMaxWords} words
            </div>

            {isWordCountValid && (
              <span className="flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/60 px-3 py-1 rounded-lg">
                <CheckCircle2 className="w-3.5 h-3.5" /> Target Word Count Met
              </span>
            )}

            {isTooShort && (
              <span className="flex items-center gap-1 text-xs font-bold text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/60 px-3 py-1 rounded-lg">
                <AlertCircle className="w-3.5 h-3.5" /> Too Short ({targetMinWords - wordCount} words below minimum)
              </span>
            )}

            {isTooLong && (
              <span className="flex items-center gap-1 text-xs font-bold text-rose-800 dark:text-rose-300 bg-rose-100 dark:bg-rose-950/60 px-3 py-1 rounded-lg">
                <ShieldAlert className="w-3.5 h-3.5" /> Exceeds Limit ({wordCount - targetMaxWords} words over)
              </span>
            )}
          </div>
        </div>

        <textarea
          value={studentText}
          onChange={(e) => setStudentText(e.target.value)}
          placeholder={`Write your ${category} email to ${recipientLabel} here...\n\nRequired word limit: ${targetMinWords}–${targetMaxWords} words.`}
          rows={9}
          className="w-full p-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm font-sans leading-relaxed text-slate-800 dark:text-slate-100 transition"
        />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Target: <strong>{targetMinWords}–{targetMaxWords} words</strong> &bull; Register:{' '}
            <strong>{category === 'informal' ? 'Friendly & Conversational' : 'Formal & Polite'}</strong>
          </p>

          <button
            type="button"
            onClick={handleAnalyzeWriting}
            disabled={isAnalyzing || !studentText.trim()}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white shadow-md transition-all cursor-pointer disabled:opacity-40"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
                <span>Evaluating Response...</span>
              </>
            ) : (
              <>
                <Gauge className="w-4 h-4 text-blue-400" />
                <span>Submit &amp; Run Diagnostic</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* ERROR WITH RETRY */}
      {analysisError && (
        <div className="p-4 rounded-2xl border border-rose-300 bg-rose-50 dark:bg-rose-950/30 dark:border-rose-800 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-semibold text-rose-800 dark:text-rose-200">{analysisError}</p>
          <button
            type="button"
            onClick={handleAnalyzeWriting}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retry Evaluation</span>
          </button>
        </div>
      )}

      {/* DIAGNOSTIC REPORT */}
      {feedbackResult && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-200 dark:border-slate-800 pb-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 uppercase tracking-wide">
                  Diagnostic Report
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  Word Count: {feedbackResult.wordCount ?? wordCount} (Target: {targetMinWords}–{targetMaxWords})
                </span>
                {feedbackResult.usedAiFallback && (
                  <button
                    type="button"
                    onClick={handleAnalyzeWriting}
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 hover:bg-amber-200 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" /> Retry AI Evaluation
                  </button>
                )}
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
                Overall Writing Score:{' '}
                <span className={feedbackResult.score >= 70 ? 'text-emerald-600' : feedbackResult.score >= 45 ? 'text-amber-600' : 'text-rose-600'}>
                  {feedbackResult.score} / 100
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <div className="px-4 py-3 rounded-2xl bg-slate-900 text-white text-center min-w-[140px]">
                <div className="text-[10px] uppercase font-bold text-slate-400">Performance Band</div>
                <div className="text-sm font-bold text-blue-400">{feedbackResult.bandRating}</div>
              </div>

              <div className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-center min-w-[120px] border border-slate-200 dark:border-slate-700">
                <div className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">Tone / Register</div>
                <div className="text-sm font-bold text-blue-600 dark:text-blue-400">{feedbackResult.toneRegister}</div>
              </div>

              <div className="grid grid-cols-4 gap-2 bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 text-center text-xs">
                <div>
                  <div className="text-[9px] font-bold text-slate-500">Task</div>
                  <div className="font-bold text-slate-900 dark:text-white">{feedbackResult.taskAchievementScore ?? feedbackResult.score}%</div>
                </div>
                <div>
                  <div className="text-[9px] font-bold text-slate-500">Grammar</div>
                  <div className="font-bold text-slate-900 dark:text-white">{feedbackResult.grammarScore}%</div>
                </div>
                <div>
                  <div className="text-[9px] font-bold text-slate-500">Vocab</div>
                  <div className="font-bold text-slate-900 dark:text-white">{feedbackResult.vocabularyScore}%</div>
                </div>
                <div>
                  <div className="text-[9px] font-bold text-slate-500">Cohesion</div>
                  <div className="font-bold text-slate-900 dark:text-white">{feedbackResult.cohesionScore}%</div>
                </div>
              </div>
            </div>
          </div>

          {/* Validation Issues & Improvement Suggestions */}
          {((feedbackResult.validationIssues && feedbackResult.validationIssues.length > 0) ||
            (feedbackResult.improvementSuggestions && feedbackResult.improvementSuggestions.length > 0)) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {feedbackResult.validationIssues && feedbackResult.validationIssues.length > 0 && (
                <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-xs space-y-1.5">
                  <strong className="block text-rose-900 dark:text-rose-200 font-bold">Detected Issues:</strong>
                  <ul className="list-disc pl-4 space-y-1 text-rose-800 dark:text-rose-300">
                    {feedbackResult.validationIssues.map((iss, i) => (
                      <li key={i}>{iss}</li>
                    ))}
                  </ul>
                </div>
              )}

              {feedbackResult.improvementSuggestions && feedbackResult.improvementSuggestions.length > 0 && (
                <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs space-y-1.5">
                  <strong className="block text-amber-900 dark:text-amber-200 font-bold">Improvement Suggestions:</strong>
                  <ul className="list-disc pl-4 space-y-1 text-amber-900 dark:text-amber-300">
                    {feedbackResult.improvementSuggestions.map((sug, i) => (
                      <li key={i}>{sug}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Feedback Summaries */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              <strong className="block text-slate-900 dark:text-white font-bold mb-1">Examiner Assessment:</strong>
              {feedbackResult.summaryFeedback}
            </div>
            {feedbackResult.urduSummary && (
              <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-800 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-urdu" dir="rtl">
                <strong className="block text-blue-900 dark:text-blue-200 font-bold mb-1 font-sans not-italic" dir="ltr">
                  Urdu Guidance:
                </strong>
                {feedbackResult.urduSummary}
              </div>
            )}
          </div>

          {/* Mistake Highlighting & Model Comparison */}
          <WritingFeedbackDisplay
            originalText={studentText}
            feedback={feedbackResult}
            benchmarkModelAnswer={activeTask.sampleAnswer}
            taskTitle={taskTitle}
            wordCount={wordCount}
            requiredWordRange={`${targetMinWords}–${targetMaxWords} words`}
          />
        </div>
      )}
    </div>
  );
};
