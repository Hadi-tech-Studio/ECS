import React, { useState } from 'react';
import { ExamShell } from './ExamShell';
import { QuestionStatusItem } from './QuestionListDrawer';

export const ExamShellPreview: React.FC = () => {
  // Test state across 30 questions
  const totalQuestions = 30;
  const [currentIndex, setCurrentIndex] = useState(0); // 0-based (0 = Q1)
  const [secondsRemaining, setSecondsRemaining] = useState(25 * 60); // 25 mins
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({ 0: 2 }); // Q1 answered as 'C'
  const [bookmarks, setBookmarks] = useState<Record<number, boolean>>({});
  const [visited, setVisited] = useState<Record<number, boolean>>({ 0: true });

  // Sample Grammar Question data matching PDF 2 Page 3 & 4
  const sampleQuestions = [
    {
      id: 1,
      prompt: "A: She works at a bank.\nB: ____ does her brother!",
      options: ["Too", "Neither", "So"],
      correctIndex: 2
    },
    {
      id: 2,
      prompt: "My sister ____ in Karachi since 2019.",
      options: ["lives", "has lived", "is living"],
      correctIndex: 1
    },
    {
      id: 3,
      prompt: "If it ____ tomorrow, we will cancel the picnic.",
      options: ["rained", "will rain", "rains"],
      correctIndex: 2
    },
    {
      id: 4,
      prompt: "A: Where is Omar?\nB: He ____ the car right now.",
      options: ["is washing", "washes", "washed"],
      correctIndex: 0
    },
    {
      id: 5,
      prompt: "There aren't ____ chairs in the hall for everyone.",
      options: ["enough", "much", "a little"],
      correctIndex: 0
    }
  ];

  const currentQ = sampleQuestions[currentIndex % sampleQuestions.length];

  // Build question status array for all 30 questions
  const questionsStatus: QuestionStatusItem[] = Array.from({ length: totalQuestions }, (_, i) => ({
    index: i,
    label: (i + 1).toString().padStart(2, '0'),
    isSeen: !!visited[i],
    isAttempted: selectedAnswers[i] !== undefined,
    isBookmarked: !!bookmarks[i]
  }));

  const handleSelectOption = (optIdx: number) => {
    setSelectedAnswers(prev => ({ ...prev, [currentIndex]: optIdx }));
  };

  const handleToggleBookmark = () => {
    setBookmarks(prev => ({ ...prev, [currentIndex]: !prev[currentIndex] }));
  };

  const handleNavigate = (newIdx: number) => {
    if (newIdx >= 0 && newIdx < totalQuestions) {
      setCurrentIndex(newIdx);
      setVisited(prev => ({ ...prev, [newIdx]: true }));
    }
  };

  return (
    <ExamShell
      title="ICAP ECS Practice Test"
      sectionTitle="GRAMMAR AND VOCABULARY"
      testVersion="Version 001"
      currentQuestionIndex={currentIndex}
      totalQuestions={totalQuestions}
      secondsRemaining={secondsRemaining}
      totalDurationSeconds={25 * 60}
      isBookmarked={!!bookmarks[currentIndex]}
      onToggleBookmark={handleToggleBookmark}
      questionsStatus={questionsStatus}
      onSelectQuestion={handleNavigate}
      onPrevious={() => handleNavigate(currentIndex - 1)}
      onNext={() => handleNavigate(currentIndex + 1)}
      onSubmit={() => {
        alert('Examination successfully submitted! In Phase 2, this triggers the grading and evaluation report.');
      }}
      canGoPrevious={currentIndex > 0}
      isLastQuestion={currentIndex === totalQuestions - 1}
      nextButtonText={currentIndex === totalQuestions - 1 ? 'Submit' : 'Next'}
    >
      {/* Sample Question Body matching PDF 2 layout */}
      <div className="max-w-3xl mx-auto py-8">
        {/* Question Prompt */}
        <div className="mb-8">
          <p className="text-lg sm:text-xl font-medium leading-relaxed whitespace-pre-line text-slate-800 dark:text-slate-100">
            {currentQ.prompt}
          </p>
        </div>

        {/* 3-Option Stacked Cards */}
        <div className="space-y-3">
          {currentQ.options.map((optionText, optIdx) => {
            const letter = String.fromCharCode(65 + optIdx); // 'A', 'B', 'C'
            const isSelected = selectedAnswers[currentIndex] === optIdx;

            return (
              <button
                key={optIdx}
                onClick={() => handleSelectOption(optIdx)}
                className={`w-full text-left rounded-lg border transition-all flex items-stretch overflow-hidden group ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 dark:border-blue-500 shadow-sm'
                    : 'border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-400 dark:hover:border-slate-700'
                }`}
              >
                {/* Left Badge: A, B, C */}
                <div className={`w-14 sm:w-16 flex items-center justify-center font-bold text-base border-r transition-colors ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 group-hover:bg-slate-100'
                }`}>
                  {letter}
                </div>

                {/* Option Text */}
                <div className="p-4 sm:p-5 flex-1 flex items-center justify-between">
                  <span className={`text-sm sm:text-base font-medium ${
                    isSelected ? 'text-blue-900 dark:text-blue-200 font-semibold' : 'text-slate-800 dark:text-slate-200'
                  }`}>
                    {optionText}
                  </span>

                  {/* Radio indicator circle */}
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    isSelected
                      ? 'border-blue-600 bg-blue-600 dark:border-blue-400 dark:bg-blue-400'
                      : 'border-slate-300 dark:border-slate-700'
                  }`}>
                    {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Informative testing pill */}
        <div className="mt-12 p-4 rounded-xl bg-slate-100/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between">
          <span>
            <strong>UI Phase 1 Preview:</strong> Test Buttons 1–7 in the bottom bar, Top Bar bookmark/timer, and side drawers.
          </span>
          <span className="font-mono text-[11px] bg-slate-200 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-700 dark:text-slate-300">
            Screen {currentIndex + 1} of {totalQuestions}
          </span>
        </div>
      </div>
    </ExamShell>
  );
};
