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
  const usedHeadingIndices = new Set<number>(
    Object.values(selectedAnswers).filter((v) => typeof v === 'number' && v >= 0)
  );

  return (
    <div className="max-w-5xl mx-auto py-4 sm:py-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
            Reading &bull; Part 4
          </span>
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
          {section.topic || section.title || 'Long Text Comprehension'}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          {section.introduction || 'Read the passage carefully. Choose the most suitable heading for each paragraph from the list below. There is one extra heading you do not need to use.'}
        </p>
      </div>

      {/* Headings Reference Panel */}
      <div className="mb-8 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 p-4 sm:p-5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
          Available Headings ({section.headings.length})
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {section.headings.map((heading, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const isUsed = usedHeadingIndices.has(idx);
            return (
              <div
                key={idx}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border text-sm transition-colors ${
                  isUsed
                    ? 'border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-800/40 text-slate-400 dark:text-slate-500 line-through'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200'
                }`}
              >
                <span className="font-bold text-xs px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 no-underline">
                  {letter}
                </span>
                <span className="font-medium">{heading}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Paragraphs with Heading Selectors */}
      <div className="space-y-5">
        {section.paragraphs.map((p) => {
          const selectedIdx = selectedAnswers[p.id];
          const isSelected = selectedIdx !== undefined && selectedIdx >= 0;

          return (
            <div
              key={p.id}
              className={`rounded-xl border transition-colors overflow-hidden ${
                isSelected
                  ? 'border-blue-500/80 bg-white dark:bg-slate-900 shadow-sm'
                  : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900'
              }`}
            >
              {/* Paragraph Header + Heading Dropdown */}
              <div className="px-4 sm:px-5 py-3 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold ${
                      isSelected
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {p.paragraphNumber}
                  </span>
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
                    Paragraph {p.paragraphNumber}
                  </span>
                </div>

                <div className="sm:w-80">
                  <select
                    value={isSelected ? String(selectedIdx) : ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      onSelectAnswer(p.id, val === '' ? -1 : Number(val));
                    }}
                    aria-label={`Select heading for paragraph ${p.paragraphNumber}`}
                    className={`w-full px-3 py-1.5 rounded-lg border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-200 font-semibold'
                        : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <option value="">Select a heading...</option>
                    {section.headings.map((heading, hIdx) => {
                      const letter = String.fromCharCode(65 + hIdx);
                      return (
                        <option key={hIdx} value={hIdx}>
                          {letter}. {heading}
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>

              {/* Paragraph Text */}
              <div className="p-4 sm:p-5">
                <p className="text-sm sm:text-base leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-line">
                  {p.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
