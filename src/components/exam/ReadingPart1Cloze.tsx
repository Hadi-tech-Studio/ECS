import React from 'react';
import { ReadingSection1 } from '../../types';

export interface ReadingPart1ClozeProps {
  section: ReadingSection1;
  selectedAnswers: Record<string, number>; // gapId -> selectedIndex
  onSelectAnswer: (gapId: string, index: number) => void;
}

export const ReadingPart1Cloze: React.FC<ReadingPart1ClozeProps> = ({
  section,
  selectedAnswers,
  onSelectAnswer
}) => {
  return (
    <div className="max-w-3xl mx-auto py-4 sm:py-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
            Reading &bull; Part 1
          </span>
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
          Sentence Comprehension
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          {section.introduction || 'Read the short email. Choose one word (A, B or C) for each gap.'}
        </p>
      </div>

      {/* Email Card */}
      <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
        {/* Email Top Bar */}
        <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span className="font-semibold text-slate-700 dark:text-slate-200">
            {section.title || 'Email Message'}
          </span>
          <span>5 Gaps</span>
        </div>

        {/* Email Body with Inline Dropdowns */}
        <div className="p-5 sm:p-8 space-y-5 text-base sm:text-lg leading-loose text-slate-800 dark:text-slate-200">
          {section.paragraphs.map((p, idx) => {
            const selectedIdx = selectedAnswers[p.gapId];
            const isSelected = selectedIdx !== undefined && selectedIdx >= 0;

            return (
              <p key={p.gapId} className="leading-relaxed">
                <span>{p.textBefore}</span>
                <span className="inline-flex items-center mx-1.5 align-baseline">
                  <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 mr-1">
                    ({idx + 1})
                  </span>
                  <select
                    value={isSelected ? String(selectedIdx) : ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      onSelectAnswer(p.gapId, val === '' ? -1 : Number(val));
                    }}
                    aria-label={`Gap ${idx + 1}`}
                    className={`px-2.5 py-1 rounded-md border text-sm sm:text-base font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50 text-blue-900 dark:bg-blue-950/60 dark:border-blue-500 dark:text-blue-200 font-semibold'
                        : 'border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <option value="">Choose...</option>
                    {p.options.map((opt, optIdx) => (
                      <option key={optIdx} value={optIdx}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </span>
                {p.textAfter && <span>{p.textAfter}</span>}
              </p>
            );
          })}
        </div>
      </div>
    </div>
  );
};
