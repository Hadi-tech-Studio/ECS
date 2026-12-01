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
    <div className="max-w-2xl mx-auto py-4 sm:py-6">
      {/* Instruction (matches PDF Page 4) */}
      <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-relaxed mb-6">
        Four people respond in the comments section of an online magazine article. Read the texts and then answer the questions below.
      </p>

      {/* 4 People Opinions (Single-Column Vertical Stack matching PDF Page 4) */}
      <div className="space-y-6 mb-10">
        {section.people.map((person) => (
          <div key={person.id} className="space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
              {person.name}
            </h3>
            <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
              {person.description}
            </p>
          </div>
        ))}
      </div>

      {/* 7 Numbered Questions with Clean Dropdowns */}
      <div className="space-y-6 pt-4 border-t border-slate-200 dark:border-slate-800">
        {section.questions.map((q, idx) => {
          const selectedPerson = selectedAnswers[q.id] || '';
          const isAnswered = selectedPerson.length > 0;

          return (
            <div key={q.id} className="space-y-2.5">
              <p className="text-sm sm:text-base text-slate-900 dark:text-slate-100 leading-relaxed">
                <span className="font-bold">{idx + 1}.</span> {q.statement}
              </p>

              <select
                value={selectedPerson}
                onChange={(e) => onSelectAnswer(q.id, e.target.value)}
                aria-label={`Select person for statement ${idx + 1}`}
                className={`w-full sm:w-56 px-3 py-1.5 rounded border text-sm sm:text-base font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  isAnswered
                    ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/50 text-slate-900 dark:text-slate-100'
                    : 'border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200'
                }`}
              >
                <option value=""></option>
                {section.people.map((person) => (
                  <option key={person.id} value={person.id}>
                    {person.name} ({person.id})
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>
    </div>
  );
};
