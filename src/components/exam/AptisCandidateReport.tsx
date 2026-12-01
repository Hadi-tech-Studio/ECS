import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Printer,
  Download,
  ChevronDown,
  ChevronUp,
  FileText,
  Calculator
} from 'lucide-react';
import { generateAptisReportPdfBytes } from '../../lib/aptisReportPdf';

export type CefrLevel = 'A0' | 'A1' | 'A2' | 'B1' | 'B2' | 'C';

export const CEFR_ORDER: CefrLevel[] = ['A0', 'A1', 'A2', 'B1', 'B2', 'C'];

export function computeReadingCefr(score50: number): CefrLevel {
  if (score50 >= 46) return 'C';
  if (score50 >= 38) return 'B2';
  if (score50 >= 26) return 'B1';
  if (score50 >= 16) return 'A2';
  if (score50 >= 6) return 'A1';
  return 'A0';
}

export function computeWritingCefr(score50: number): CefrLevel {
  if (score50 >= 48) return 'C';
  if (score50 >= 40) return 'B2';
  if (score50 >= 26) return 'B1';
  if (score50 >= 16) return 'A2';
  if (score50 >= 6) return 'A1';
  return 'A0';
}

export function isB2OrHigher(grade: CefrLevel): boolean {
  return grade === 'B2' || grade === 'C';
}

export interface IcapPassingEvaluation {
  passed: boolean;
  route: 'direct' | 'alternative' | 'none';
  routeTitle: string;
  explanation: string;
  b1Skill?: 'Reading' | 'Writing';
  requiredAverage?: number;
  calculatedAverage?: number;
  totalOfThree?: number;
  averageMet?: boolean;
}

export function evaluateIcapEcsPassing(
  readingScore: number,
  readingGrade: CefrLevel,
  writingScore: number,
  writingGrade: CefrLevel,
  coreScore: number
): IcapPassingEvaluation {
  const readingB2Plus = isB2OrHigher(readingGrade);
  const writingB2Plus = isB2OrHigher(writingGrade);

  // Route 1: Both Reading and Writing are B2 or higher (B2 / C)
  if (readingB2Plus && writingB2Plus) {
    return {
      passed: true,
      route: 'direct',
      routeTitle: 'Route 1 — Direct B2+ Route',
      explanation: `Both Reading (${readingGrade}) and Writing (${writingGrade}) achieved B2 or higher. Direct passing criteria met without requiring the 3-component average formula.`
    };
  }

  // Route 2: One skill is B2 or higher and the other skill is B1
  if ((readingB2Plus && writingGrade === 'B1') || (writingB2Plus && readingGrade === 'B1')) {
    const b1Skill: 'Reading' | 'Writing' = readingGrade === 'B1' ? 'Reading' : 'Writing';
    const requiredAverage = b1Skill === 'Reading' ? 38 : 40;
    const totalOfThree = readingScore + writingScore + coreScore;
    const calculatedAverage = Number((totalOfThree / 3).toFixed(2));
    const averageMet = calculatedAverage >= requiredAverage;

    return {
      passed: averageMet,
      route: 'alternative',
      routeTitle: 'Route 2 — Alternative Route (One B2+ & One B1)',
      b1Skill,
      requiredAverage,
      calculatedAverage,
      totalOfThree,
      averageMet,
      explanation: averageMet
        ? `${b1Skill} is B1 while the other skill is B2 or higher. Your 3-component average (${calculatedAverage}) meets the required ${b1Skill} B2 benchmark of ${requiredAverage}.`
        : `${b1Skill} is B1 while the other skill is B2 or higher, but your 3-component average (${calculatedAverage}) is below the required ${b1Skill} B2 benchmark of ${requiredAverage}.`
    };
  }

  // Neither Route 1 nor Route 2 is met
  return {
    passed: false,
    route: 'none',
    routeTitle: 'Passing Criteria Not Met',
    explanation:
      'To pass ICAP ECS, either both Reading and Writing must be B2 or higher (Route 1), or one must be B2+ and the other B1 with the required 3-component average (Route 2).'
  };
}

const READING_DESCRIPTORS: { level: CefrLevel; text: string }[] = [
  { level: 'A0', text: 'Not enough to allow for any meaningful inferences about the candidate’s ability.' },
  { level: 'A1', text: 'Can understand very short, simple texts a single phrase at a time, picking up familiar names, words and basic phrases and rereading as required.' },
  { level: 'A2', text: 'Can understand short, simple texts on familiar matters of a concrete type which consist of high frequency everyday or job-related language.' },
  { level: 'B1', text: 'Can read straightforward factual texts on subjects related to his/her field and interest with a satisfactory level of comprehension.' },
  { level: 'B2', text: 'Can read with a large degree of independence, adapting style and speed of reading to different texts and purposes, and using appropriate reference sources selectively.' },
  { level: 'C', text: 'Can understand and interpret critically virtually all forms of the written language.' }
];

const WRITING_DESCRIPTORS: { level: CefrLevel; text: string }[] = [
  { level: 'A0', text: 'Not enough to allow for any meaningful inferences about the candidate’s ability.' },
  { level: 'A1', text: 'Can write simple isolated phrases and sentences.' },
  { level: 'A2', text: 'Can write a series of simple phrases and sentences linked with simple connectors like ‘and’, ‘but’ and ‘because’.' },
  { level: 'B1', text: 'Can write straightforward connected texts on a range of familiar subjects within his field of interest, by linking a series of shorter discrete elements into a linear sequence.' },
  { level: 'B2', text: 'Can write clear, detailed texts on a variety of subjects related to his/her field of interest and shows an ability to use different registers within written texts.' },
  { level: 'C', text: 'Can write clear, smoothly flowing, complex texts in an appropriate and effective style and a logical structure which helps the reader to find significant points.' }
];

export interface AptisCandidateReportProps {
  testNumber: number;
  timeSpentFormatted: string;
  readingScore: number;
  readingRaw: number;
  readingRawMax: number;
  writingScore: number;
  coreScore: number;
  grammarCorrect: number;
  grammarTotal: number;
  vocabCorrect: number;
  vocabTotal: number;
}

export const AptisCandidateReport: React.FC<AptisCandidateReportProps> = ({
  testNumber,
  timeSpentFormatted,
  readingScore,
  readingRaw,
  readingRawMax,
  writingScore,
  coreScore,
  grammarCorrect,
  grammarTotal,
  vocabCorrect,
  vocabTotal
}) => {
  const [showDescriptors, setShowDescriptors] = useState(true);

  const readingGrade = computeReadingCefr(readingScore);
  const writingGrade = computeWritingCefr(writingScore);
  const finalScaleScore = readingScore + writingScore; // /100 as per PDF 2
  const evaluation = evaluateIcapEcsPassing(
    readingScore,
    readingGrade,
    writingScore,
    writingGrade,
    coreScore
  );

  const today = new Date();
  const formattedDate = `${String(today.getDate()).padStart(2, '0')}.${String(today.getMonth() + 1).padStart(2, '0')}.${today.getFullYear()}`;
  const enrolmentId = `Aptis~ECS${String(testNumber).padStart(3, '0')}`;
  const idNumber = `ECS-MOCK-${String(testNumber).padStart(3, '0')}`;
  const totalOfThree = readingScore + writingScore + coreScore;
  const averageOfThree = Number((totalOfThree / 3).toFixed(2));

  const handleDownloadPdf = () => {
    const bytes = generateAptisReportPdfBytes({
      candidateName: 'GUEST CANDIDATE',
      testDate: formattedDate,
      enrolmentId,
      organisation: 'The Institute of Chartered Accountants of Pakistan - ICAP',
      testPackage: 'Aptis General',
      idType: 'Student ID',
      idNumber,
      readingScore,
      readingGrade,
      readingRaw,
      readingRawMax,
      writingScore,
      writingGrade,
      coreScore,
      grammarCorrect,
      grammarTotal,
      vocabCorrect,
      vocabTotal,
      finalScaleScore,
      evaluation,
      readingDescriptors: READING_DESCRIPTORS,
      writingDescriptors: WRITING_DESCRIPTORS
    });
    const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CA_Journey_Aptis_Report_Test_${String(testNumber).padStart(3, '0')}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  // Bar height percentage for CEFR levels A0..C (6 levels evenly spaced on chart)
  const levelStepPercent: Record<CefrLevel, number> = {
    A0: 16.66,
    A1: 33.33,
    A2: 50,
    B1: 66.66,
    B2: 83.33,
    C: 100
  };

  return (
    <div className="space-y-6">
      {/* PAGE 1: APTIS-STYLE CANDIDATE REPORT */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5 sm:p-8 print:shadow-none print:border-slate-300">
        {/* Top Brand & Title Row */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="grid grid-cols-2 gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1e2d6b] dark:bg-blue-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#1e2d6b] dark:bg-blue-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#1e2d6b] dark:bg-blue-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#1e2d6b] dark:bg-blue-400" />
              </div>
              <div className="leading-tight font-extrabold text-sm tracking-wide text-[#1e2d6b] dark:text-blue-300">
                CA JOURNEY
                <div className="text-[11px] font-semibold tracking-normal text-slate-500 dark:text-slate-400">
                  ICAP ECS Practice Assessment
                </div>
              </div>
            </div>

            <div className="text-2xl sm:text-3xl font-bold text-[#e11d48] leading-none">
              Aptis
            </div>
            <div className="w-10 h-0.5 bg-[#e11d48] my-2" />
            <h1 className="text-3xl sm:text-4xl font-bold text-[#4ead4e] tracking-tight">
              Candidate report
            </h1>
          </div>

          <div className="flex flex-col items-end gap-2">
            {/* Deterministic Verification QR Block (matches PDF 2 top-right) */}
            <div className="hidden sm:flex items-center gap-3">
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border-2 font-extrabold text-sm ${
                  evaluation.passed
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                    : 'border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300'
                }`}
              >
                {evaluation.passed ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                <span>ICAP ECS: {evaluation.passed ? 'PASS' : 'FAIL'}</span>
              </div>
              <svg
                width="56"
                height="56"
                viewBox="0 0 21 21"
                className="border border-slate-300 dark:border-slate-700 bg-white p-1 rounded"
                aria-label="Verification QR"
              >
                <rect x="1" y="1" width="5" height="5" fill="#0f172a" />
                <rect x="2" y="2" width="3" height="3" fill="#fff" />
                <rect x="3" y="3" width="1" height="1" fill="#0f172a" />
                <rect x="15" y="1" width="5" height="5" fill="#0f172a" />
                <rect x="16" y="2" width="3" height="3" fill="#fff" />
                <rect x="17" y="3" width="1" height="1" fill="#0f172a" />
                <rect x="1" y="15" width="5" height="5" fill="#0f172a" />
                <rect x="2" y="16" width="3" height="3" fill="#fff" />
                <rect x="3" y="17" width="1" height="1" fill="#0f172a" />
                <rect x="8" y="2" width="2" height="2" fill="#0f172a" />
                <rect x="11" y="4" width="2" height="2" fill="#0f172a" />
                <rect x="8" y="8" width="4" height="4" fill="#0f172a" />
                <rect x="14" y="9" width="2" height="2" fill="#0f172a" />
                <rect x="9" y="14" width="3" height="2" fill="#0f172a" />
                <rect x="14" y="15" width="4" height="4" fill="#0f172a" />
                <rect x="15" y="16" width="2" height="2" fill="#fff" />
              </svg>
            </div>

            <div
              className={`sm:hidden inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border-2 font-extrabold text-sm ${
                evaluation.passed
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300'
              }`}
            >
              {evaluation.passed ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
              <span>ICAP ECS: {evaluation.passed ? 'PASS' : 'FAIL'}</span>
            </div>

            <div className="print:hidden flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadPdf}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#1e3a8a] hover:bg-blue-900 text-white text-xs font-semibold transition-colors shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save PDF</span>
              </button>
            </div>
          </div>
        </div>

        {/* Candidate Metadata Grid (matches PDF 2) */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-4 text-sm">
          <div>
            <div className="font-bold text-slate-900 dark:text-white pb-1 border-b border-slate-300 dark:border-slate-700">
              GUEST CANDIDATE
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Candidate name</div>
          </div>

          <div>
            <div className="font-bold text-slate-900 dark:text-white pb-1 border-b border-slate-300 dark:border-slate-700">
              {formattedDate}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Test date &bull; Duration: {timeSpentFormatted}
            </div>
          </div>

          <div>
            <div className="font-bold text-slate-900 dark:text-white pb-1 border-b border-slate-300 dark:border-slate-700">
              {enrolmentId}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Enrolment ID</div>
          </div>

          <div>
            <div className="font-bold text-slate-900 dark:text-white pb-1 border-b border-slate-300 dark:border-slate-700">
              The Institute of Chartered Accountants of Pakistan - ICAP
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Organisation</div>
          </div>

          <div>
            <div className="font-bold text-slate-900 dark:text-white pb-1 border-b border-slate-300 dark:border-slate-700">
              Aptis General
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Test package</div>
          </div>

          <div className="space-y-3">
            <div>
              <div className="font-bold text-slate-900 dark:text-white pb-1 border-b border-slate-300 dark:border-slate-700">
                Student ID
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">ID type</div>
            </div>
            <div>
              <div className="font-bold text-slate-900 dark:text-white pb-1 border-b border-slate-300 dark:border-slate-700">
                {idNumber}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">ID number</div>
            </div>
          </div>
        </div>

        {/* Green-Bordered Aptis Scale Score & CEFR Skill Profile Box */}
        <div className="mt-7 rounded-2xl border-2 border-[#4ead4e] p-5 sm:p-7 bg-white dark:bg-slate-950/40">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Left: Scale score Table */}
            <div>
              <h2 className="text-lg font-bold text-[#4ead4e] mb-3">Scale score</h2>
              <div className="w-full text-sm">
                <div className="flex items-center justify-between py-2 border-b border-slate-300 dark:border-slate-700 font-bold text-slate-900 dark:text-white">
                  <span>Skill name</span>
                  <span>Skill score</span>
                </div>

                <div className="flex items-center justify-between py-2.5 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <span className="font-medium text-slate-800 dark:text-slate-200">Reading</span>
                    <span className="ml-2 text-xs text-slate-400">
                      (Raw {readingRaw}/{readingRawMax})
                    </span>
                  </div>
                  <span className="font-semibold text-slate-900 dark:text-white">{readingScore}/50</span>
                </div>

                <div className="flex items-center justify-between py-2.5 border-b border-slate-200 dark:border-slate-800">
                  <span className="font-medium text-slate-800 dark:text-slate-200">Writing</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{writingScore}/50</span>
                </div>

                <div className="flex items-center justify-between py-2.5 border-b border-slate-200 dark:border-slate-800">
                  <span className="font-medium text-slate-800 dark:text-slate-200">Final Scale Score</span>
                  <span className="font-bold text-slate-900 dark:text-white">{finalScaleScore}/100</span>
                </div>

                <div className="flex items-center justify-between py-2.5 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      Grammar and Vocabulary
                    </span>
                    <span className="ml-2 text-xs text-slate-400">
                      (G: {grammarCorrect}/{grammarTotal}, V: {vocabCorrect}/{vocabTotal})
                    </span>
                  </div>
                  <span className="font-semibold text-slate-900 dark:text-white">{coreScore}/50</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-3">
                Grammar &amp; Vocabulary is reported as a Core Component score (/50) with no separate CEFR grade.
              </p>
            </div>

            {/* Right: CEFR skill profile Vertical Bar Chart */}
            <div>
              <h2 className="text-lg font-bold text-[#4ead4e] mb-3">CEFR skill profile</h2>
              <div className="text-xs font-bold text-slate-900 dark:text-white mb-2">CEFR grade</div>

              <div className="relative pl-8 pr-2 pt-4">
                {/* Horizontal gridlines A0..C (from top C down to bottom A0) */}
                <div className="relative h-48 flex flex-col justify-between">
                  {(['C', 'B2', 'B1', 'A2', 'A1', 'A0'] as CefrLevel[]).map((lvl) => (
                    <div key={lvl} className="relative flex items-center h-0">
                      <span className="absolute -left-8 text-xs font-semibold text-slate-700 dark:text-slate-300 w-6">
                        {lvl}
                      </span>
                      <div className="w-full border-b border-slate-300 dark:border-slate-700" />
                    </div>
                  ))}

                  {/* Vertical Bars for Reading & Writing */}
                  <div className="absolute inset-0 flex items-end justify-center gap-12 sm:gap-16 px-6 pointer-events-none">
                    {[
                      { name: 'Reading', grade: readingGrade },
                      { name: 'Writing', grade: writingGrade }
                    ].map((skill) => {
                      const heightPct = levelStepPercent[skill.grade];
                      return (
                        <div key={skill.name} className="relative flex flex-col items-center h-full justify-end w-12 sm:w-14">
                          <span className="text-xs font-bold text-slate-900 dark:text-white mb-1">
                            {skill.grade}
                          </span>
                          <div
                            className="w-full bg-[#d90429] transition-all duration-500 rounded-t-[2px]"
                            style={{ height: `${heightPct}%` }}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* X-axis Labels */}
                <div className="flex items-center justify-center gap-12 sm:gap-16 px-6 pt-2 border-t border-slate-400 dark:border-slate-600 mt-0">
                  <div className="w-12 sm:w-14 text-center text-xs font-semibold text-slate-800 dark:text-slate-200">
                    Reading
                  </div>
                  <div className="w-12 sm:w-14 text-center text-xs font-semibold text-slate-800 dark:text-slate-200">
                    Writing
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page 1 Footer matching PDF 2 */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-600 dark:text-slate-400">
            Please turn over for CEFR skill descriptors.
          </span>
          <span className="font-bold text-[#e11d48]">
            CA Journey ICAP ECS Practice Portal
          </span>
        </div>

        {/* ICAP ECS Passing Criteria & Both Routes Breakdown (from PDF 1) */}
        <div
          className={`mt-6 rounded-xl border p-5 print:break-before-page ${
            evaluation.passed
              ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
              : 'border-rose-200 bg-rose-50/70 dark:border-rose-800 dark:bg-rose-950/30'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              {evaluation.passed ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
              )}
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {evaluation.routeTitle}
              </h3>
            </div>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${
                evaluation.passed
                  ? 'bg-emerald-600 text-white'
                  : 'bg-rose-600 text-white'
              }`}
            >
              {evaluation.passed ? 'PASS' : 'FAIL'}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            {evaluation.explanation}
          </p>

          {/* Both ICAP Passing Routes Summary */}
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div
              className={`p-3.5 rounded-lg border bg-white dark:bg-slate-900 ${
                evaluation.route === 'direct'
                  ? 'border-emerald-500 ring-1 ring-emerald-500/30'
                  : 'border-slate-200 dark:border-slate-700'
              }`}
            >
              <div className="font-bold text-slate-900 dark:text-white mb-1">
                Route 1: Direct B2+ Route
              </div>
              <p className="text-slate-600 dark:text-slate-400">
                Both Reading and Writing must achieve <strong>B2 or C</strong>. Average formula is not required.
              </p>
              <div className="mt-2 font-semibold text-slate-800 dark:text-slate-200">
                Your Grades: Reading <strong>{readingGrade}</strong> &bull; Writing <strong>{writingGrade}</strong>{' '}
                <span className={evaluation.route === 'direct' ? 'text-emerald-600' : 'text-slate-400'}>
                  ({evaluation.route === 'direct' ? 'Met' : 'Not met'})
                </span>
              </div>
            </div>

            <div
              className={`p-3.5 rounded-lg border bg-white dark:bg-slate-900 ${
                evaluation.route === 'alternative'
                  ? evaluation.passed
                    ? 'border-emerald-500 ring-1 ring-emerald-500/30'
                    : 'border-rose-500 ring-1 ring-rose-500/30'
                  : 'border-slate-200 dark:border-slate-700'
              }`}
            >
              <div className="font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-1.5">
                <Calculator className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>Route 2: Alternative B2+ &amp; B1 Route</span>
              </div>
              <p className="text-slate-600 dark:text-slate-400">
                One skill <strong>B2/C</strong> and the other <strong>B1</strong>, plus{' '}
                <span className="font-mono">(R + W + Core) &divide; 3</span> &ge; <strong>38</strong> (if Reading B1) or <strong>40</strong> (if Writing B1).
              </p>
              <div className="mt-2 font-mono text-[11px] text-slate-800 dark:text-slate-200">
                ({readingScore} + {writingScore} + {coreScore}) &divide; 3 = {totalOfThree} &divide; 3 ={' '}
                <strong>{averageOfThree}</strong>
                {evaluation.route === 'alternative' && (
                  <span className={evaluation.averageMet ? ' text-emerald-600 font-bold' : ' text-rose-600 font-bold'}>
                    {' '}&bull; Required &ge; {evaluation.requiredAverage} ({evaluation.averageMet ? 'Met' : 'Not met'})
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
            Cut-score reference (Revised 2020): Reading B1 &ge; 26, B2 &ge; 38, C &ge; 46 | Writing B1 &ge; 26, B2 &ge; 40, C &ge; 48. No automatic borderline grace marks are applied.
          </div>
        </div>
      </div>

      {/* PAGE 2: CEFR SKILL DESCRIPTORS (matches PDF 2 Page 2) */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5 sm:p-8 print:shadow-none print:border-slate-300 print:break-before-page">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#e11d48]">CEFR Skill Descriptors</h2>
            <div className="w-10 h-0.5 bg-[#e11d48] mt-1.5" />
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex w-12 h-12 rounded-full border-2 border-[#4ead4e] items-center justify-center text-[#e11d48]">
              <FileText className="w-6 h-6" />
            </div>
            <button
              type="button"
              onClick={() => setShowDescriptors((prev) => !prev)}
              className="print:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <span>{showDescriptors ? 'Hide Descriptors' : 'Show Descriptors'}</span>
              {showDescriptors ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className={showDescriptors ? 'mt-6 space-y-8' : 'hidden print:block mt-6 space-y-8'}>
            {/* Reading Descriptors */}
            <div>
              <h3 className="text-lg font-bold text-[#4ead4e] pb-1.5 border-b-2 border-dotted border-[#e11d48]">
                Reading
              </h3>
              <div className="divide-y divide-slate-200 dark:divide-slate-800 text-xs sm:text-sm">
                {READING_DESCRIPTORS.map((row) => (
                  <div
                    key={row.level}
                    className={`py-2.5 flex items-start gap-4 ${
                      row.level === readingGrade
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/30 px-2 rounded'
                        : ''
                    }`}
                  >
                    <span className="w-8 font-bold text-[#e11d48] shrink-0">{row.level}</span>
                    <span className="text-slate-700 dark:text-slate-300">{row.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Writing Descriptors */}
            <div>
              <h3 className="text-lg font-bold text-[#4ead4e] pb-1.5 border-b-2 border-dotted border-[#e11d48]">
                Writing
              </h3>
              <div className="divide-y divide-slate-200 dark:divide-slate-800 text-xs sm:text-sm">
                {WRITING_DESCRIPTORS.map((row) => (
                  <div
                    key={row.level}
                    className={`py-2.5 flex items-start gap-4 ${
                      row.level === writingGrade
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/30 px-2 rounded'
                        : ''
                    }`}
                  >
                    <span className="w-8 font-bold text-[#e11d48] shrink-0">{row.level}</span>
                    <span className="text-slate-700 dark:text-slate-300">{row.text}</span>
                  </div>
                ))}
              </div>
            </div>
        </div>
      </div>
    </div>
  );
};
