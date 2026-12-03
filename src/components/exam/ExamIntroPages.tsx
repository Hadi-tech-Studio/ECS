import React from 'react';
import { ArrowRight, HelpCircle, LogOut, Moon, Sun } from 'lucide-react';
import { Logo } from '../Logo';

export type IntroSectionKey = 'core' | 'reading' | 'writing';

interface ExamIntroPagesProps {
  step: 'starter' | 'instructions';
  section: IntroSectionKey;
  isFullMock: boolean;
  testNumber: number;
  questionCount: number;
  timeAllowedMinutes: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onNext: () => void;
  onExit: () => void;
}

const SECTION_LABELS: Record<IntroSectionKey, string> = {
  core: 'Grammar and Vocabulary',
  reading: 'Reading',
  writing: 'Writing'
};

const SECTION_DESCRIPTIONS: Record<IntroSectionKey, string> = {
  core: 'Assess your English grammar accuracy and vocabulary range across 25 grammar MCQs and 5 vocabulary tasks.',
  reading: 'Assess your reading comprehension across sentence completion, text cohesion, opinion matching, and long text headings.',
  writing: 'Assess your written communication across short replies, short text, three written responses, and formal & informal emails.'
};

export const ExamIntroPages: React.FC<ExamIntroPagesProps> = ({
  step,
  section,
  isFullMock,
  testNumber,
  questionCount,
  timeAllowedMinutes,
  darkMode,
  onToggleDarkMode,
  onNext,
  onExit
}) => {
  const versionStr = testNumber.toString().padStart(3, '0');
  const sectionLabel = SECTION_LABELS[section];
  const examTypeLabel = isFullMock ? 'ICAP ECS Full Mock Test' : 'ICAP ECS Practice Test';
  const testTitle = isFullMock
    ? `${sectionLabel} — Full Mock Test Version ${versionStr}`
    : `${sectionLabel} Practice Test Version ${versionStr}`;

  const pageBg = darkMode ? 'bg-[#081026] text-slate-100' : 'bg-white text-[#111827]';
  const headerBorder = darkMode ? 'border-[#1a2b5c] bg-[#0a1430]' : 'border-slate-200 bg-white';
  const mutedText = darkMode ? 'text-slate-400' : 'text-slate-600';
  const primaryBtn =
    'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-bold bg-[#1e1b4b] hover:bg-[#2e2870] text-white shadow-sm transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#3730a3]';
  const iconBtn = darkMode
    ? 'p-2.5 rounded-lg border border-[#1f346b] bg-[#0f1d45] text-slate-200 hover:bg-[#172b61] transition-colors cursor-pointer'
    : 'p-2.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer';

  return (
    <div className={`min-h-screen flex flex-col ${pageBg}`}>
      {/* Top Bar (CA Journey / ICAP ECS branding) */}
      <header className={`border-b px-4 sm:px-8 py-3.5 flex items-center justify-between ${headerBorder}`}>
        <div className="flex items-center gap-3 min-w-0">
          <Logo size={36} />
          <div className="hidden sm:block border-l border-slate-300/30 pl-3">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-500">
              CA Journey • ICAP ECS
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleDarkMode}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className={iconBtn}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={onExit}
            title="Exit to Exam Setup"
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              darkMode
                ? 'border-[#1f346b] bg-[#0f1d45] text-slate-200 hover:bg-[#172b61]'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Exit</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col justify-center px-5 sm:px-10 py-10">
        {step === 'starter' ? (
          <div className="max-w-3xl w-full mx-auto space-y-8">
            <div className="space-y-2">
              <p className={`text-sm sm:text-base font-medium ${mutedText}`}>
                {examTypeLabel}
              </p>
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
                {testTitle}
              </h1>
            </div>

            <div className="flex flex-wrap gap-10 sm:gap-16">
              <div>
                <div className="text-xs sm:text-sm font-bold">Number of Questions</div>
                <div className={`text-base sm:text-lg mt-1 font-medium ${mutedText}`}>
                  {questionCount}
                </div>
              </div>
              <div>
                <div className="text-xs sm:text-sm font-bold">Time Allowed</div>
                <div className={`text-base sm:text-lg mt-1 font-medium ${mutedText}`}>
                  {timeAllowedMinutes} min
                </div>
              </div>
            </div>

            <div className="space-y-1.5 max-w-xl">
              <div className="text-xs sm:text-sm font-bold">Assessment Description</div>
              <p className={`text-sm leading-relaxed ${mutedText}`}>
                {SECTION_DESCRIPTIONS[section]}
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={onNext}
                className={primaryBtn}
              >
                <span>Start Assessment</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="max-w-xl w-full mx-auto space-y-6">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug">
              {sectionLabel} Instructions
            </h1>

            <div className="space-y-4 text-base leading-relaxed">
              <h2 className="text-base sm:text-lg font-bold">{sectionLabel}</h2>

              {section === 'core' && (
                <>
                  <p className={mutedText}>The test consists of two sections:</p>
                  <p className={mutedText}>Grammar: 25 questions</p>
                  <p className={mutedText}>Vocabulary: 5 tasks with 5 questions each</p>
                  <p className={mutedText}>Total Time: {timeAllowedMinutes} minutes</p>
                </>
              )}

              {section === 'reading' && (
                <>
                  <p className={mutedText}>The test has five parts.</p>
                  <p className={mutedText}>
                    You have {timeAllowedMinutes} minutes to complete the test.
                  </p>
                </>
              )}

              {section === 'writing' && (
                <>
                  <p className={mutedText}>
                    The test has four parts and takes up to {timeAllowedMinutes} minutes.
                  </p>
                  <p className={`font-medium ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                    Recommended times:
                  </p>
                  <ul className={`space-y-2 ${mutedText}`}>
                    <li>Part One: 3 minutes</li>
                    <li>Part Two: 7 minutes</li>
                    <li>Part Three: 10 minutes</li>
                    <li>Part Four: 30 minutes</li>
                  </ul>
                </>
              )}

              <p className={`pt-3 ${mutedText}`}>
                When you click on the &apos;Next&apos; button, the test will begin.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Action Bar for Instructions Page */}
      {step === 'instructions' && (
        <footer className={`border-t px-4 sm:px-8 py-4 ${headerBorder}`}>
          <div className="max-w-xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleDarkMode}
                title="Accessibility Theme"
                aria-label="Toggle Accessibility Dark Mode"
                className={iconBtn}
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={onExit}
                title="Exit Assessment"
                aria-label="Exit Assessment"
                className={iconBtn}
              >
                <HelpCircle className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={onNext}
              className={primaryBtn}
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </footer>
      )}
    </div>
  );
};
