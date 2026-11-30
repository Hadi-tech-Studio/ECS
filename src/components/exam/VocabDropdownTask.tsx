import React from 'react';
import { VocabTaskType } from '../../data/vocabularyQuestionBank';

export interface VocabQuestion {
  id: string;
  prompt: string;
  rawSentence?: string;
  options: string[];
  correctAnswer: string;
}

export interface VocabDropdownTaskProps {
  screenNumber: number; // e.g., 26..30 in Core
  taskNumber: number; // 1..5
  taskType: VocabTaskType;
  questions: VocabQuestion[];
  selectedAnswers: Record<string, string>;
  onSelectAnswer: (questionId: string, answer: string) => void;
}

const TASK_INSTRUCTIONS: Record<VocabTaskType, { title: string; instruction: string; examplePrompt: string; exampleAnswer: string }> = {
  'synonym-matching': {
    title: 'Task 1 — Synonym Matching',
    instruction: 'Select a word from the list (A–J) that has the most similar meaning to the word on the left.',
    examplePrompt: 'big',
    exampleAnswer: 'large'
  },
  'definition-matching': {
    title: 'Task 2 — Definition Matching',
    instruction: 'Complete each definition using a word from the drop-down list.',
    examplePrompt: 'To go away from a place =',
    exampleAnswer: 'leave'
  },
  'meaning-in-context': {
    title: 'Task 3 — Meaning in Context',
    instruction: 'Complete each sentence using a word from the drop-down list.',
    examplePrompt: 'Please ____ your name at the top of the page.',
    exampleAnswer: 'write'
  },
  'collocation-matching': {
    title: 'Task 4 — Collocation Matching',
    instruction: 'Select a word from the list that is most commonly used together with the word on the left.',
    examplePrompt: 'heavy',
    exampleAnswer: 'rain'
  },
  'sentence-completion': {
    title: 'Task 5 — Sentence Completion',
    instruction: 'Complete each sentence using the most suitable word from the drop-down list.',
    examplePrompt: 'She was ____ by the quality of the report.',
    exampleAnswer: 'impressed'
  }
};

export const VocabDropdownTask: React.FC<VocabDropdownTaskProps> = ({
  screenNumber,
  taskNumber,
  taskType,
  questions,
  selectedAnswers,
  onSelectAnswer
}) => {
  const meta = TASK_INSTRUCTIONS[taskType] || TASK_INSTRUCTIONS['synonym-matching'];
  const isSentenceTask = taskType === 'meaning-in-context' || taskType === 'sentence-completion';

  return (
    <div className="max-w-4xl mx-auto py-4 sm:py-6">
      {/* Header */}
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
            Question {screenNumber} &bull; Task {taskNumber} of 5
          </span>
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
          {meta.title}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          {meta.instruction}
        </p>
      </div>

      {/* Example Box */}
      <div className="mb-6 p-3.5 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          <span className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-semibold text-slate-700 dark:text-slate-200 uppercase text-[11px]">
            Example
          </span>
          <span className="font-medium">{meta.examplePrompt}</span>
        </div>
        <div className="px-3 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
          {meta.exampleAnswer}
        </div>
      </div>

      {/* 5 Question Rows */}
      <div className="space-y-3">
        {questions.map((q, idx) => {
          const currentVal = selectedAnswers[q.id] || '';
          const isAnswered = currentVal.length > 0;

          return (
            <div
              key={q.id}
              className={`p-4 rounded-lg border transition-colors ${
                isAnswered
                  ? 'border-blue-500/70 bg-blue-50/40 dark:bg-blue-950/20 dark:border-blue-600/70'
                  : 'border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900'
              } ${
                isSentenceTask
                  ? 'flex flex-col gap-3'
                  : 'flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'
              }`}
            >
              <div className="flex items-start gap-3 flex-1">
                <span
                  className={`w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                    isAnswered
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {idx + 1}
                </span>
                <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                  {q.prompt}
                </p>
              </div>

              {/* 8-10 Option Dropdown */}
              <div className={isSentenceTask ? 'pl-10 sm:w-72' : 'sm:w-60 shrink-0'}>
                <select
                  value={currentVal}
                  onChange={(e) => onSelectAnswer(q.id, e.target.value)}
                  aria-label={`Select answer for item ${idx + 1}`}
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isAnswered
                      ? 'border-blue-500 bg-white dark:bg-slate-900 text-blue-900 dark:text-blue-200'
                      : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <option value="">Choose...</option>
                  {q.options.map((opt, optIdx) => (
                    <option key={`${q.id}-${optIdx}`} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
