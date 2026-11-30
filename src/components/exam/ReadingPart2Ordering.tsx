import React from 'react';
import { ArrowUp, ArrowDown, RotateCcw } from 'lucide-react';

export interface ReadingPart2OrderingProps {
  taskNumber: 1 | 2;
  title: string;
  topic: string;
  sentences: string[]; // original jumbled sentences
  currentOrder: number[]; // array of indices into sentences
  onUpdateOrder: (newOrder: number[]) => void;
}

export const ReadingPart2Ordering: React.FC<ReadingPart2OrderingProps> = ({
  taskNumber,
  title,
  topic,
  sentences,
  currentOrder,
  onUpdateOrder
}) => {
  const hasFixedExample = sentences[0]?.includes('(Example)') ?? false;

  const moveItem = (pos: number, direction: -1 | 1) => {
    const targetPos = pos + direction;
    const minPos = hasFixedExample ? 1 : 0;
    if (pos < minPos || targetPos < minPos || targetPos >= currentOrder.length) return;
    const next = [...currentOrder];
    const temp = next[pos];
    next[pos] = next[targetPos];
    next[targetPos] = temp;
    onUpdateOrder(next);
  };

  const resetOrder = () => {
    onUpdateOrder(sentences.map((_, i) => i));
  };

  return (
    <div className="max-w-3xl mx-auto py-4 sm:py-6">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
              Reading &bull; Part 2 (Task {taskNumber} of 2)
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            {topic || title || 'Text Cohesion — Sentence Ordering'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Put the sentences below into the correct order to form a coherent text. Use the Up/Down arrows to move sentences.
          </p>
        </div>

        <button
          type="button"
          onClick={resetOrder}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Order
        </button>
      </div>

      {/* Sentence Cards */}
      <div className="space-y-3">
        {currentOrder.map((sentenceIdx, pos) => {
          const sentenceText = sentences[sentenceIdx] || '';
          const letter = String.fromCharCode(65 + sentenceIdx);

          return (
            <div
              key={`${sentenceIdx}-${pos}`}
              className="flex items-stretch rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden transition-all"
            >
              {/* Position Badge */}
              <div className="w-12 sm:w-14 bg-slate-100 dark:bg-slate-800/90 border-r border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center shrink-0">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500 font-semibold">
                  Pos
                </span>
                <span className="text-base font-bold text-blue-700 dark:text-blue-400">
                  {pos + 1}
                </span>
              </div>

              {/* Sentence Body */}
              <div className="flex-1 p-3.5 sm:p-4 flex items-center gap-3">
                <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-xs font-mono font-bold text-slate-600 dark:text-slate-300 shrink-0">
                  {letter}
                </span>
                <p className="text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed">
                  {sentenceText}
                </p>
              </div>

              {/* Up/Down Controls */}
              {hasFixedExample && pos === 0 ? (
                <div className="px-3 flex items-center justify-center border-l border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-[11px] font-bold uppercase tracking-wider text-slate-400 shrink-0">
                  Example
                </div>
              ) : (
                <div className="flex flex-col border-l border-slate-200 dark:border-slate-700 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveItem(pos, -1)}
                    disabled={pos <= (hasFixedExample ? 1 : 0)}
                    aria-label={`Move sentence up from position ${pos + 1}`}
                    className="flex-1 px-3 flex items-center justify-center hover:bg-blue-50 dark:hover:bg-blue-950/50 text-slate-600 dark:text-slate-300 disabled:opacity-30 disabled:pointer-events-none border-b border-slate-200 dark:border-slate-700 transition-colors"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(pos, 1)}
                    disabled={pos === currentOrder.length - 1}
                    aria-label={`Move sentence down from position ${pos + 1}`}
                    className="flex-1 px-3 flex items-center justify-center hover:bg-blue-50 dark:hover:bg-blue-950/50 text-slate-600 dark:text-slate-300 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
