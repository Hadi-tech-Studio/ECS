import React from 'react';
import { Menu, Info, User, ArrowRightFromLine, ArrowLeft, ArrowRight } from 'lucide-react';

export interface ExamBottomBarProps {
  onOpenQuestionList: () => void;
  onOpenInformation: () => void;
  onOpenAccessibility: () => void;
  onOpenExitSubmit: () => void;
  onPrevious: () => void;
  onNext: () => void;
  canGoPrevious: boolean;
  isLastQuestion: boolean;
  nextButtonText?: string;
  isDarkMode?: boolean;
}

export const ExamBottomBar: React.FC<ExamBottomBarProps> = ({
  onOpenQuestionList,
  onOpenInformation,
  onOpenAccessibility,
  onOpenExitSubmit,
  onPrevious,
  onNext,
  canGoPrevious,
  isLastQuestion,
  nextButtonText,
  isDarkMode = false
}) => {
  return (
    <nav className={`w-full border-t py-3 transition-colors duration-200 select-none ${
      isDarkMode 
        ? 'bg-[#0f172a] border-slate-800 text-slate-100' 
        : 'bg-white border-slate-200 text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Left Control Group (Modal & Drawer Triggers) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Button 1: Question List */}
          <button
            onClick={onOpenQuestionList}
            title="Question List (Menu)"
            aria-label="Open Question List"
            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-lg border flex items-center justify-center transition-all ${
              isDarkMode 
                ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800 hover:border-slate-500' 
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400'
            }`}
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Button 2: Information */}
          <button
            onClick={onOpenInformation}
            title="Information"
            aria-label="Open Information"
            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-lg border flex items-center justify-center transition-all ${
              isDarkMode 
                ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800 hover:border-slate-500' 
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400'
            }`}
          >
            <Info className="w-5 h-5" />
          </button>

          {/* Button 3: Accessibility */}
          <button
            onClick={onOpenAccessibility}
            title="Accessibility (Dark Mode & Zoom)"
            aria-label="Open Accessibility settings"
            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-lg border flex items-center justify-center transition-all ${
              isDarkMode 
                ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800 hover:border-slate-500' 
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400'
            }`}
          >
            <User className="w-5 h-5" />
          </button>
        </div>

        {/* Right Control Group (Exit, Previous, Next / Submit) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Button 4: Exit / Submit Modal Trigger */}
          <button
            onClick={onOpenExitSubmit}
            title="Submit Test? (Exit)"
            aria-label="Submit Test"
            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-lg border flex items-center justify-center transition-all ${
              isDarkMode 
                ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-red-950 hover:border-red-600 hover:text-red-400' 
                : 'bg-white border-slate-300 text-slate-700 hover:bg-red-50 hover:border-red-400 hover:text-red-600'
            }`}
          >
            <ArrowRightFromLine className="w-5 h-5" />
          </button>

          {/* Button 5: Previous */}
          {canGoPrevious ? (
            <button
              onClick={onPrevious}
              className={`flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg border text-sm font-semibold transition-all ${
                isDarkMode 
                  ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800 hover:border-slate-500' 
                  : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50 hover:border-slate-400'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
          ) : (
            <div className="w-0 sm:w-2" />
          )}

          {/* Button 6: Next / Submit */}
          <button
            onClick={onNext}
            className={`flex items-center gap-2 px-5 py-2 sm:px-6 sm:py-2.5 rounded-lg text-sm font-semibold text-white shadow-sm transition-all active:scale-95 ${
              isLastQuestion
                ? 'bg-indigo-900 hover:bg-indigo-800 focus:ring-2 focus:ring-indigo-400'
                : 'bg-[#1e3a8a] hover:bg-blue-900 focus:ring-2 focus:ring-blue-400'
            }`}
          >
            <span>{nextButtonText || (isLastQuestion ? 'Submit' : 'Next')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </nav>
  );
};
