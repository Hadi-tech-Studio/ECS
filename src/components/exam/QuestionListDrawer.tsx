import React, { useState } from 'react';
import { X, Minus, Plus } from 'lucide-react';

export interface QuestionStatusItem {
  index: number; // 0-based
  label: string; // e.g. "01", "02"
  isSeen: boolean;
  isAttempted: boolean;
  isBookmarked: boolean;
}

export interface QuestionListDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  sectionTitle: string;
  totalQuestions: number;
  currentQuestionIndex: number; // 0-based
  questions: QuestionStatusItem[];
  onSelectQuestion: (index: number) => void;
  isDarkMode?: boolean;
}

export const QuestionListDrawer: React.FC<QuestionListDrawerProps> = ({
  isOpen,
  onClose,
  sectionTitle,
  totalQuestions,
  currentQuestionIndex,
  questions,
  onSelectQuestion,
  isDarkMode = false
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'bookmarked'>('all');
  const [isSectionCollapsed, setIsSectionCollapsed] = useState(false);

  if (!isOpen) return null;

  const bookmarkedQuestions = questions.filter(q => q.isBookmarked);
  const displayQuestions = activeTab === 'all' ? questions : bookmarkedQuestions;

  return (
    <div className="fixed inset-0 z-50 flex select-none">
      {/* Semi-transparent Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className={`relative w-80 sm:w-96 max-w-[85vw] h-full shadow-2xl flex flex-col z-10 transition-transform ${
        isDarkMode ? 'bg-[#0f172a] text-slate-100' : 'bg-white text-slate-900'
      }`}>
        {/* Panel Header (A) */}
        <div className={`p-4 border-b flex items-center justify-between ${
          isDarkMode ? 'border-slate-800' : 'border-slate-200'
        }`}>
          <h2 className="text-base font-bold">Question List</h2>
          <button
            onClick={onClose}
            aria-label="Close question list"
            className={`p-1.5 rounded-md transition-colors ${
              isDarkMode 
                ? 'hover:bg-slate-800 text-slate-400 hover:text-slate-200' 
                : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Tabs (B): All vs Bookmarked (N) */}
        <div className={`p-3 border-b flex gap-2 ${
          isDarkMode ? 'border-slate-800 bg-slate-950/40' : 'border-slate-100 bg-slate-50'
        }`}>
          <button
            onClick={() => setActiveTab('all')}
            className={`flex-1 py-1.5 px-3 rounded-md text-xs font-semibold transition-all ${
              activeTab === 'all'
                ? 'bg-[#1e3a8a] text-white shadow-sm'
                : isDarkMode
                  ? 'text-slate-400 hover:text-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All
          </button>

          <button
            onClick={() => setActiveTab('bookmarked')}
            className={`flex-1 py-1.5 px-3 rounded-md text-xs font-semibold transition-all ${
              activeTab === 'bookmarked'
                ? 'bg-[#1e3a8a] text-white shadow-sm'
                : isDarkMode
                  ? 'text-slate-400 hover:text-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Bookmarked ({bookmarkedQuestions.length})
          </button>
        </div>

        {/* Section Collapsible Bar (C) */}
        <div className={`px-4 py-2.5 border-b flex items-center justify-between text-xs font-semibold ${
          isDarkMode ? 'border-slate-800 bg-slate-900/60 text-slate-300' : 'border-slate-200 bg-slate-100/80 text-slate-700'
        }`}>
          <div>
            <span>{sectionTitle}</span>
            <span className="ml-2 font-normal text-slate-400">({totalQuestions} Questions)</span>
          </div>
          <button
            onClick={() => setIsSectionCollapsed(!isSectionCollapsed)}
            className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500"
            title={isSectionCollapsed ? 'Expand section' : 'Collapse section'}
          >
            {isSectionCollapsed ? <Plus className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
          </button>
        </div>

        {/* Questions Cards List (D) */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {!isSectionCollapsed && (
            displayQuestions.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400">
                {activeTab === 'bookmarked' ? 'No questions have been bookmarked yet.' : 'No questions found.'}
              </div>
            ) : (
              displayQuestions.map(q => {
                const isCurrent = q.index === currentQuestionIndex;
                return (
                  <button
                    key={q.index}
                    onClick={() => {
                      onSelectQuestion(q.index);
                      onClose();
                    }}
                    className={`w-full text-left p-3 rounded-lg border transition-all flex items-center justify-between ${
                      isCurrent
                        ? isDarkMode
                          ? 'border-blue-500 bg-blue-950/40 text-blue-200 shadow-sm'
                          : 'border-blue-600 bg-blue-50/80 text-blue-950 shadow-sm'
                        : isDarkMode
                          ? 'border-slate-800 bg-slate-900 hover:border-slate-700'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    {/* Left: Question Number badge */}
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm tracking-wide">
                        {q.label}
                      </span>
                      {q.isBookmarked && (
                        <span className="text-[10px] uppercase font-bold text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded">
                          Bookmarked
                        </span>
                      )}
                    </div>

                    {/* Right: Status Badges (Seen / Unseen, Attempted / Not Attempted) */}
                    <div className="flex items-center gap-2 text-xs">
                      <span className={`px-2 py-0.5 rounded text-[11px] ${
                        q.isSeen 
                          ? isDarkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'
                          : 'bg-slate-200/50 text-slate-400'
                      }`}>
                        {q.isSeen ? 'Seen' : 'Unseen'}
                      </span>

                      <span className={`px-2 py-0.5 rounded text-[11px] font-medium ${
                        q.isAttempted
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                          : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                      }`}>
                        {q.isAttempted ? 'Attempted' : 'Not Attempted'}
                      </span>
                    </div>
                  </button>
                );
              })
            )
          )}
        </div>
      </div>
    </div>
  );
};
