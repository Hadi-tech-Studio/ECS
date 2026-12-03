import React, { useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Lightbulb,
  Sparkles,
  Target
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
  const [copiedImproved, setCopiedImproved] = useState<boolean>(false);
  const [copiedModel, setCopiedModel] = useState<boolean>(false);
  const [showBenchmark, setShowBenchmark] = useState<boolean>(false);

  const effectiveWordCount = wordCount ?? feedback.wordCount ?? (originalText.trim() ? originalText.trim().split(/\s+/).length : 0);
  const effectiveRange = requiredWordRange || feedback.requiredWordLimitLabel || 'As per task instructions';
  const cefrGrade = feedback.cefrGrade || scoreToCefrGrade(feedback.score);
  const effectiveBenchmark = benchmarkModelAnswer || feedback.benchmarkModelAnswer;

  const cardBg = isDark
    ? 'bg-slate-900/90 border-slate-800 text-slate-100'
    : 'bg-white border-slate-200 text-slate-900';
  const subBg = isDark
    ? 'bg-slate-950/60 border-slate-800 text-slate-200'
    : 'bg-slate-50 border-slate-200 text-slate-800';
  const mutedText = isDark ? 'text-slate-400' : 'text-slate-500';

  const handleCopyImproved = () => {
    if (feedback.improvedFullAnswer && navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(feedback.improvedFullAnswer).then(() => {
        setCopiedImproved(true);
        setTimeout(() => setCopiedImproved(false), 2000);
      }).catch(() => {});
    }
  };

  const handleCopyModel = () => {
    if (effectiveBenchmark && navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(effectiveBenchmark).then(() => {
        setCopiedModel(true);
        setTimeout(() => setCopiedModel(false), 2000);
      }).catch(() => {});
    }
  };

  const gradeBadgeClass =
    cefrGrade === 'C1' || cefrGrade === 'B2'
      ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
      : cefrGrade === 'B1'
      ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
      : 'bg-red-500/15 text-red-400 border-red-500/30';

  const weaknesses =
    feedback.weaknessAreas && feedback.weaknessAreas.length > 0
      ? feedback.weaknessAreas
      : feedback.validationIssues && feedback.validationIssues.length > 0
      ? feedback.validationIssues
      : ['No major structural weaknesses detected. Continue refining vocabulary precision.'];

  const suggestions =
    feedback.improvementSuggestions && feedback.improvementSuggestions.length > 0
      ? feedback.improvementSuggestions
      : ['Review prompt requirements carefully and maintain appropriate register and word limits.'];

  return (
    <div className="space-y-5">
      {/* 1. EXAMINER ASSESSMENT OVERVIEW & 6. FINAL RESULT */}
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${cardBg}`}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-700/30">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-500 mb-1">
              <Award className="w-4 h-4" />
              <span>EXAMINER ASSESSMENT OVERVIEW</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold">
              {taskTitle || 'ICAP ECS Writing Assessment Report'}
            </h3>
          </div>

          {/* Final Result Prominent Grade & Marks */}
          <div className="flex items-center gap-3 shrink-0">
            <div className={`px-4 py-2 rounded-xl border text-center ${subBg}`}>
              <div className={`text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>Final Score</div>
              <div className="text-xl font-extrabold">{feedback.score}/100</div>
            </div>
            <div className={`px-4 py-2 rounded-xl border text-center ${gradeBadgeClass}`}>
              <div className="text-[10px] font-bold uppercase tracking-wider">CEFR Grade</div>
              <div className="text-xl font-extrabold">{cefrGrade}</div>
            </div>
          </div>
        </div>

        {/* Word Count & Required Limit */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className={`rounded-xl border p-3.5 ${subBg}`}>
            <div className={`text-xs font-semibold ${mutedText}`}>Word Count</div>
            <div className="text-base font-bold mt-0.5">{effectiveWordCount} words</div>
          </div>
          <div className={`rounded-xl border p-3.5 ${subBg}`}>
            <div className={`text-xs font-semibold ${mutedText}`}>Required Word Limit</div>
            <div className="text-base font-bold mt-0.5">{effectiveRange}</div>
          </div>
          <div className={`rounded-xl border p-3.5 ${subBg}`}>
            <div className={`text-xs font-semibold ${mutedText}`}>Register / Band</div>
            <div className="text-base font-bold mt-0.5">{feedback.toneRegister} • {feedback.bandRating}</div>
          </div>
        </div>

        {/* Brief Overall Assessment */}
        <div className={`rounded-xl border p-4 text-sm leading-relaxed ${subBg}`}>
          <div className="font-bold text-xs uppercase tracking-wider text-blue-400 mb-1">
            Overall Assessment
          </div>
          <p>{feedback.summaryFeedback}</p>
        </div>
      </div>

      {/* 2. GRAMMAR, SYNTAX & ORTHOGRAPHY REVIEW + 3. TOPIC RELEVANCE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className={`rounded-2xl border p-5 space-y-2.5 ${cardBg}`}>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400">
            <FileText className="w-4 h-4" />
            <span>GRAMMAR, SYNTAX &amp; ORTHOGRAPHY REVIEW</span>
          </div>
          <p className="text-sm leading-relaxed">
            {feedback.grammarSyntaxReview ||
              `Grammar (${feedback.grammarScore}/100), Vocabulary (${feedback.vocabularyScore}/100), and Cohesion (${feedback.cohesionScore}/100) assessed according to ICAP ECS criteria.`}
          </p>
        </div>

        <div className={`rounded-2xl border p-5 space-y-2.5 ${cardBg}`}>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <Target className="w-4 h-4" />
            <span>TOPIC RELEVANCE &amp; TASK FULFILMENT</span>
          </div>
          <p className="text-sm leading-relaxed">
            {feedback.topicRelevanceReview ||
              feedback.benchmarkComparisonNotes ||
              'Evaluated against the prompt purpose, required information points, and target register.'}
          </p>
        </div>
      </div>

      {/* 4. WEAKNESS AREAS DETECTED + 5. SUGGESTIONS FOR IMPROVEMENT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className={`rounded-2xl border p-5 space-y-3 ${cardBg}`}>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
            <AlertTriangle className="w-4 h-4" />
            <span>WEAKNESS AREAS DETECTED</span>
          </div>
          <ul className="space-y-2 text-sm">
            {weaknesses.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={`rounded-2xl border p-5 space-y-3 ${cardBg}`}>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-400">
            <Lightbulb className="w-4 h-4" />
            <span>SUGGESTIONS FOR IMPROVEMENT</span>
          </div>
          <ul className="space-y-2 text-sm">
            {suggestions.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 7. CORRECTED & IMPROVED MODEL ANSWER (Original vs Corrected & Improved Version) */}
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <Sparkles className="w-4 h-4" />
            <span>CORRECTED &amp; IMPROVED VERSION</span>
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
              onClick={handleCopyImproved}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
            >
              {copiedImproved ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedImproved ? 'Copied' : 'Copy Improved'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className={`rounded-xl border p-4 space-y-2 ${subBg}`}>
            <div className={`text-xs font-bold uppercase tracking-wider ${mutedText}`}>
              Your Original Response ({effectiveWordCount} words)
            </div>
            <p className="text-sm whitespace-pre-line leading-relaxed">
              {originalText.trim() || '(No response entered)'}
            </p>
          </div>

          <div className={`rounded-xl border border-emerald-500/30 p-4 space-y-2 ${
            isDark ? 'bg-emerald-950/20' : 'bg-emerald-50/70'
          }`}>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-500">
              Corrected &amp; Improved Version
            </div>
            <p className="text-sm whitespace-pre-line leading-relaxed">
              {feedback.improvedFullAnswer || 'No improved version available.'}
            </p>
          </div>
        </div>

        {showBenchmark && effectiveBenchmark && (
          <div className={`rounded-xl border p-4 space-y-2 ${subBg}`}>
            <div className="flex items-center justify-between">
              <span className={`text-xs font-bold uppercase tracking-wider ${mutedText}`}>
                Suggested Model Answer (Reference)
              </span>
              <button
                type="button"
                onClick={handleCopyModel}
                className="text-xs font-semibold text-blue-400 hover:underline cursor-pointer"
              >
                {copiedModel ? 'Copied' : 'Copy'}
              </button>
            </div>
            <p className="text-sm whitespace-pre-line leading-relaxed">{effectiveBenchmark}</p>
          </div>
        )}
      </div>
    </div>
  );
};
