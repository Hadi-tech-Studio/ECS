import React from 'react';
import { X, Award } from 'lucide-react';

export interface InformationModalProps {
  isOpen: boolean;
  onClose: () => void;
  testTitle?: string;
  testVersion?: string;
  description?: string;
  isDarkMode?: boolean;
}

export const InformationModal: React.FC<InformationModalProps> = ({
  isOpen,
  onClose,
  testTitle = 'Grammar and Vocabulary Practice Test Version 001',
  testVersion = 'Version 001',
  description = 'Aptis General Practice Test — ICAP English Communication Skills (ECS)',
  isDarkMode = false
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 select-none">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className={`relative w-full max-w-lg rounded-xl shadow-2xl border flex flex-col z-10 overflow-hidden ${
        isDarkMode ? 'bg-[#0f172a] border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Header (A) */}
        <div className={`p-4 border-b flex items-center justify-between ${
          isDarkMode ? 'border-slate-800' : 'border-slate-200'
        }`}>
          <h2 className="text-base font-bold">Information</h2>
          <button
            onClick={onClose}
            aria-label="Close information modal"
            className={`p-1.5 rounded-md transition-colors ${
              isDarkMode 
                ? 'hover:bg-slate-800 text-slate-400 hover:text-slate-200' 
                : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5">
          {/* Branding Area (B) */}
          <div className={`p-4 rounded-lg border flex items-center justify-between ${
            isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#1e3a8a] flex items-center justify-center text-white font-bold text-sm">
                ICAP
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-slate-400">Testing Engine</p>
                <p className="font-bold text-sm tracking-tight text-blue-600 dark:text-blue-400">ECS &bull; Aptis Framework</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300">
              <Award className="w-3.5 h-3.5" />
              <span>Official Standard</span>
            </div>
          </div>

          {/* Test Name (C) */}
          <div className="space-y-1">
            <h3 className="text-xs uppercase font-bold text-slate-400 tracking-wider">Test Name</h3>
            <p className="font-semibold text-sm sm:text-base">{testTitle}</p>
          </div>

          {/* Description (D) */}
          <div className="space-y-1">
            <h3 className="text-xs uppercase font-bold text-slate-400 tracking-wider">Description</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {description}. This computer-based exam evaluates English language proficiency across Core Grammar, Applied Vocabulary, Reading Comprehension, and Multi-Part Writing in full alignment with the British Council Aptis specification.
            </p>
          </div>

          {/* Status Note */}
          <div className="pt-2 text-xs text-slate-400 border-t border-slate-100 dark:border-slate-800">
            Note: Viewing this panel does not pause your exam timer or alter any of your recorded answers. Click close to continue your examination.
          </div>
        </div>

        {/* Footer Action */}
        <div className={`p-4 border-t flex justify-end ${
          isDarkMode ? 'border-slate-800 bg-slate-950/40' : 'border-slate-100 bg-slate-50'
        }`}>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[#1e3a8a] text-white text-xs sm:text-sm font-semibold hover:bg-blue-900 transition-all"
          >
            Close & Return to Test
          </button>
        </div>
      </div>
    </div>
  );
};
