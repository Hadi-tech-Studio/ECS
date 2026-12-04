import React, { useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Layers,
  Lightbulb,
  Sparkles,
  SpellCheck,
  Target,
  ThumbsUp
} from 'lucide-react';
import { WritingFeedbackResult, scoreToCefrGrade } from '../lib/writingFeedback';

interface WritingFeedbackDisplayProps {
  originalText: string;
  feedback: WritingFeedbackResult;
  benchmarkModelAnswer?: string;
  taskTitle?: string;
  wordCount?: number;
  requiredWordRange?: string;
  isDark?: boolean;
}

export const WritingFeedbackDisplay: React.FC<WritingFeedbackDisplayProps> = ({
  originalText,
  feedback,
  benchmarkModelAnswer,
  taskTitle,
  wordCount,
  requiredWordRange,
  isDark = true
}) => {
  const [copiedCorrected, setCopiedCorrected] = useState<boolean>(false);
  const [copiedImproved, setCopiedImproved] = useState<boolean>(false);
  const [copiedModel, setCopiedModel] = useState<boolean>(false);
  const [showBenchmark, setShowBenchmark] = useState<boolean>(false);

  const effectiveWordCount =
    wordCount ?? feedback.wordCount ?? (originalText.trim() ? originalText.trim().split(/\s+/).length : 0);
  const effectiveRange = requiredWordRange || feedback.requiredWordLimitLabel || 'As per task instructions';
  const cefrGrade = feedback.cefrGrade || scoreToCefrGrade(feedback.score);
  const effectiveBenchmark = benchmarkModelAnswer || feedback.benchmarkModelAnswer;
  const correctedVersionText = feedback.correctedVersion || feedback.improvedFullAnswer;

  const cardBg = isDark
    ? 'bg-slate-900/90 border-slate-800 text-slate-100'
    : 'bg-white border-slate-200 text-slate-900';
  const subBg = isDark
    ? 'bg-slate-950/60 border-slate-800 text-slate-200'
    : 'bg-slate-50 border-slate-200 text-slate-800';
  const mutedText = isDark ? 'text-slate-400' : 'text-slate-500';

  const copyText = (text: string, onDone: (v: boolean) => void) => {
    if (text && navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          onDone(true);
          setTimeout(() => onDone(false), 2000);
        })
        .catch(() => {});
    }
  };

  const gradeBadgeClass =
    cefrGrade === 'C1' || cefrGrade === 'B2'
      ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
      : cefrGrade === 'B1'
      ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
      : 'bg-red-500/15 text-red-400 border-red-500/30';

  const strengths =
    feedback.strengths && feedback.strengths.length > 0
      ? feedback.strengths
      : feedback.score >= 70
      ? ['Addresses the main task prompt clearly with generally accurate sentence control.']
      : ['Attempted to communicate a response to the prompt.'];

  const weaknesses =
    feedback.weaknessAreas && feedback.weaknessAreas.length > 0
      ? feedback.weaknessAreas
      : feedback.validationIssues && feedback.validationIssues.length > 0
      ? feedback.validationIssues
      : ['No major recurring weaknesses detected.'];

  const suggestions =
    feedback.improvementSuggestions && feedback.improvementSuggestions.length > 0
      ? feedback.improvementSuggestions
      : ['Maintain clear task coverage, grammatical precision, and appropriate register within the word limit.'];

  const rubricItems = [
    { label: 'Task Achievement', value: feedback.taskAchievementScore ?? feedback.score },
    { label: 'Grammar & Syntax', value: feedback.grammarScore },
    { label: 'Vocabulary Range', value: feedback.vocabularyScore },
    { label: 'Coherence & Flow', value: feedback.cohesionScore },
    { label: 'Spelling & Mechanics', value: feedback.mechanicsScore ?? feedback.grammarScore },
    { label: 'Tone & Format', value: feedback.toneFormatScore ?? feedback.score }
  ];

  return (
    <div className="space-y-5">
      {/* 1. CORRECTED VERSION (Error-free answer preserving student meaning) */}
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>1. CORRECTED VERSION</span>
            </div>
            <p className={`text-xs mt-0.5 ${mutedText}`}>
              Fully corrected, error-free version preserving your original meaning and structure.
            </p>
          </div>
          <button
            type="button"
            onClick={() => copyText(correctedVersionText, setCopiedCorrected)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
          >
            {copiedCorrected ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedCorrected ? 'Copied' : 'Copy Corrected'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className={`rounded-xl border p-4 space-y-2 ${subBg}`}>
            <div className={`text-xs font-bold uppercase tracking-wider ${mutedText}`}>
              Your Original Response ({effectiveWordCount} words • Target: {effectiveRange})
            </div>
            <p className="text-sm whitespace-pre-line leading-relaxed">
              {originalText.trim() || '(No response entered)'}
            </p>
          </div>

          <div className={`rounded-xl border border-blue-500/30 p-4 space-y-2 ${
            isDark ? 'bg-blue-950/20' : 'bg-blue-50/70'
          }`}>
            <div className="text-xs font-bold uppercase tracking-wider text-blue-400">
              Corrected Version
            </div>
            <p className="text-sm whitespace-pre-line leading-relaxed">
              {correctedVersionText || 'No corrected version available.'}
            </p>
          </div>
        </div>
      </div>

      {/* 2. MISTAKES & CORRECTIONS */}
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
            <SpellCheck className="w-4 h-4" />
            <span>2. MISTAKES &amp; CORRECTIONS ({feedback.mistakes.length})</span>
          </div>
          {feedback.mistakes.length === 0 && (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              Error-Free
            </span>
          )}
        </div>
        {feedback.mistakes.length > 0 ? (
          <div className="space-y-2.5">
            {feedback.mistakes.map((m) => (
              <div key={m.id} className={`rounded-xl border p-3.5 text-sm space-y-1.5 ${subBg}`}>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold uppercase bg-rose-500/15 text-rose-400 border border-rose-500/30">
                    {m.categoryLabel || m.type.replace(/_/g, ' ')}
                  </span>
                  <span className="line-through text-rose-400 font-medium">{m.original}</span>
                  <span className="text-slate-400">→</span>
                  <span className="text-emerald-400 font-semibold">{m.replacement}</span>
                </div>
                <p className={`text-xs leading-relaxed ${mutedText}`}>{m.explanation}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className={`text-sm font-medium ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>
            No significant grammatical or spelling mistakes were identified.
          </p>
        )}
      </div>

      {/* 3. IMPROVED VERSION */}
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <Sparkles className="w-4 h-4" />
              <span>3. IMPROVED VERSION</span>
            </div>
            <p className={`text-xs mt-0.5 ${mutedText}`}>
              More natural and fluent rewrite following the exact task instructions, tone, and word limit.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {effectiveBenchmark && (
              <button
                type="button"
                onClick={() => setShowBenchmark((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${subBg}`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{showBenchmark ? 'Hide Benchmark Sample' : 'View Benchmark Sample'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => copyText(feedback.improvedFullAnswer, setCopiedImproved)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
            >
              {copiedImproved ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedImproved ? 'Copied' : 'Copy Improved'}</span>
            </button>
          </div>
        </div>

        <div className={`rounded-xl border border-emerald-500/30 p-4 ${
          isDark ? 'bg-emerald-950/20' : 'bg-emerald-50/70'
        }`}>
          <p className="text-sm whitespace-pre-line leading-relaxed">
            {feedback.improvedFullAnswer || 'No improved version available.'}
          </p>
        </div>

        {showBenchmark && effectiveBenchmark && (
          <div className={`rounded-xl border p-4 space-y-2 ${subBg}`}>
            <div className="flex items-center justify-between">
              <span className={`text-xs font-bold uppercase tracking-wider ${mutedText}`}>
                Suggested Model Answer (Reference)
              </span>
              <button
                type="button"
                onClick={() => copyText(effectiveBenchmark, setCopiedModel)}
                className="text-xs font-semibold text-blue-400 hover:underline cursor-pointer"
              >
                {copiedModel ? 'Copied' : 'Copy'}
              </button>
            </div>
            <p className="text-sm whitespace-pre-line leading-relaxed">{effectiveBenchmark}</p>
          </div>
        )}
      </div>

      {/* 4. WRITING STRENGTHS & 5. AREAS FOR IMPROVEMENT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className={`rounded-2xl border p-5 space-y-3 ${cardBg}`}>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <ThumbsUp className="w-4 h-4" />
            <span>4. WRITING STRENGTHS</span>
          </div>
          <ul className="space-y-2 text-sm">
            {strengths.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={`rounded-2xl border p-5 space-y-3 ${cardBg}`}>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
            <AlertTriangle className="w-4 h-4" />
            <span>5. AREAS FOR IMPROVEMENT</span>
          </div>
          <ul className="space-y-2 text-sm">
            {weaknesses.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="pt-2 border-t border-slate-700/30 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-400">
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Recommendations</span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              {suggestions.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-purple-400 font-bold">→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 6. EVALUATION & MARKS */}
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${cardBg}`}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-700/30">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-500 mb-1">
              <Award className="w-4 h-4" />
              <span>6. EVALUATION &amp; MARKS</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold">
              {taskTitle || 'ICAP ECS Writing Assessment Report'}
            </h3>
            <p className={`text-xs mt-1 ${mutedText}`}>
              Estimated practice assessment based on CEFR descriptors — not an official ICAP result.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {typeof feedback.taskMarksAwarded === 'number' && typeof feedback.taskMaxMarks === 'number' && (
              <div className={`px-4 py-2 rounded-xl border text-center ${subBg}`}>
                <div className={`text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>Task Marks</div>
                <div className="text-xl font-extrabold">{feedback.taskMarksAwarded}/{feedback.taskMaxMarks}</div>
              </div>
            )}
            <div className={`px-4 py-2 rounded-xl border text-center ${subBg}`}>
              <div className={`text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>Final Score</div>
              <div className="text-xl font-extrabold">{feedback.score}/100</div>
            </div>
            <div className={`px-4 py-2 rounded-xl border text-center ${gradeBadgeClass}`}>
              <div className="text-[10px] font-bold uppercase tracking-wider">Est. CEFR</div>
              <div className="text-xl font-extrabold">{cefrGrade}</div>
            </div>
          </div>
        </div>

        {/* Criterion-Based Rubric Breakdown */}
        {feedback.criterionBreakdown && feedback.criterionBreakdown.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {feedback.criterionBreakdown.map((item) => (
              <div key={item.key} className={`rounded-xl border p-3.5 space-y-1 ${subBg}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs font-bold ${mutedText}`}>{item.label}</span>
                  <span className="text-sm font-extrabold">
                    {item.awardedMarks}/{item.maxMarks}
                  </span>
                </div>
                <p className={`text-xs leading-relaxed ${mutedText}`}>{item.reason}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {rubricItems.map((item) => (
              <div key={item.label} className={`rounded-xl border p-3 ${subBg}`}>
                <div className={`text-[11px] font-semibold leading-tight ${mutedText}`}>{item.label}</div>
                <div className="text-base font-extrabold mt-1">{item.value}/100</div>
              </div>
            ))}
          </div>
        )}

        {/* Overall Summary + Detailed Criterion Reviews */}
        <div className={`rounded-xl border p-4 text-sm leading-relaxed ${subBg}`}>
          <div className="font-bold text-xs uppercase tracking-wider text-blue-400 mb-1">
            Overall Performance ({feedback.toneRegister} • {feedback.bandRating})
          </div>
          <p>{feedback.summaryFeedback}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={`rounded-xl border p-4 space-y-1.5 ${subBg}`}>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400">
              <FileText className="w-4 h-4" />
              <span>Grammar &amp; Syntax</span>
            </div>
            <p className="text-sm leading-relaxed">
              {feedback.grammarSyntaxReview || `Grammar & Syntax rated ${feedback.grammarScore}/100.`}
            </p>
          </div>
          <div className={`rounded-xl border p-4 space-y-1.5 ${subBg}`}>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-400">
              <BookOpen className="w-4 h-4" />
              <span>Vocabulary</span>
            </div>
            <p className="text-sm leading-relaxed">
              {feedback.vocabularyReview || `Vocabulary rated ${feedback.vocabularyScore}/100.`}
            </p>
          </div>
          <div className={`rounded-xl border p-4 space-y-1.5 ${subBg}`}>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400">
              <SpellCheck className="w-4 h-4" />
              <span>Spelling &amp; Punctuation</span>
            </div>
            <p className="text-sm leading-relaxed">
              {feedback.spellingPunctuationReview ||
                `Mechanics rated ${feedback.mechanicsScore ?? feedback.grammarScore}/100.`}
            </p>
          </div>
          <div className={`rounded-xl border p-4 space-y-1.5 ${subBg}`}>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <Target className="w-4 h-4" />
              <span>Task Achievement &amp; Relevance</span>
            </div>
            <p className="text-sm leading-relaxed">
              {feedback.topicRelevanceReview || 'Evaluated against prompt requirements and target register.'}
            </p>
          </div>
          <div className={`rounded-xl border p-4 space-y-1.5 md:col-span-2 ${subBg}`}>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-400">
              <Layers className="w-4 h-4" />
              <span>Coherence &amp; Organization</span>
            </div>
            <p className="text-sm leading-relaxed">
              {feedback.cohesionOrganizationReview || `Coherence rated ${feedback.cohesionScore}/100.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
