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
    <div className="max-w-2xl mx-auto py-4 sm:py-6">
      {/* Instruction (matches PDF Page 1) */}
      <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-relaxed mb-6">
        {section.introduction || 'Read the short email. Choose one word from the list for each gap.'}
      </p>

      {/* Email Body with Inline Dropdowns */}
      <div className="space-y-5 text-sm sm:text-base leading-loose text-slate-800 dark:text-slate-200">
        {section.paragraphs.map((p, idx) => {
          const selectedIdx = selectedAnswers[p.gapId];
          const isSelected = selectedIdx !== undefined && selectedIdx >= 0;

          return (
            <p key={p.gapId} className="leading-relaxed">
              <span>{p.textBefore}</span>
              <span className="inline-flex items-center mx-1.5 align-baseline">
                <select
                  value={isSelected ? String(selectedIdx) : ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    onSelectAnswer(p.gapId, val === '' ? -1 : Number(val));
                  }}
                  aria-label={`Gap ${idx + 1}`}
                  className={`min-w-[115px] px-2.5 py-1 rounded border text-sm sm:text-base font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50/70 text-slate-900 dark:bg-blue-950/50 dark:border-blue-500 dark:text-slate-100'
                      : 'border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <option value=""></option>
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
  );
};
