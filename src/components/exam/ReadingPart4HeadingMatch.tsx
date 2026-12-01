import React from 'react';
import { ReadingSection4 } from '../../types';

export interface ReadingPart4HeadingMatchProps {
  section: ReadingSection4;
  selectedAnswers: Record<string, number>; // paragraphId -> headingIndex
  onSelectAnswer: (paragraphId: string, headingIndex: number) => void;
}

export const ReadingPart4HeadingMatch: React.FC<ReadingPart4HeadingMatchProps> = ({
  section,
  selectedAnswers,
  onSelectAnswer
}) => {
  return (
    <div className="max-w-2xl mx-auto py-4 sm:py-6">
      {/* Instruction (matches PDF Pages 5-8) */}
      <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-relaxed mb-6">
        {section.introduction ||
          `Read the passage quickly. Choose a heading for each numbered paragraph (1–${section.paragraphs.length}) from the drop-down box. There is one more heading than you need.`}
      </p>

      {/* Passage Title */}
      {section.title && (
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-6">
          {section.title}
        </h2>
      )}

      {/* Numbered Paragraphs with Dropdown Above Each Paragraph */}
      <div className="space-y-8">
        {section.paragraphs.map((p) => {
          const selectedIdx = selectedAnswers[p.id];
          const isSelected = selectedIdx !== undefined && selectedIdx >= 0;

          return (
            <div key={p.id} className="space-y-3">
              <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {p.paragraphNumber}.
              </div>

              <select
                value={isSelected ? String(selectedIdx) : ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onSelectAnswer(p.id, val === '' ? -1 : Number(val));
                }}
                aria-label={`Select heading for paragraph ${p.paragraphNumber}`}
                className={`w-full sm:max-w-md px-3 py-2 rounded border text-sm sm:text-base font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/50 text-slate-900 dark:text-slate-100'
                    : 'border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200'
                }`}
              >
                <option value=""></option>
                {section.headings.map((heading, hIdx) => (
                  <option key={hIdx} value={hIdx}>
                    {heading}
                  </option>
                ))}
              </select>

              <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                <span className="font-bold">{p.paragraphNumber}.</span> {p.text}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
