import React from 'react';
import { ChevronLeft, Bookmark } from 'lucide-react';

export interface ExamTopBarProps {
  title?: string;
  sectionTitle: string;
  currentQuestionIndex: number; // 1-based (e.g. 1)
  totalQuestions: number; // e.g. 30
  isInstructionScreen?: boolean;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  secondsRemaining: number;
  totalDurationSeconds: number;
  onBack?: () => void;
  isDarkMode?: boolean;
  zoomControls?: React.ReactNode;
}

export const ExamTopBar: React.FC<ExamTopBarProps> = ({
  title = 'ICAP ECS Practice Test',
  sectionTitle,
  currentQuestionIndex,
  totalQuestions,
  isInstructionScreen = false,
  isBookmarked,
  onToggleBookmark,
  secondsRemaining,
  totalDurationSeconds,
  onBack,
  isDarkMode = false,
  zoomControls
}) => {
  // Format seconds to HH:MM:SS
  const formatTime = (totalSec: number) => {
    const s = Math.max(0, Math.floor(totalSec));
    const hours = Math.floor(s / 3600);
    const minutes = Math.floor((s % 3600) / 60);
    const seconds = s % 60;
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  };

  // Progress percentage (100% down to 0%)
  const percentage = totalDurationSeconds > 0 
    ? Math.min(100, Math.max(0, (secondsRemaining / totalDurationSeconds) * 100))
    : 0;

  return (
    <header className={`w-full border-b transition-colors duration-200 select-none ${
      isDarkMode 
        ? 'bg-[#0f172a] border-slate-800 text-slate-100' 
        : 'bg-white border-slate-200 text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Left Section: Back Chevron & Title Tracker */}
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              aria-label="Go back"
              className={`p-1.5 rounded-md transition-colors ${
                isDarkMode 
                  ? 'hover:bg-slate-800 text-slate-400 hover:text-slate-200' 
                  : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          <div>
            <h1 className={`text-sm sm:text-base font-bold tracking-tight ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}>
              {title}
            </h1>
            <p className={`text-xs font-medium tracking-wide uppercase ${
              isDarkMode ? 'text-slate-400' : 'text-slate-500'
            }`}>
              {sectionTitle}
              {!isInstructionScreen && (
                <span className="ml-1 normal-case font-normal text-slate-400">
                  | Question {currentQuestionIndex} of {totalQuestions}
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Right Section: Zoom Controls, Bookmark & Timer */}
        <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-4 shrink-0">
          {zoomControls && (
            <div className="hidden sm:flex items-center">
              {zoomControls}
            </div>
          )}

          {/* Bookmark Button (Only visible on question screens) */}
          {!isInstructionScreen && (
            <button
              onClick={onToggleBookmark}
              aria-label="Toggle bookmark"
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded border text-xs sm:text-sm font-medium transition-all ${
                isBookmarked
                  ? isDarkMode
                    ? 'bg-blue-950 border-blue-500 text-blue-300'
                    : 'bg-blue-50 border-blue-600 text-blue-700'
                  : isDarkMode
                    ? 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
                    : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
              <span className="hidden sm:inline">Bookmark</span>
            </button>
          )}

          {/* Countdown Clock with Progress Bar */}
          <div className="flex flex-col items-end min-w-[88px] sm:min-w-[110px]">
            <div className={`text-lg sm:text-xl font-bold font-mono tracking-tight ${
              secondsRemaining <= 300 
                ? 'text-red-500 animate-pulse' 
                : isDarkMode ? 'text-white' : 'text-slate-900'
            }`}>
              {formatTime(secondsRemaining)}
            </div>
            <span className="text-[10px] tracking-wide text-slate-400 -mt-0.5">
              Time remaining
            </span>

            {/* Depleting Progress Line */}
            <div className="w-full bg-slate-200 dark:bg-slate-700 h-1 rounded-full mt-1 overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${
                  secondsRemaining <= 300 
                    ? 'bg-red-500' 
                    : secondsRemaining <= 600 
                    ? 'bg-amber-500' 
                    : 'bg-[#1e3a8a] dark:bg-blue-500'
                }`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Zoom Controls Sub-Bar (fixed readable size, test-only) */}
      {zoomControls && (
        <div className={`sm:hidden px-4 pb-2 flex items-center justify-end border-t pt-2 ${
          isDarkMode ? 'border-slate-800/80' : 'border-slate-100'
        }`}>
          {zoomControls}
        </div>
      )}
    </header>
  );
};
