import React, { useState, useEffect, useRef } from 'react';
import { GripVertical, ArrowUp, ArrowDown, X, RotateCcw } from 'lucide-react';

export interface ReadingPart2OrderingProps {
  taskNumber: 1 | 2;
  title: string;
  topic: string;
  sentences: string[]; // original jumbled sentences
  currentOrder: number[]; // array of indices into sentences
  onUpdateOrder: (newOrder: number[]) => void;
  isTouched?: boolean;
}

export const ReadingPart2Ordering: React.FC<ReadingPart2OrderingProps> = ({
  taskNumber,
  title,
  topic,
  sentences,
  currentOrder,
  onUpdateOrder,
  isTouched = false
}) => {
  const hasFixedExample = sentences[0]?.includes('(Example)') ?? true;
  const fixedText = (sentences[0] || '').replace(/\s*\(Example\)\s*$/i, '');
  const slotCount = Math.max(0, sentences.length - (hasFixedExample ? 1 : 0));

  // Slots hold sentence indices (e.g. 1..5) or null if empty
  const [slots, setSlots] = useState<(number | null)[]>(() => {
    if (isTouched && currentOrder.length === sentences.length) {
      return hasFixedExample ? currentOrder.slice(1) : [...currentOrder];
    }
    return Array.from({ length: slotCount }, () => null);
  });

  const [selectedTrayIdx, setSelectedTrayIdx] = useState<number | null>(null);
  const [dragPayload, setDragPayload] = useState<{
    sentenceIdx: number;
    fromSlot: number | null;
  } | null>(null);

  const taskKey = `${taskNumber}::${topic}::${sentences.length}`;
  const prevTaskKeyRef = useRef(taskKey);

  // Sync only when switching tasks/tests or when reset (!isTouched)
  useEffect(() => {
    const taskChanged = prevTaskKeyRef.current !== taskKey;
    prevTaskKeyRef.current = taskKey;

    if (taskChanged) {
      if (isTouched && currentOrder.length === sentences.length) {
        setSlots(hasFixedExample ? currentOrder.slice(1) : [...currentOrder]);
      } else {
        setSlots(Array.from({ length: slotCount }, () => null));
      }
      setSelectedTrayIdx(null);
    } else if (!isTouched) {
      setSlots(Array.from({ length: slotCount }, () => null));
      setSelectedTrayIdx(null);
    }
  }, [taskKey, isTouched, currentOrder, sentences.length, hasFixedExample, slotCount]);

  const placedSet = new Set(slots.filter((v): v is number => v !== null));
  const trayIndices = Array.from({ length: sentences.length }, (_, i) => i).filter(
    (i) => !(hasFixedExample && i === 0) && !placedSet.has(i)
  );

  const emitOrder = (nextSlots: (number | null)[]) => {
    const filled = nextSlots.filter((v): v is number => v !== null);
    const remaining = Array.from({ length: sentences.length }, (_, i) => i).filter(
      (i) => !(hasFixedExample && i === 0) && !filled.includes(i)
    );
    // Preserve slot positions for scoring: replace null slots with remaining indices in order
    let remPtr = 0;
    const resolved = nextSlots.map((val) => (val !== null ? val : remaining[remPtr++]));
    onUpdateOrder(hasFixedExample ? [0, ...resolved] : resolved);
  };

  const placeInSlot = (slotIdx: number, sentenceIdx: number, fromSlot: number | null = null) => {
    const next = [...slots];
    const existing = next[slotIdx];
    if (fromSlot !== null) {
      next[fromSlot] = existing;
    }
    next[slotIdx] = sentenceIdx;
    setSlots(next);
    setSelectedTrayIdx(null);
    emitOrder(next);
  };

  const handleTrayCardClick = (sentenceIdx: number) => {
    const firstEmpty = slots.findIndex((s) => s === null);
    if (firstEmpty !== -1) {
      placeInSlot(firstEmpty, sentenceIdx, null);
    } else {
      setSelectedTrayIdx((prev) => (prev === sentenceIdx ? null : sentenceIdx));
    }
  };

  const handleSlotClick = (slotIdx: number) => {
    if (selectedTrayIdx !== null) {
      placeInSlot(slotIdx, selectedTrayIdx, null);
    }
  };

  const removeFromSlot = (slotIdx: number) => {
    const next = [...slots];
    next[slotIdx] = null;
    setSlots(next);
    emitOrder(next);
  };

  const moveSlot = (slotIdx: number, dir: -1 | 1) => {
    const target = slotIdx + dir;
    if (target < 0 || target >= slots.length) return;
    const next = [...slots];
    const tmp = next[slotIdx];
    next[slotIdx] = next[target];
    next[target] = tmp;
    setSlots(next);
    emitOrder(next);
  };

  const resetAll = () => {
    const empty = Array.from({ length: slotCount }, () => null);
    setSlots(empty);
    setSelectedTrayIdx(null);
    onUpdateOrder(sentences.map((_, i) => i));
  };

  const displayTitle = (title || topic || 'Text Cohesion').replace(/^Task\s*\d+:\s*/i, '');

  return (
    <div className="max-w-4xl mx-auto py-4 sm:py-6">
      {/* Instruction + Reset */}
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-relaxed max-w-2xl">
          The sentences below are from {topic ? topic : 'a text'}. Put the sentences in the right order.
          {hasFixedExample ? ' The first sentence is done for you.' : ''}
        </p>

        <button
          type="button"
          onClick={resetAll}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Two-Column Layout matching PDF Pages 2 & 3 */}
      <div className="grid grid-cols-1 md:grid-cols-[1.35fr_1fr] gap-5 items-start">
        {/* Left: Target Story Box with Fixed First Sentence + Dashed Slots */}
        <div className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 sm:p-6 min-h-[420px]">
          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-4">
            {displayTitle}
          </h3>

          {hasFixedExample && (
            <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed mb-5">
              {fixedText}
            </p>
          )}

          <div className="space-y-3">
            {slots.map((sentenceIdx, slotIdx) => {
              const isFilled = sentenceIdx !== null;
              return (
                <div
                  key={slotIdx}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (dragPayload) {
                      placeInSlot(slotIdx, dragPayload.sentenceIdx, dragPayload.fromSlot);
                      setDragPayload(null);
                    }
                  }}
                  onClick={() => !isFilled && handleSlotClick(slotIdx)}
                  className={`min-h-[56px] rounded transition-all ${
                    isFilled
                      ? 'border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 shadow-sm p-3 flex items-start gap-2.5'
                      : `border border-dashed ${
                          selectedTrayIdx !== null
                            ? 'border-blue-500 bg-blue-50/40 dark:bg-blue-950/30 cursor-pointer'
                            : 'border-slate-300 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/40'
                        } flex items-center px-3`
                  }`}
                >
                  {isFilled ? (
                    <>
                      <div
                        draggable
                        onDragStart={() =>
                          setDragPayload({ sentenceIdx, fromSlot: slotIdx })
                        }
                        onDragEnd={() => setDragPayload(null)}
                        className="cursor-grab active:cursor-grabbing text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 pt-0.5 shrink-0"
                        title="Drag to reorder"
                      >
                        <GripVertical className="w-4 h-4" />
                      </div>
                      <p className="flex-1 text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                        {sentences[sentenceIdx]}
                      </p>
                      <div className="flex items-center gap-0.5 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            moveSlot(slotIdx, -1);
                          }}
                          disabled={slotIdx === 0}
                          aria-label={`Move up slot ${slotIdx + 1}`}
                          className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 disabled:opacity-30"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            moveSlot(slotIdx, 1);
                          }}
                          disabled={slotIdx === slots.length - 1}
                          aria-label={`Move down slot ${slotIdx + 1}`}
                          className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 disabled:opacity-30"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFromSlot(slotIdx);
                          }}
                          aria-label={`Remove from slot ${slotIdx + 1}`}
                          className="p-1 rounded hover:bg-red-50 dark:hover:bg-red-950/40 text-slate-400 hover:text-red-600"
                          title="Return to list"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </>
                  ) : (
                    <span className="text-xs text-slate-400 dark:text-slate-500 select-none">
                      {selectedTrayIdx !== null ? 'Click to place sentence here' : ''}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Draggable / Clickable Sentence Cards Tray */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (dragPayload && dragPayload.fromSlot !== null) {
              removeFromSlot(dragPayload.fromSlot);
              setDragPayload(null);
            }
          }}
          className="bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-2.5 rounded space-y-2.5 min-h-[200px]"
        >
          {trayIndices.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-500 dark:text-slate-400">
              All sentences placed. Drag or use arrows on the left to adjust order.
            </div>
          ) : (
            trayIndices.map((sIdx) => {
              const isSelected = selectedTrayIdx === sIdx;
              return (
                <div
                  key={sIdx}
                  draggable
                  onDragStart={() => setDragPayload({ sentenceIdx: sIdx, fromSlot: null })}
                  onDragEnd={() => setDragPayload(null)}
                  onClick={() => handleTrayCardClick(sIdx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleTrayCardClick(sIdx);
                    }
                  }}
                  className={`cursor-pointer select-none rounded border bg-white dark:bg-slate-900 p-3 shadow-sm transition-all flex items-start gap-2.5 ${
                    isSelected
                      ? 'border-blue-600 ring-2 ring-blue-500/30'
                      : 'border-slate-300 dark:border-slate-700 hover:border-blue-500'
                  }`}
                >
                  <GripVertical className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                    {sentences[sIdx]}
                  </p>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
