/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar, ActiveTab } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { ExamSession } from './components/exam/ExamSession';
import { WritingLab } from './components/WritingLab';
import { BooksHub } from './components/BooksHub';
import { AudioHub } from './components/AudioHub';
import { Dashboard } from './components/Dashboard';
import { ApiKeyModal } from './components/ApiKeyModal';
import { Footer } from './components/Footer';
import { MaintenanceScreen } from './components/MaintenanceScreen';
import { ExamShellPreview } from './components/exam/ExamShellPreview';
import { registerKeyModalHandler, checkServerGeminiStatus } from './lib/api-handler';
import { useTheme } from './context/ThemeContext';
import { MAINTENANCE_CONFIG, isMaintenanceActive } from './config/maintenance';

export default function App() {
  const { theme } = useTheme();
  
  // Default to 'home' landing page as the first screen
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [previewView, setPreviewView] = useState<'website' | 'exam-shell'>(() => {
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams(window.location.search);
      return p.get('view') === 'shell' ? 'exam-shell' : 'website';
    }
    return 'website';
  });
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState<boolean>(false);
  const [hasApiKey, setHasApiKey] = useState<boolean>(true);
  const [isExamActive, setIsExamActive] = useState<boolean>(false);

  useEffect(() => {
    // Check initial API key from localStorage or server environment
    const checkApiKeyStatus = async () => {
      const key = localStorage.getItem('GEMINI_API_KEY');
      if (key && key.trim().length > 0) {
        setHasApiKey(true);
        return;
      }
      const status = await checkServerGeminiStatus();
      setHasApiKey(status.available || status.hasServerKey);
    };
    checkApiKeyStatus();

    // Register callback for when Gemini API handler needs a key
    registerKeyModalHandler(() => {
      return new Promise((resolve) => {
        setIsApiKeyModalOpen(true);
        const interval = setInterval(() => {
          const stored = localStorage.getItem('GEMINI_API_KEY');
          if (stored && stored.trim()) {
            clearInterval(interval);
            resolve(stored.trim());
          }
        }, 500);

        setTimeout(() => {
          clearInterval(interval);
          resolve(null);
        }, 30000);
      });
    });
  }, []);

  const handleKeySaved = (newKey: string) => {
    setHasApiKey(!!(newKey && newKey.trim().length > 0));
  };

  // If Maintenance Mode is enabled in config, check if developer preview bypass is active
  if (isMaintenanceActive()) {
    return <MaintenanceScreen />;
  }

  const isPreviewSession = MAINTENANCE_CONFIG.enabled && !isMaintenanceActive();
  const isFullScreenExam = previewView !== 'exam-shell' && activeTab === 'exam' && isExamActive;

  return (
    <div className={`min-h-screen flex flex-col font-sans selection:bg-blue-600 selection:text-white transition-colors duration-200 overflow-x-hidden w-full ${
      previewView === 'exam-shell' ? '' : theme === 'sepia'
        ? 'bg-[#fbf0d9] text-[#342410]'
        : theme === 'light'
        ? 'bg-[#f0f4fa] text-[#0a1636]'
        : 'bg-[#060b18] text-slate-100'
    }`}>
      {/* Navigation Header */}
      {/* Developer Preview Banner when Maintenance Mode is ON for public */}
      {isPreviewSession && (
        <div className="bg-amber-500 text-slate-950 px-4 py-2 text-xs font-semibold flex flex-wrap items-center justify-between gap-2 shadow-md sticky top-0 z-50">
          <div className="flex items-center gap-2.5">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse"></span>
            <span className="font-bold">DEVELOPER PREVIEW</span>
            <span className="hidden sm:inline text-slate-800">&bull; Public Status: &ldquo;Website Under Maintenance&rdquo;</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPreviewView(previewView === 'exam-shell' ? 'website' : 'exam-shell')}
              className="bg-blue-900 text-white hover:bg-blue-800 px-3 py-1 rounded text-xs font-bold transition flex items-center gap-1 shadow-sm"
            >
              {previewView === 'exam-shell' ? '← View Platform Homepage' : '🔍 Preview New Exam Shell (Phase 1)'}
            </button>
            <button 
              onClick={() => {
                localStorage.removeItem('ECS_PREVIEW_TOKEN');
                window.location.href = window.location.pathname + '?preview=exit';
              }}
              className="bg-slate-900 text-white hover:bg-slate-800 px-2.5 py-1 rounded text-xs transition"
            >
              Exit Preview
            </button>
          </div>
        </div>
      )}
      {previewView === 'exam-shell' ? (
        <ExamShellPreview onExitToPlatform={() => setPreviewView('website')} />
      ) : (
        <>
          {!isFullScreenExam && (
            <Navbar
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
              hasApiKey={hasApiKey}
            />
          )}

      {/* Main Container - Renders only the selected section, never simultaneously on the homepage */}
      <main className={isFullScreenExam ? 'flex-1 w-full min-h-screen' : 'flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-16'}>
        
        {/* HOMEPAGE: Landing Screen */}
        {activeTab === 'home' && (
          <div role="tabpanel" aria-label="Home">
            <HomePage 
              onSelectSection={(section) => setActiveTab(section)}
              onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
            />
          </div>
        )}

        {/* EXAM: Practice Exam Engine (Full Mock / Core / Reading / Writing) */}
        {activeTab === 'exam' && (
          <div role="tabpanel" aria-label="Practice Exam">
            <ExamSession
              onExitToPlatform={() => setActiveTab('home')}
              onExamActiveChange={setIsExamActive}
            />
          </div>
        )}

        {/* WRITING: AI Writing Lab */}
        {activeTab === 'writing' && (
          <div role="tabpanel" aria-label="Writing Lab">
            <WritingLab onBackToMain={() => setActiveTab('home')} />
          </div>
        )}

        {/* BOOKS: Books & Revision Notes Library */}
        {activeTab === 'books' && (
          <div role="tabpanel" aria-label="Books and Notes">
            <BooksHub 
              onBackToMain={() => setActiveTab('home')} 
              onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)} 
            />
          </div>
        )}

        {/* AUDIO: Audio & Visual Listening Hub */}
        {activeTab === 'audio' && (
          <div role="tabpanel" aria-label="Audio Hub">
            <AudioHub 
              onBackToMain={() => setActiveTab('home')} 
              onOpenExam={() => setActiveTab('exam')} 
            />
          </div>
        )}

        {/* FLASHCARDS: 3D Vocabulary & Collocations */}
        {activeTab === 'flashcards' && (
          <div role="tabpanel" aria-label="Flashcards">
            <Dashboard
              viewMode="flashcards"
              onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
              onBackToMain={() => setActiveTab('home')}
              onStartExam={() => setActiveTab('exam')}
              isActive={activeTab === 'flashcards'}
            />
          </div>
        )}

        {/* STATS: Diagnostic Analytics & Student Score Records */}
        {activeTab === 'stats' && (
          <div role="tabpanel" aria-label="Stats">
            <Dashboard
              viewMode="stats"
              onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
              onBackToMain={() => setActiveTab('home')}
              onStartExam={() => setActiveTab('exam')}
              isActive={activeTab === 'stats'}
            />
          </div>
        )}
      </main>

      {/* Senior Developer Footer */}
      {!isFullScreenExam && (
        <Footer 
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
          hasApiKey={hasApiKey}
        />
      )}
        </>
      )}

      {/* API Key Modal */}
      <ApiKeyModal
        isOpen={isApiKeyModalOpen}
        onClose={() => setIsApiKeyModalOpen(false)}
        onSaved={handleKeySaved}
      />
    </div>
  );
}
