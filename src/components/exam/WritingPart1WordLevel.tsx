import React from 'react';
import { WritingPart1 } from '../../types';
import { countWords } from './examUtils';

export interface WritingPart1WordLevelProps {
  part: WritingPart1;
  answers: Record<string, string>; // questionId -> typed answer
  onUpdateAnswer: (questionId: string, value: string) => void;
}

export const WritingPart1WordLevel: React.FC<WritingPart1WordLevelProps> = ({
  part,
  answers,
  onUpdateAnswer
}) => {
  return (
    <div className="max-w-3xl mx-auto py-4 sm:py-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            Writing &bull; Part 1
          </span>
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
          Word-Level Writing
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Answer each question with 1–5 words. You do not need to write full sentences.
        </p>
      </div>

      {/* Context Banner */}
      {part.context && (
        <div className="mb-6 p-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
          {part.context}
        </div>
      )}

      {/* 5 Questions */}
      <div className="space-y-4">
        {part.questions.map((q, idx) => {
          const val = answers[q.id] || '';
          const wc = countWords(val);
          const maxW = q.maxWords || 5;
          const isOver = wc > maxW;

          return (
            <div
              key={q.id}
              className="p-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm"
            >
              <label
                htmlFor={`writing-p1-${q.id}`}
                className="flex items-start gap-3 mb-2.5 cursor-pointer"
              >
                <span className="w-6 h-6 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-100">
                  {q.prompt}
                </span>
              </label>

              <div className="pl-9">
                <input
                  id={`writing-p1-${q.id}`}
                  type="text"
                  value={val}
                  onChange={(e) => onUpdateAnswer(q.id, e.target.value)}
                  placeholder={`Type 1–${maxW} words...`}
                  className={`w-full px-3.5 py-2 rounded-lg border text-sm sm:text-base transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isOver
                      ? 'border-red-500 bg-red-50/30 dark:bg-red-950/20 text-slate-900 dark:text-white'
                      : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white'
                  }`}
                />
                <div className="mt-1.5 flex items-center justify-between text-xs">
                  <span
                    className={
                      isOver
                        ? 'text-red-600 dark:text-red-400 font-semibold'
                        : wc > 0
                        ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                        : 'text-slate-400 dark:text-slate-500'
                    }
                  >
                    Words: {wc} / {maxW}
                    {isOver && ' (Exceeded limit)'}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
