import React, { useState, useEffect } from 'react';
import { ExamTopBar } from './ExamTopBar';
import { ExamBottomBar } from './ExamBottomBar';
import { QuestionListDrawer, QuestionStatusItem } from './QuestionListDrawer';
import { InformationModal } from './InformationModal';
import { AccessibilityDrawer } from './AccessibilityDrawer';
import { SubmitConfirmModal } from './SubmitConfirmModal';

export interface ExamShellProps {
  title?: string;
  sectionTitle: string;
  testVersion?: string;
  currentQuestionIndex: number; // 0-based
  totalQuestions: number;
  isInstructionScreen?: boolean;
  secondsRemaining: number;
  totalDurationSeconds: number;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  questionsStatus: QuestionStatusItem[];
  onSelectQuestion: (index: number) => void;
  onPrevious: () => void;
  onNext: () => void;
  onSubmit: () => void;
  canGoPrevious?: boolean;
  isLastQuestion?: boolean;
  nextButtonText?: string;
  onBack?: () => void;
  sectionProgressBar?: React.ReactNode;
  children: React.ReactNode;
}

export const ExamShell: React.FC<ExamShellProps> = ({
  title = 'ICAP ECS Practice Test',
  sectionTitle,
  testVersion = 'Version 001',
  currentQuestionIndex,
  totalQuestions,
  isInstructionScreen = false,
  secondsRemaining,
  totalDurationSeconds,
  isBookmarked,
  onToggleBookmark,
  questionsStatus,
  onSelectQuestion,
  onPrevious,
  onNext,
  onSubmit,
  canGoPrevious,
  isLastQuestion = false,
  nextButtonText,
  onBack,
  sectionProgressBar,
  children
}) => {
  // Modal & Drawer State
  const [isQuestionListOpen, setIsQuestionListOpen] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [isAccessibilityOpen, setIsAccessibilityOpen] = useState(false);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);

  // Accessibility States
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('ECS_A11Y_DARK') === 'true';
  });
  const [fontScale, setFontScale] = useState<number>(() => {
    const saved = localStorage.getItem('ECS_A11Y_SCALE');
    return saved ? parseFloat(saved) : 1.0;
  });

  const handleToggleDarkMode = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    localStorage.setItem('ECS_A11Y_DARK', String(next));
  };

  // Isolate exam theme from global ThemeContext (html.dark)
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (isDarkMode) {
      document.documentElement.classList.remove('ecs-exam-light');
    } else {
      document.documentElement.classList.add('ecs-exam-light');
    }
    return () => {
      document.documentElement.classList.remove('ecs-exam-light');
    };
  }, [isDarkMode]);

  const handleZoomIn = () => {
    const next = Math.min(1.4, Number((fontScale + 0.1).toFixed(2)));
    setFontScale(next);
    localStorage.setItem('ECS_A11Y_SCALE', String(next));
  };

  const handleZoomOut = () => {
    const next = Math.max(0.8, Number((fontScale - 0.1).toFixed(2)));
    setFontScale(next);
    localStorage.setItem('ECS_A11Y_SCALE', String(next));
  };

  const handleResetZoom = () => {
    setFontScale(1.0);
    localStorage.setItem('ECS_A11Y_SCALE', '1.0');
  };

  // Keyboard shortcut listener for accessibility and navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsQuestionListOpen(false);
        setIsInfoOpen(false);
        setIsAccessibilityOpen(false);
        setIsSubmitModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const unattemptedCount = questionsStatus.filter(q => !q.isAttempted).length;

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-200 ${
      isDarkMode 
        ? 'ecs-exam-dark bg-[#090d16] text-slate-100' 
        : 'ecs-exam-light bg-[#f8fafc] text-slate-900'
    }`}>
      {/* 1. Top Navigation Bar */}
      <ExamTopBar
        title={title}
        sectionTitle={sectionTitle}
        currentQuestionIndex={currentQuestionIndex + 1}
        totalQuestions={totalQuestions}
        isInstructionScreen={isInstructionScreen}
        isBookmarked={isBookmarked}
        onToggleBookmark={onToggleBookmark}
        secondsRemaining={secondsRemaining}
        totalDurationSeconds={totalDurationSeconds}
        onBack={onBack}
        isDarkMode={isDarkMode}
      />

      {/* 2. Main Question Display Canvas with Font Scaling */}
      <main 
        className="flex-1 flex flex-col justify-center px-4 sm:px-8 py-6 max-w-5xl w-full mx-auto"
        style={{ fontSize: `${fontScale}rem` }}
      >
        {sectionProgressBar && (
          <div className="w-full mb-5">
            {sectionProgressBar}
          </div>
        )}
        <div className="w-full">
          {children}
        </div>
      </main>

      {/* 3. Bottom Control Bar */}
      <ExamBottomBar
        onOpenQuestionList={() => setIsQuestionListOpen(true)}
        onOpenInformation={() => setIsInfoOpen(true)}
        onOpenAccessibility={() => setIsAccessibilityOpen(true)}
        onOpenExitSubmit={() => setIsSubmitModalOpen(true)}
        onPrevious={onPrevious}
        onNext={() => {
          if (isLastQuestion) {
            setIsSubmitModalOpen(true);
          } else {
            onNext();
          }
        }}
        canGoPrevious={canGoPrevious ?? (!isInstructionScreen && currentQuestionIndex > 0)}
        isLastQuestion={isLastQuestion}
        nextButtonText={nextButtonText}
        isDarkMode={isDarkMode}
      />

      {/* 4. Left Drawer: Question List */}
      <QuestionListDrawer
        isOpen={isQuestionListOpen}
        onClose={() => setIsQuestionListOpen(false)}
        sectionTitle={sectionTitle}
        totalQuestions={totalQuestions}
        currentQuestionIndex={currentQuestionIndex}
        questions={questionsStatus}
        onSelectQuestion={onSelectQuestion}
        isDarkMode={isDarkMode}
      />

      {/* 5. Modal: Information */}
      <InformationModal
        isOpen={isInfoOpen}
        onClose={() => setIsInfoOpen(false)}
        testTitle={`${sectionTitle} Practice Test ${testVersion}`}
        testVersion={testVersion}
        description={`Aptis General Examination Practice Series for ${sectionTitle}`}
        isDarkMode={isDarkMode}
      />

      {/* 6. Drawer: Accessibility */}
      <AccessibilityDrawer
        isOpen={isAccessibilityOpen}
        onClose={() => setIsAccessibilityOpen(false)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={handleToggleDarkMode}
        fontScale={fontScale}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onResetZoom={handleResetZoom}
      />

      {/* 7. Modal: Exit / Submit Confirmation */}
      <SubmitConfirmModal
        isOpen={isSubmitModalOpen}
        onCancel={() => setIsSubmitModalOpen(false)}
        onConfirmSubmit={() => {
          setIsSubmitModalOpen(false);
          onSubmit();
        }}
        unattemptedCount={unattemptedCount}
        totalQuestions={totalQuestions}
        isDarkMode={isDarkMode}
      />
    </div>
  );
};
