import React from 'react';
import { WritingPart2 } from '../../types';
import { countWords, getWordCountStatusClass, RichWritingEditor } from './examUtils';

export interface WritingPart2FormFillProps {
  part: WritingPart2;
  answer: string;
  onUpdateAnswer: (value: string) => void;
}

export const WritingPart2FormFill: React.FC<WritingPart2FormFillProps> = ({
  part,
  answer,
  onUpdateAnswer
}) => {
  const minW = part.minWords || 20;
  const maxW = part.maxWords || 30;
  const wc = countWords(answer);

  return (
    <div className="max-w-3xl mx-auto py-4 sm:py-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            Writing &bull; Part 2
          </span>
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
          {part.formName || 'Short Text Writing (Form Completion)'}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Write in complete sentences. Aim for {minW}–{maxW} words.
        </p>
      </div>

      {/* Form Card */}
      <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-5 sm:p-6">
        <p className="text-base sm:text-lg font-medium text-slate-800 dark:text-slate-100 leading-relaxed mb-5 whitespace-pre-line">
          {part.prompt}
        </p>

        {/* Rich Text Editor with Functional B/I/U/S Toolbar */}
        <RichWritingEditor
          value={answer}
          onChange={onUpdateAnswer}
          placeholder={`Write your response (${minW}–${maxW} words)...`}
          minHeightClass="min-h-[140px]"
        />

        {/* Live Word Counter */}
        <div className="mt-2.5 flex items-center justify-between text-xs sm:text-sm">
          <span className={getWordCountStatusClass(wc, minW, maxW)}>
            Words: {wc} / {minW}–{maxW}
          </span>
          <span className="text-slate-400 dark:text-slate-500 text-xs">
            Recommended: {minW} to {maxW} words
          </span>
        </div>
      </div>
    </div>
  );
};
