import React from 'react';
import { WritingPart4 } from '../../types';
import { countWords, getWordCountStatusClass, RichWritingEditor } from './examUtils';

export interface WritingPart4EmailsProps {
  part: WritingPart4;
  taskAAnswer: string;
  taskBAnswer: string;
  onUpdateTaskA: (value: string) => void;
  onUpdateTaskB: (value: string) => void;
}

export const WritingPart4Emails: React.FC<WritingPart4EmailsProps> = ({
  part,
  taskAAnswer,
  taskBAnswer,
  onUpdateTaskA,
  onUpdateTaskB
}) => {
  const minA = part.taskA.minWords || 40;
  const maxA = part.taskA.maxWords || 60;
  const wcA = countWords(taskAAnswer);

  const minB = part.taskB.minWords || 120;
  const maxB = part.taskB.maxWords || 150;
  const wcB = countWords(taskBAnswer);

  return (
    <div className="max-w-4xl mx-auto py-4 sm:py-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            Writing &bull; Part 4
          </span>
          {part.clubName && (
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {part.clubName}
            </span>
          )}
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
          Formal &amp; Informal Email Writing
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Read the notice below, then complete both Task A (informal email) and Task B (formal email).
        </p>
      </div>

      {/* Notice Container */}
      <div className="mb-8 rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-amber-50/50 dark:bg-slate-900/90 p-5 sm:p-6 shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b border-amber-200/80 dark:border-slate-700">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400">
            Official Club Notice
          </span>
          {part.scenarioTopic && (
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {part.scenarioTopic}
            </span>
          )}
        </div>
        <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
          {part.contextNotice}
        </p>
      </div>

      {/* Task A: Informal Email */}
      <div className="mb-8 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-5 sm:p-6">
        <div className="mb-3">
          <span className="inline-block px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 text-xs font-bold mb-1.5">
            Task A &bull; Informal Email {part.friendName ? `to ${part.friendName}` : 'to a Friend'}
          </span>
          <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
            {part.taskA.prompt}
          </p>
        </div>

        <RichWritingEditor
          value={taskAAnswer}
          onChange={onUpdateTaskA}
          placeholder={`Write an informal email (${minA}–${maxA} words)...`}
          minHeightClass="min-h-[140px]"
        />
        <div className="mt-2 flex items-center justify-between text-xs sm:text-sm">
          <span className={getWordCountStatusClass(wcA, minA, maxA)}>
            Words: {wcA} / {minA}–{maxA}
          </span>
        </div>
      </div>

      {/* Task B: Formal Email */}
      <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-5 sm:p-6">
        <div className="mb-3">
          <span className="inline-block px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300 text-xs font-bold mb-1.5">
            Task B &bull; Formal Email{' '}
            {part.recipientTitle || part.recipientName
              ? `to ${part.recipientTitle || part.recipientName}`
              : 'to the Club Organizer'}
          </span>
          <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
            {part.taskB.prompt}
          </p>
        </div>

        <RichWritingEditor
          value={taskBAnswer}
          onChange={onUpdateTaskB}
          placeholder={`Write a formal email (${minB}–${maxB} words)...`}
          minHeightClass="min-h-[210px]"
        />
        <div className="mt-2 flex items-center justify-between text-xs sm:text-sm">
          <span className={getWordCountStatusClass(wcB, minB, maxB)}>
            Words: {wcB} / {minB}–{maxB}
          </span>
        </div>
      </div>
    </div>
  );
};
