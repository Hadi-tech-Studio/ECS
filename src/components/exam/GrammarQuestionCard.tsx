import React from 'react';

export interface GrammarQuestionCardProps {
  questionNumber: number;
  prompt: string;
  options: string[];
  selectedIndex: number | null;
  onSelectOption: (index: number) => void;
}

export const GrammarQuestionCard: React.FC<GrammarQuestionCardProps> = ({
  questionNumber,
  prompt,
  options,
  selectedIndex,
  onSelectOption
}) => {
  return (
    <div className="max-w-3xl mx-auto py-4 sm:py-8">
      {/* Question Number Tag */}
      <div className="mb-3 flex items-center gap-2">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
          Question {questionNumber}
        </span>
      </div>

      {/* Question Prompt */}
      <div className="mb-8">
        <p className="text-lg sm:text-xl font-medium leading-relaxed whitespace-pre-line text-slate-800 dark:text-slate-100">
          {prompt}
        </p>
      </div>

      {/* 3-Option Stacked Cards */}
      <div className="space-y-3">
        {options.map((optionText, optIdx) => {
          const letter = String.fromCharCode(65 + optIdx); // A, B, C
          const isSelected = selectedIndex === optIdx;

          return (
            <button
              key={optIdx}
              type="button"
              onClick={() => onSelectOption(optIdx)}
              className={`w-full text-left rounded-lg border transition-all flex items-stretch overflow-hidden group ${
                isSelected
                  ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 dark:border-blue-500 shadow-sm'
                  : 'border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-400 dark:hover:border-slate-700'
              }`}
            >
              {/* Left Badge: A, B, C */}
              <div
                className={`w-14 sm:w-16 flex items-center justify-center font-bold text-base border-r transition-colors ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 group-hover:bg-slate-100 dark:group-hover:bg-slate-800'
                }`}
              >
                {letter}
              </div>

              {/* Option Text */}
              <div className="p-4 sm:p-5 flex-1 flex items-center justify-between">
                <span
                  className={`text-sm sm:text-base font-medium ${
                    isSelected
                      ? 'text-blue-900 dark:text-blue-200 font-semibold'
                      : 'text-slate-800 dark:text-slate-200'
                  }`}
                >
                  {optionText}
                </span>

                {/* Radio indicator circle */}
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ml-3 ${
                    isSelected
                      ? 'border-blue-600 bg-blue-600 dark:border-blue-400 dark:bg-blue-400'
                      : 'border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
