import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Info,
  Layers,
  ListChecks,
  Lock,
  PenTool,
  Printer,
  Sparkles,
  Target,
  TrendingUp
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

/**
 * Official ICAP ECS Registration Form URL.
 * Leave as `null` while registration is closed ("Registration Coming Soon").
 * To activate the "Apply Now" button later, replace `null` with the official URL string, e.g.:
 * export const ECS_REGISTRATION_URL: string | null = 'https://icap.org.pk/...';
 */
export const ECS_REGISTRATION_URL: string | null = null;

interface EcsGuideSectionProps {
  onBackToMain?: () => void;
}

const assetBase = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;
const GUIDE_PDF_URL = `${assetBase}assets/ecs-exam-guide.pdf`;
const SCHEDULE_PDF_URL = `${assetBase}assets/ecs-examination-schedule-2027.pdf`;

interface ScheduleRow {
  session: string;
  examDates: string;
  formsOpen: string;
  lastDate: string;
  result: string;
}

const ECS_SCHEDULE_2027: ScheduleRow[] = [
  {
    session: 'January 2027',
    examDates: '3rd/4th week of January',
    formsOpen: '07 Dec 2026',
    lastDate: '21 Dec 2026',
    result: 'Within two weeks after the assessment'
  },
  {
    session: 'April 2027',
    examDates: '3rd/4th week of April',
    formsOpen: '08 Mar 2027',
    lastDate: '22 Mar 2027',
    result: 'Within two weeks after the assessment'
  },
  {
    session: 'July 2027',
    examDates: '3rd/4th week of July',
    formsOpen: '07 Jun 2027',
    lastDate: '21 Jun 2027',
    result: 'Within two weeks after the assessment'
  },
  {
    session: 'October 2027',
    examDates: '3rd/4th week of October',
    formsOpen: '06 Sep 2027',
    lastDate: '20 Sep 2027',
    result: 'Within two weeks after the assessment'
  }
];

export const EcsGuideSection: React.FC<EcsGuideSectionProps> = ({
  onBackToMain
}) => {
  const { theme } = useTheme();
  const [activeSectionTab, setActiveSectionTab] = useState<'guide' | 'schedule' | 'apply'>('guide');
  const [activePartTab, setActivePartTab] = useState<'part1' | 'part2' | 'part3'>('part1');

  const isLight = theme === 'light';
  const isSepia = theme === 'sepia';

  const cardSurface = isSepia
    ? 'bg-[#f4e4c1] border border-[#dec596]'
    : isLight
    ? 'bg-white border border-[#dbe4f2] shadow-sm'
    : 'bg-[#0b1533] border border-[#1a2b5c]';

  const subSurface = isSepia
    ? 'bg-[#ebd5a7]/60 border border-[#dec596]'
    : isLight
    ? 'bg-[#f6f9fe] border border-[#e2eaf6]'
    : 'bg-[#0f1d45]/80 border border-[#1f346b]';

  const headingText = isSepia
    ? 'text-[#2d1f11]'
    : isLight
    ? 'text-[#0a1636]'
    : 'text-white';

  const bodyText = isSepia
    ? 'text-[#523b24]'
    : isLight
    ? 'text-slate-600'
    : 'text-slate-300';

  const mutedText = isSepia
    ? 'text-[#735537]'
    : isLight
    ? 'text-slate-500'
    : 'text-slate-400';

  const accentBadge = isSepia
    ? 'bg-amber-900/10 text-amber-900 border-amber-800/20'
    : isLight
    ? 'bg-blue-50 text-blue-700 border-blue-200'
    : 'bg-amber-500/10 text-amber-300 border-amber-400/25';

  const handleDownloadPdf = async (url: string, filename: string) => {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('PDF fetch failed');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch {
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handlePrintPdf = (url: string) => {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobile) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    const existing = document.getElementById('ecs-pdf-print-frame');
    if (existing) existing.remove();
    const iframe = document.createElement('iframe');
    iframe.id = 'ecs-pdf-print-frame';
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.src = url;
    iframe.onload = () => {
      try {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
      } catch {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    };
    document.body.appendChild(iframe);
  };

  const primaryActionBtn = isSepia
    ? 'bg-[#2d1f11] hover:bg-[#43301c] text-[#f4e4c1] shadow-sm'
    : 'bg-[#0f2357] hover:bg-[#17347d] text-white border border-[#24479e] shadow-sm';

  const secondaryActionBtn = isSepia
    ? 'bg-[#ebd5a7] hover:bg-[#dec596] text-[#2d1f11] border border-[#c7ab75]'
    : isLight
    ? 'bg-[#f1f5fc] hover:bg-[#e3ebf8] text-[#0a1636] border border-[#cbdcf2]'
    : 'bg-[#10204a] hover:bg-[#182e66] text-slate-100 border border-[#28458f]';

  const registrationOpen = Boolean(ECS_REGISTRATION_URL && ECS_REGISTRATION_URL.trim().length > 0);

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-16">
      {/* Top Bar: Back + Smooth Section Jump Navigation */}
      <div className={`sticky top-[68px] sm:top-[84px] z-30 rounded-2xl px-4 py-3 backdrop-blur-md transition-all ${
        isSepia
          ? 'bg-[#f4e4c1]/95 border border-[#dec596] shadow-md'
          : isLight
          ? 'bg-white/95 border border-[#dbe4f2] shadow-md shadow-blue-900/5'
          : 'bg-[#081026]/95 border border-[#1a2b5c] shadow-xl'
      }`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          {onBackToMain ? (
            <button
              type="button"
              onClick={onBackToMain}
              className={`inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                isLight
                  ? 'text-slate-700 hover:bg-slate-100'
                  : isSepia
                  ? 'text-[#2d1f11] hover:bg-[#ebd5a7]'
                  : 'text-slate-200 hover:bg-[#13224d]'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </button>
          ) : (
            <span />
          )}

          <div role="tablist" aria-label="ECS Guide Sections" className="flex flex-wrap items-center gap-2">
            {[
              { id: 'guide' as const, label: 'Exam Guide', icon: BookOpen },
              { id: 'schedule' as const, label: 'Schedule', icon: Calendar },
              { id: 'apply' as const, label: 'Apply Online', icon: GraduationCap }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeSectionTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveSectionTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0f2357] text-white border border-[#24479e] shadow-sm'
                      : isLight
                      ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      : isSepia
                      ? 'bg-[#ebd5a7] text-[#2d1f11] hover:bg-[#dec596]'
                      : 'bg-[#12224f] text-slate-200 hover:bg-[#192f6b]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* =====================================================================
          SECTION 1: ECS – Exam Guide & Preparation
      ===================================================================== */}
      {activeSectionTab === 'guide' && (
      <section id="ecs-guide" role="tabpanel" aria-label="Exam Guide" className="space-y-8">
        {/* Hero Banner */}
        <div className={`relative overflow-hidden rounded-3xl p-6 sm:p-10 ${
          isSepia
            ? 'bg-[#f4e4c1] border border-[#dec596] shadow-lg'
            : isLight
            ? 'bg-gradient-to-br from-[#eaf1fb] via-[#f4f8ff] to-white border border-[#cbdcf2] shadow-lg'
            : 'bg-gradient-to-br from-[#0e1c42] via-[#09122b] to-[#060c1d] border border-[#1c3066] shadow-2xl'
        }`}>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border ${accentBadge}`}>
                <Sparkles className="w-3.5 h-3.5" />
                <span>PAPER PATTERN & PREPARATION GUIDE</span>
              </div>
              <h1 className={`text-2xl sm:text-4xl font-extrabold tracking-tight ${headingText}`}>
                ECS – Exam Guide &amp; Preparation
              </h1>
              <p className={`text-sm sm:text-base leading-relaxed ${bodyText}`}>
                Complete breakdown of the ICAP Course on English Communication Skills (ECS / HOC) examination structure,
                section timings, Aptis-based passing criteria, and a structured 4-week study plan.
              </p>

              {/* Original Exam Guide PDF Download & Print Actions */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleDownloadPdf(GUIDE_PDF_URL, 'ICAP-ECS-Exam-Guide.pdf')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${primaryActionBtn}`}
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePrintPdf(GUIDE_PDF_URL)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${secondaryActionBtn}`}
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Guide</span>
                </button>
              </div>
            </div>

            <div className={`rounded-2xl p-5 min-w-[240px] ${subSurface}`}>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-500 mb-2">
                <Clock className="w-4 h-4" />
                <span>Total Exam Time</span>
              </div>
              <div className={`text-3xl font-extrabold ${headingText}`}>1 hr 50 min</div>
              <p className={`text-xs mt-1 ${mutedText}`}>
                3 Sections • Grammar &amp; Vocabulary, Reading, Writing
              </p>
            </div>
          </div>

          {/* 3-Part Time Allocation Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <div className={`rounded-2xl p-4 ${subSurface}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-500">Part 1</span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${accentBadge}`}>25 min</span>
              </div>
              <h2 className={`text-base sm:text-lg font-bold mt-1.5 ${headingText}`}>Grammar &amp; Vocabulary</h2>
              <p className={`text-xs mt-1 ${mutedText}`}>~50 questions total (25 Grammar MCQs + 5 Vocab tasks / 25 items)</p>
            </div>

            <div className={`rounded-2xl p-4 ${subSurface}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-500">Part 2</span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${accentBadge}`}>35 min</span>
              </div>
              <h2 className={`text-base sm:text-lg font-bold mt-1.5 ${headingText}`}>Reading</h2>
              <p className={`text-xs mt-1 ${mutedText}`}>4 parts: Sentence Comprehension, Text Cohesion, Opinion Matching, Long Text</p>
            </div>

            <div className={`rounded-2xl p-4 ${subSurface}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-500">Part 3</span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${accentBadge}`}>50 min</span>
              </div>
              <h2 className={`text-base sm:text-lg font-bold mt-1.5 ${headingText}`}>Writing</h2>
              <p className={`text-xs mt-1 ${mutedText}`}>4 tasks: Word Level, Short Text, Three Responses, Formal &amp; Informal Emails</p>
            </div>
          </div>
        </div>

        {/* Interactive Section Pattern Explorer (Part 1, Part 2, Part 3) */}
        <div className={`rounded-3xl p-6 sm:p-8 ${cardSurface}`}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-200/20">
            <div>
              <h2 className={`text-xl sm:text-2xl font-bold ${headingText}`}>
                Examination Pattern &amp; Section Breakdown
              </h2>
              <p className={`text-xs sm:text-sm mt-1 ${mutedText}`}>
                Select a section below to inspect exact question counts, task types, and focus areas.
              </p>
            </div>

            <div className={`inline-flex p-1 rounded-xl ${subSurface}`}>
              {[
                { id: 'part1' as const, label: '1. Grammar & Vocab', icon: Layers },
                { id: 'part2' as const, label: '2. Reading', icon: FileText },
                { id: 'part3' as const, label: '3. Writing', icon: PenTool }
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activePartTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActivePartTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow'
                        : `${bodyText} hover:opacity-80`
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Part 1 Content */}
          {activePartTab === 'part1' && (
            <div className="pt-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className={`text-lg font-bold ${headingText}`}>Part 1 — Grammar &amp; Vocabulary</h3>
                <span className={`text-xs font-bold px-3 py-1 rounded-full border ${accentBadge}`}>
                  Time Allowed: 25 minutes
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className={`rounded-2xl p-5 space-y-3 ${subSurface}`}>
                  <div className="flex items-center justify-between">
                    <h4 className={`font-bold text-base ${headingText}`}>Grammar (25 Questions)</h4>
                    <span className={`text-xs font-semibold ${mutedText}`}>A1–A2, B1–B2 &amp; C1</span>
                  </div>
                  <ul className={`space-y-2 text-sm ${bodyText}`}>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>The majority of MCQs come from the <strong>A1–A2</strong> and <strong>B1–B2</strong> levels.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Normally only <strong>2–3 MCQs</strong> come from the <strong>C1</strong> level (comparatively more difficult).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>A large part of the grammar is material already studied at <strong>FSC level</strong>.</span>
                    </li>
                  </ul>
                </div>

                <div className={`rounded-2xl p-5 space-y-3 ${subSurface}`}>
                  <div className="flex items-center justify-between">
                    <h4 className={`font-bold text-base ${headingText}`}>Vocabulary (5 Tasks, 25 Questions)</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Word Matching',
                      'Word Definition',
                      'Word Usage',
                      'Word Pairs / Combinations',
                      'Sentence Completion'
                    ].map((type) => (
                      <span
                        key={type}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg border ${accentBadge}`}
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                  <p className={`text-sm pt-1 ${bodyText}`}>
                    Prepare more than word meanings: learn the <strong>correct usage and combinations</strong> of words as well.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Part 2 Content */}
          {activePartTab === 'part2' && (
            <div className="pt-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className={`text-lg font-bold ${headingText}`}>Part 2 — Reading (Four Parts)</h3>
                <span className={`text-xs font-bold px-3 py-1 rounded-full border ${accentBadge}`}>
                  Time Allowed: 35 minutes
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    num: '1',
                    title: 'Sentence Comprehension',
                    bullets: [
                      'You are given 5 sentences.',
                      'Each sentence has one word missing.',
                      'Select the appropriate word from 3 options.'
                    ],
                    focus: 'Understand the meaning and context of the sentence.'
                  },
                  {
                    num: '2',
                    title: 'Text Cohesion',
                    bullets: [
                      '2 questions, each with 6 sentences in the wrong order.',
                      'The first sentence is already identified.',
                      'Arrange the remaining sentences in the correct sequence (only one correct solution).'
                    ],
                    focus: 'Logical connection and sequence between sentences.'
                  },
                  {
                    num: '3',
                    title: 'Opinion Matching',
                    bullets: [
                      '4 short paragraphs, each showing a different person’s opinion.',
                      'You are given 7 statements.',
                      'Decide which statement matches which person’s opinion.'
                    ],
                    focus: 'Read the paragraphs carefully.'
                  },
                  {
                    num: '4',
                    title: 'Long Text Comprehension',
                    bullets: [
                      '7 paragraphs on the same topic.',
                      '8 headings are given; 1 heading is extra and does not suit any paragraph.',
                      'Select the appropriate heading for each paragraph.'
                    ],
                    focus: 'Identify the main idea of each paragraph.'
                  }
                ].map((part) => (
                  <div key={part.num} className={`rounded-2xl p-5 space-y-3 ${subSurface}`}>
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-lg bg-amber-500 text-slate-950 font-extrabold text-sm flex items-center justify-center">
                        {part.num}
                      </span>
                      <h4 className={`font-bold text-base ${headingText}`}>{part.title}</h4>
                    </div>
                    <ul className={`space-y-1.5 text-sm ${bodyText}`}>
                      {part.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span className="text-amber-500 font-bold">•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <p className={`text-xs font-semibold pt-1 ${mutedText}`}>
                      Focus: {part.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Part 3 Content */}
          {activePartTab === 'part3' && (
            <div className="pt-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className={`text-lg font-bold ${headingText}`}>Part 3 — Writing (Four Parts)</h3>
                <span className={`text-xs font-bold px-3 py-1 rounded-full border ${accentBadge}`}>
                  Time Allowed: 50 minutes
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    title: '1. Word Level Writing',
                    time: 'Up to 3 min',
                    desc: 'Give short replies to 5 messages from members of a club, course or activity. Respond directly to each message; no long paragraphs needed.'
                  },
                  {
                    title: '2. Short Text Writing',
                    time: 'Up to 7 min',
                    desc: 'Write a short text of about 20–30 words for a given situation. Keep your answer relevant and use correct grammar, spelling and punctuation.'
                  },
                  {
                    title: '3. Three Written Responses to Questions',
                    time: 'Up to 10 min',
                    desc: 'Answer 3 different questions (30–40 words each), often in an online or social-network context. Give a clear answer to each question and stay on topic.'
                  },
                  {
                    title: '4. Formal & Informal Writing (Emails)',
                    time: 'About 30 min',
                    desc: 'Write both a formal email and an informal email within their respective word limits.'
                  }
                ].map((task) => (
                  <div key={task.title} className={`rounded-2xl p-5 space-y-2 ${subSurface}`}>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className={`font-bold text-base ${headingText}`}>{task.title}</h4>
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${accentBadge}`}>
                        {task.time}
                      </span>
                    </div>
                    <p className={`text-sm leading-relaxed ${bodyText}`}>{task.desc}</p>
                  </div>
                ))}
              </div>

              {/* Task 4 Email Limits */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className={`rounded-2xl p-5 border-l-4 border-l-amber-500 ${subSurface}`}>
                  <div className="flex items-center justify-between">
                    <h4 className={`font-bold text-base ${headingText}`}>Formal Email</h4>
                    <span className="text-sm font-extrabold text-amber-500">120–150 words</span>
                  </div>
                  <ul className={`mt-3 space-y-1.5 text-sm ${bodyText}`}>
                    <li>• Complete your writing within the word limit.</li>
                    <li>• Communicate your main concern or message clearly.</li>
                    <li>• <strong>Do not use contractions.</strong></li>
                    <li>• Tone should be professional and clear.</li>
                  </ul>
                </div>

                <div className={`rounded-2xl p-5 border-l-4 border-l-emerald-500 ${subSurface}`}>
                  <div className="flex items-center justify-between">
                    <h4 className={`font-bold text-base ${headingText}`}>Informal Email</h4>
                    <span className="text-sm font-extrabold text-emerald-500">40–50 words</span>
                  </div>
                  <ul className={`mt-3 space-y-1.5 text-sm ${bodyText}`}>
                    <li>• Do not exceed the word limit.</li>
                    <li>• Keep your writing short, clear and relevant.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Passing Criteria & Marks Distribution */}
        <div className={`rounded-3xl p-6 sm:p-8 space-y-6 ${cardSurface}`}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-500 mb-1">
                <Award className="w-4 h-4" />
                <span>Passing Criteria &amp; Marks Distribution</span>
              </div>
              <h2 className={`text-xl sm:text-2xl font-bold ${headingText}`}>
                How the ECS Assessment Is Passed
              </h2>
              <p className={`text-xs sm:text-sm mt-1 ${mutedText}`}>
                Based on the CA Journey guide to the Aptis report and official ICAP ECS criteria.
              </p>
            </div>
          </div>

          {/* What your report shows */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200/15">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className={subSurface}>
                  <th className={`p-3.5 font-bold ${headingText}`}>Component</th>
                  <th className={`p-3.5 font-bold ${headingText}`}>Report Shows</th>
                  <th className={`p-3.5 font-bold ${headingText}`}>B2 Starts At</th>
                </tr>
              </thead>
              <tbody className={bodyText}>
                <tr className="border-t border-slate-200/10">
                  <td className={`p-3.5 font-semibold ${headingText}`}>Reading</td>
                  <td className="p-3.5">Score out of 50 and a CEFR grade</td>
                  <td className="p-3.5 font-bold text-emerald-500">38 / 50</td>
                </tr>
                <tr className="border-t border-slate-200/10">
                  <td className={`p-3.5 font-semibold ${headingText}`}>Writing</td>
                  <td className="p-3.5">Score out of 50 and a CEFR grade</td>
                  <td className="p-3.5 font-bold text-emerald-500">40 / 50</td>
                </tr>
                <tr className="border-t border-slate-200/10">
                  <td className={`p-3.5 font-semibold ${headingText}`}>Grammar &amp; Vocabulary (Core)</td>
                  <td className="p-3.5">Score out of 50 only; no separate CEFR grade</td>
                  <td className={`p-3.5 ${mutedText}`}>No grade</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className={`text-xs flex items-start gap-2 ${mutedText}`}>
            <Info className="w-4 h-4 shrink-0 text-amber-500 mt-0.5" />
            <span>
              The ICAP ECS result card shows only <strong>PASS</strong> or <strong>FAIL</strong>. The benchmarks differ, so Reading 38 and Writing 38 are not the same level.
            </span>
          </p>

          {/* Two ways to pass */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className={`rounded-2xl p-5 space-y-2.5 ${subSurface}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-500">Route 1</div>
              <h3 className={`text-lg font-bold ${headingText}`}>Both Skills B2 or Higher</h3>
              <ul className={`space-y-1.5 text-sm ${bodyText}`}>
                <li>• Reading grade <strong>B2 or higher</strong> and Writing grade <strong>B2 or higher</strong>.</li>
                <li>• Result: <strong className="text-emerald-500">PASS</strong>. No average is needed.</li>
              </ul>
            </div>

            <div className={`rounded-2xl p-5 space-y-2.5 ${subSurface}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-500">Route 2</div>
              <h3 className={`text-lg font-bold ${headingText}`}>One Skill B2+ and the Other B1</h3>
              <ul className={`space-y-1.5 text-sm ${bodyText}`}>
                <li>• Average = <code>(Reading + Writing + Grammar &amp; Vocabulary) ÷ 3</code>.</li>
                <li>• If <strong>Reading is B1</strong>, the average must be <strong>38 or more</strong> (Total ≥ <strong>114 / 150</strong>).</li>
                <li>• If <strong>Writing is B1</strong>, the average must be <strong>40 or more</strong> (Total ≥ <strong>120 / 150</strong>).</li>
              </ul>
            </div>
          </div>

          {/* Worked Example */}
          <div className={`rounded-2xl p-4 sm:p-5 border-l-4 border-l-blue-500 ${subSurface}`}>
            <h4 className={`font-bold text-sm ${headingText}`}>Worked Passing Example (Route 2)</h4>
            <p className={`text-xs sm:text-sm mt-1 ${bodyText}`}>
              Reading <strong>30 (B1)</strong>, Writing <strong>46 (B2)</strong>, Grammar &amp; Vocabulary <strong>44</strong> →
              Average = <code>(30 + 46 + 44) ÷ 3 = 40</code>. Since Reading is B1, 38 is needed. 40 is above 38, so the result is <strong className="text-emerald-500">PASS</strong>.
            </p>
          </div>
        </div>

        {/* Preparation Strategy & 4-Week Study Plan */}
        <div className={`rounded-3xl p-6 sm:p-8 space-y-6 ${cardSurface}`}>
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-500 mb-1">
              <Target className="w-4 h-4" />
              <span>Preparation Guidelines</span>
            </div>
            <h2 className={`text-xl sm:text-2xl font-bold ${headingText}`}>
              How to Prepare &amp; 4-Week Study Plan
            </h2>
          </div>

          {/* Section-by-Section Preparation Tips */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                part: 'Grammar',
                tip: 'Revise FSC-level grammar first; most questions are A1–B2 (C1 has only 2–3). Solve timed sets of 25 MCQs and note the rule behind every mistake.'
              },
              {
                part: 'Vocabulary',
                tip: 'Learn words in sentences and word pairs, not just meanings. Practise all five task types. Learn 15–20 new words daily and revise old ones.'
              },
              {
                part: 'Reading',
                tip: 'Read the whole sentence before checking options. In Text Cohesion follow pronouns and linking words. In Opinion Matching match meanings, not words. In Long Text find each paragraph’s main idea.'
              },
              {
                part: 'Writing',
                tip: 'Answer directly and stay on topic. Respect word limits (20–30, 30–40 each, 40–50 informal, 120–150 formal). No contractions in the formal email. Always proofread.'
              }
            ].map((item) => (
              <div key={item.part} className={`rounded-2xl p-4 sm:p-5 ${subSurface}`}>
                <h3 className={`font-bold text-base ${headingText}`}>{item.part}</h3>
                <p className={`text-sm mt-1.5 leading-relaxed ${bodyText}`}>{item.tip}</p>
              </div>
            ))}
          </div>

          {/* 4-Week Plan */}
          <div>
            <h3 className={`font-bold text-base mb-3 flex items-center gap-2 ${headingText}`}>
              <TrendingUp className="w-4 h-4 text-amber-500" />
              <span>4-Week Study Plan</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { week: 'Week 1', focus: 'Grammar (A1–B2) and daily vocabulary' },
                { week: 'Week 2', focus: 'Reading: all four parts' },
                { week: 'Week 3', focus: 'Writing: all tasks, plus grammar revision' },
                { week: 'Week 4', focus: 'Full timed mock tests, then review every mistake' }
              ].map((w) => (
                <div key={w.week} className={`rounded-2xl p-4 ${subSurface}`}>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-500">{w.week}</span>
                  <p className={`text-sm font-medium mt-1 ${bodyText}`}>{w.focus}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Practice & Exam Day Instructions */}
          <div className={`rounded-2xl p-5 ${subSurface}`}>
            <h3 className={`font-bold text-base mb-2.5 flex items-center gap-2 ${headingText}`}>
              <ListChecks className="w-4 h-4 text-emerald-500" />
              <span>Practice &amp; Exam Day Guidelines</span>
            </h3>
            <ul className={`space-y-2 text-sm ${bodyText}`}>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Practise a little every day, then study a topic and take a timed practice test on it.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Keep an <strong>error log</strong> of mistakes and revise it every weekend.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>In the exam, answer every question, watch the clock for each part, and keep a few minutes to proofread.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
      )}

      {/* =====================================================================
          SECTION 2: ECS Examination Schedule (2027)
      ===================================================================== */}
      {activeSectionTab === 'schedule' && (
      <section id="ecs-schedule" role="tabpanel" aria-label="Schedule" className={`rounded-3xl p-6 sm:p-8 space-y-6 ${cardSurface}`}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border mb-2 ${accentBadge}`}>
              <Calendar className="w-3.5 h-3.5" />
              <span>COURSE ON ENGLISH COMMUNICATION SKILLS (HOC) | 2027</span>
            </div>
            <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${headingText}`}>
              ECS Examination Schedule
            </h2>
            <p className={`text-xs sm:text-sm mt-1 ${mutedText}`}>
              Upcoming 2027 assessment sessions, examination windows, form opening dates, and submission deadlines.
            </p>
          </div>

          {/* Original Schedule PDF Download & Print Actions */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleDownloadPdf(SCHEDULE_PDF_URL, 'ICAP-ECS-Examination-Schedule-2027.pdf')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${primaryActionBtn}`}
            >
              <Download className="w-4 h-4" />
              <span>Download Schedule PDF</span>
            </button>
            <button
              type="button"
              onClick={() => handlePrintPdf(SCHEDULE_PDF_URL)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${secondaryActionBtn}`}
            >
              <Printer className="w-4 h-4" />
              <span>Print Schedule</span>
            </button>
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200/15">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className={subSurface}>
                <th className={`p-4 font-bold ${headingText}`}>Session</th>
                <th className={`p-4 font-bold ${headingText}`}>Examination Dates</th>
                <th className={`p-4 font-bold ${headingText}`}>Forms Open</th>
                <th className={`p-4 font-bold ${headingText}`}>Last Date for Forms</th>
                <th className={`p-4 font-bold ${headingText}`}>Result</th>
              </tr>
            </thead>
            <tbody className={bodyText}>
              {ECS_SCHEDULE_2027.map((row) => (
                <tr key={row.session} className="border-t border-slate-200/10 hover:bg-amber-500/5 transition-colors">
                  <td className={`p-4 font-bold ${headingText}`}>{row.session}</td>
                  <td className="p-4">{row.examDates}</td>
                  <td className="p-4 font-semibold text-emerald-500">{row.formsOpen}</td>
                  <td className="p-4 font-semibold text-amber-500">{row.lastDate}</td>
                  <td className="p-4">{row.result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Timeline View */}
        <div className="md:hidden space-y-4">
          {ECS_SCHEDULE_2027.map((row) => (
            <div key={row.session} className={`rounded-2xl p-4 space-y-2.5 border-l-4 border-l-amber-500 ${subSurface}`}>
              <div className="flex items-center justify-between">
                <h3 className={`font-extrabold text-base ${headingText}`}>{row.session}</h3>
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${accentBadge}`}>
                  {row.examDates}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                <div>
                  <span className={`block ${mutedText}`}>Forms Open</span>
                  <span className="font-bold text-emerald-500">{row.formsOpen}</span>
                </div>
                <div>
                  <span className={`block ${mutedText}`}>Last Date for Forms</span>
                  <span className="font-bold text-amber-500">{row.lastDate}</span>
                </div>
              </div>
              <div className={`text-xs pt-1 border-t border-slate-200/10 ${bodyText}`}>
                <span className={`font-semibold ${mutedText}`}>Result: </span>
                {row.result}
              </div>
            </div>
          ))}
        </div>

        <div className={`rounded-xl p-3.5 text-xs space-y-1 ${subSurface} ${mutedText}`}>
          <p>All dates are tentative and may change due to unforeseen circumstances beyond ICAP’s control.</p>
          <p className="font-semibold">Source: ICAP HOC &amp; Integrated Modules Schedule for 2027</p>
        </div>
      </section>
      )}

      {/* =====================================================================
          SECTION 3: Apply for ECS Examination
      ===================================================================== */}
      {activeSectionTab === 'apply' && (
      <section id="ecs-apply" role="tabpanel" aria-label="Apply Online" className={`rounded-3xl p-6 sm:p-10 ${
        isSepia
          ? 'bg-[#f4e4c1] border border-[#dec596] shadow-lg'
          : isLight
          ? 'bg-gradient-to-br from-[#f2f7ff] to-white border border-[#cbdcf2] shadow-lg'
          : 'bg-gradient-to-br from-[#0e1c42] to-[#081026] border border-[#1d3269] shadow-2xl'
      }`}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border ${
              registrationOpen
                ? 'bg-emerald-500/15 text-emerald-400 border-emerald-400/30'
                : accentBadge
            }`}>
              {registrationOpen ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Registrations Open</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  <span>Registration Coming Soon</span>
                </>
              )}
            </div>

            <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${headingText}`}>
              Apply for ECS Examination
            </h2>

            <p className={`text-sm sm:text-base leading-relaxed ${bodyText}`}>
              Ready to appear in the ICAP English Communication Skills (ECS) Examination? Apply online through the official registration form when registrations open.
            </p>
          </div>

          <div className="shrink-0 flex flex-col items-start md:items-end gap-2">
            {registrationOpen ? (
              <a
                href={ECS_REGISTRATION_URL!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 hover:from-amber-400 hover:to-amber-500 shadow-lg transition-all"
              >
                <span>Apply Now</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                aria-disabled="true"
                title="Registration Coming Soon"
                className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold cursor-not-allowed opacity-60 ${
                  isLight
                    ? 'bg-slate-200 text-slate-600 border border-slate-300'
                    : isSepia
                    ? 'bg-[#dec596] text-[#523b24] border border-[#c7ab75]'
                    : 'bg-slate-800 text-slate-400 border border-slate-700'
                }`}
              >
                <Lock className="w-4 h-4" />
                <span>Apply Now</span>
              </button>
            )}
            <span className={`text-xs ${mutedText}`}>
              {registrationOpen
                ? 'Opens official ICAP registration portal'
                : 'Official link will be activated when forms open'}
            </span>
          </div>
        </div>
      </section>
      )}
    </div>
  );
};
