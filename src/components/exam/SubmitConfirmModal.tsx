import React from 'react';
import { AlertCircle } from 'lucide-react';

export interface SubmitConfirmModalProps {
  isOpen: boolean;
  onCancel: () => void;
  onConfirmSubmit: () => void;
  unattemptedCount?: number;
  totalQuestions?: number;
  isDarkMode?: boolean;
}

export const SubmitConfirmModal: React.FC<SubmitConfirmModalProps> = ({
  isOpen,
  onCancel,
  onConfirmSubmit,
  unattemptedCount = 0,
  totalQuestions = 30,
  isDarkMode = false
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 select-none">
      {/* Darkened Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity"
        onClick={onCancel}
      />

      {/* Modal Dialog Box */}
      <div className={`relative w-full max-w-md rounded-2xl shadow-2xl border p-6 z-10 overflow-hidden transform transition-all ${
        isDarkMode ? 'bg-[#0f172a] border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Warning Icon & Heading */}
        <div className="flex items-start gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center flex-shrink-0">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold tracking-tight">Submit Test?</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Final Examination Submission
            </p>
          </div>
        </div>

        {/* Official Warning Body Message */}
        <div className="space-y-3 mb-6">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
            Once you submit your test you will no longer have access to the questions.
          </p>

          {unattemptedCount > 0 && (
            <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 text-xs text-amber-800 dark:text-amber-300">
              <span className="font-bold">Attention:</span> You currently have{' '}
              <span className="font-extrabold underline">{unattemptedCount}</span> unanswered question(s) out of {totalQuestions}.
            </div>
          )}
        </div>

        {/* Action Buttons: Cancel vs Submit Test */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          {/* Button A: Cancel */}
          <button
            onClick={onCancel}
            className={`px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg border text-xs sm:text-sm font-semibold transition-all ${
              isDarkMode 
                ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700' 
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Cancel
          </button>

          {/* Button B: Submit test */}
          <button
            onClick={onConfirmSubmit}
            className="px-5 py-2 sm:px-6 sm:py-2.5 rounded-lg bg-[#1e3a8a] hover:bg-blue-900 text-white text-xs sm:text-sm font-bold shadow-md transition-all active:scale-95"
          >
            Submit test
          </button>
        </div>
      </div>
    </div>
  );
};
