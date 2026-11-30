import React from 'react';
import { ReadingSection3 } from '../../types';

export interface ReadingPart3OpinionMatchProps {
  section: ReadingSection3;
  selectedAnswers: Record<string, string>; // questionId -> personId ('A','B','C','D')
  onSelectAnswer: (questionId: string, personId: string) => void;
}

export const ReadingPart3OpinionMatch: React.FC<ReadingPart3OpinionMatchProps> = ({
  section,
  selectedAnswers,
  onSelectAnswer
}) => {
  return (
    <div className="max-w-5xl mx-auto py-4 sm:py-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
            Reading &bull; Part 3
          </span>
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
          {section.topic || section.title || 'Opinion Matching'}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Read the four people&apos;s opinions below, then match each statement (1–{section.questions.length}) to the correct person (A, B, C or D).
        </p>
      </div>

      {/* 4 People Opinions (2x2 Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {section.people.map((person) => (
          <div
            key={person.id}
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm flex flex-col"
          >
            <div className="flex items-center gap-2.5 mb-2.5 pb-2 border-b border-slate-100 dark:border-slate-800">
              <span className="w-7 h-7 rounded-md bg-blue-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                {person.id}
              </span>
              <span className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                {person.name}
              </span>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
              {person.description}
            </p>
          </div>
        ))}
      </div>

      {/* 7 Matching Statements */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
          Questions
        </h3>
        {section.questions.map((q, idx) => {
          const selectedPerson = selectedAnswers[q.id] || '';
          const isAnswered = selectedPerson.length > 0;

          return (
            <div
              key={q.id}
              className={`p-4 rounded-lg border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                isAnswered
                  ? 'border-blue-500/70 bg-blue-50/40 dark:bg-blue-950/20 dark:border-blue-600/70'
                  : 'border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900'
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
                <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-100">
                  {q.statement}
                </p>
              </div>

              <div className="sm:w-52 shrink-0 pl-10 sm:pl-0">
                <select
                  value={selectedPerson}
                  onChange={(e) => onSelectAnswer(q.id, e.target.value)}
                  aria-label={`Select person for statement ${idx + 1}`}
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isAnswered
                      ? 'border-blue-500 bg-white dark:bg-slate-900 text-blue-900 dark:text-blue-200'
                      : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <option value="">Choose person...</option>
                  {section.people.map((person) => (
                    <option key={person.id} value={person.id}>
                      {person.id} — {person.name}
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
