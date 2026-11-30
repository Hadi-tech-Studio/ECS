import React from 'react';
import { X, Moon, Sun, ZoomIn, ZoomOut } from 'lucide-react';

export interface AccessibilityDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  fontScale: number; // e.g. 1.0 (100%), 0.9 (90%), 1.15 (115%), 1.3 (130%)
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
}

export const AccessibilityDrawer: React.FC<AccessibilityDrawerProps> = ({
  isOpen,
  onClose,
  isDarkMode,
  onToggleDarkMode,
  fontScale,
  onZoomIn,
  onZoomOut,
  onResetZoom
}) => {
  if (!isOpen) return null;

  const fontScalePercentage = Math.round(fontScale * 100);

  return (
    <div className="fixed inset-0 z-50 flex select-none">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className={`relative w-80 sm:w-96 max-w-[85vw] h-full shadow-2xl flex flex-col z-10 transition-transform ${
        isDarkMode ? 'bg-[#0f172a] text-slate-100' : 'bg-white text-slate-900'
      }`}>
        {/* Header (A) */}
        <div className={`p-4 border-b flex items-center justify-between ${
          isDarkMode ? 'border-slate-800' : 'border-slate-200'
        }`}>
          <h2 className="text-base font-bold">Accessibility</h2>
          <button
            onClick={onClose}
            aria-label="Close accessibility panel"
            className={`p-1.5 rounded-md transition-colors ${
              isDarkMode 
                ? 'hover:bg-slate-800 text-slate-400 hover:text-slate-200' 
                : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Settings Body */}
        <div className="p-6 space-y-6">
          {/* Setting 1: Dark Mode Switch (B) */}
          <div className={`p-4 rounded-xl border flex items-center justify-between ${
            isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                isDarkMode ? 'bg-blue-950 text-blue-400' : 'bg-amber-100 text-amber-600'
              }`}>
                {isDarkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </div>
              <div>
                <p className="font-bold text-sm">Dark Mode</p>
                <p className="text-xs text-slate-400">High contrast for night viewing</p>
              </div>
            </div>

            {/* Toggle Switch */}
            <button
              onClick={onToggleDarkMode}
              role="switch"
              aria-checked={isDarkMode}
              className={`w-12 h-6 rounded-full transition-colors relative focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                isDarkMode ? 'bg-blue-600' : 'bg-slate-300'
              }`}
            >
              <div className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform absolute top-0.5 ${
                isDarkMode ? 'translate-x-6' : 'translate-x-0.5'
              }`} />
            </button>
          </div>

          {/* Setting 2: Magnification Controls (C) */}
          <div className={`p-4 rounded-xl border space-y-3 ${
            isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-sm">Magnification</p>
                <p className="text-xs text-slate-400">Adjust text size & UI scale</p>
              </div>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                {fontScalePercentage}%
              </span>
            </div>

            {/* Scale +/- Buttons */}
            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={onZoomOut}
                disabled={fontScale <= 0.8}
                className={`flex-1 py-2 px-3 rounded-lg border font-bold text-sm flex items-center justify-center gap-1.5 transition-all ${
                  fontScale <= 0.8
                    ? 'opacity-40 cursor-not-allowed'
                    : isDarkMode 
                      ? 'bg-slate-800 border-slate-700 hover:bg-slate-700' 
                      : 'bg-white border-slate-300 hover:bg-slate-100'
                }`}
              >
                <ZoomOut className="w-4 h-4" />
                <span>Zoom -</span>
              </button>

              <button
                onClick={onResetZoom}
                className={`py-2 px-3 rounded-lg border text-xs font-semibold transition-all ${
                  isDarkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-300 hover:bg-slate-100'
                }`}
              >
                Reset
              </button>

              <button
                onClick={onZoomIn}
                disabled={fontScale >= 1.4}
                className={`flex-1 py-2 px-3 rounded-lg border font-bold text-sm flex items-center justify-center gap-1.5 transition-all ${
                  fontScale >= 1.4
                    ? 'opacity-40 cursor-not-allowed'
                    : isDarkMode 
                      ? 'bg-slate-800 border-slate-700 hover:bg-slate-700' 
                      : 'bg-white border-slate-300 hover:bg-slate-100'
                }`}
              >
                <ZoomIn className="w-4 h-4" />
                <span>Zoom +</span>
              </button>
            </div>
          </div>

          {/* Accessibility Info Note */}
          <div className="p-3 rounded-lg bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
            Changing accessibility options only modifies the visual presentation on your screen. It does not affect test timing, question difficulty, or scoring.
          </div>
        </div>
      </div>
    </div>
  );
};
