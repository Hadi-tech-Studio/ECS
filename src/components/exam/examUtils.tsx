import React, { useRef, useEffect, useState, useCallback } from 'react';

/**
 * Count words in a string using standard whitespace splitting.
 */
export function countWords(text: string): number {
  if (!text) return 0;
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

/**
 * Returns Tailwind classes for word count badge based on min/max range.
 */
export function getWordCountStatusClass(count: number, min: number, max: number): string {
  if (count === 0) {
    return 'text-slate-500 dark:text-slate-400';
  }
  if (count < min) {
    return 'text-amber-600 dark:text-amber-400 font-semibold';
  }
  if (count > max) {
    return 'text-red-600 dark:text-red-400 font-semibold';
  }
  return 'text-emerald-600 dark:text-emerald-400 font-semibold';
}

export type RichFormatType = 'bold' | 'italic' | 'underline' | 'strikeThrough';

interface WritingToolbarProps {
  activeFormats?: Record<string, boolean>;
  onToggleFormat?: (format: RichFormatType) => void;
}

/**
 * Standardized B / I / U / S formatting toolbar matching the Aptis Writing UI.
 */
export const WritingToolbar: React.FC<WritingToolbarProps> = ({
  activeFormats = {},
  onToggleFormat
}) => {
  const buttons: Array<{ key: RichFormatType; label: string; title: string; styleClass: string }> = [
    { key: 'bold', label: 'B', title: 'Bold (Ctrl+B)', styleClass: 'font-bold' },
    { key: 'italic', label: 'I', title: 'Italic (Ctrl+I)', styleClass: 'italic font-serif' },
    { key: 'underline', label: 'U', title: 'Underline (Ctrl+U)', styleClass: 'underline' },
    { key: 'strikeThrough', label: 'S', title: 'Strikethrough', styleClass: 'line-through' }
  ];

  return (
    <div className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800/90 border border-b-0 border-slate-300 dark:border-slate-700 rounded-t-lg select-none">
      {buttons.map((btn) => {
        const isActive = !!activeFormats[btn.key];
        return (
          <button
            key={btn.key}
            type="button"
            title={btn.title}
            onMouseDown={(e) => {
              // Prevent button from stealing focus/selection from the editor
              e.preventDefault();
              onToggleFormat?.(btn.key);
            }}
            className={`w-7 h-7 rounded text-xs flex items-center justify-center transition-colors border ${btn.styleClass} ${
              isActive
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            {btn.label}
          </button>
        );
      })}
      <span className="ml-auto text-[11px] text-slate-400 dark:text-slate-500 hidden sm:inline">
        Rich Text Editor
      </span>
    </div>
  );
};

export interface RichWritingEditorProps {
  value: string;
  onChange: (plainText: string) => void;
  placeholder?: string;
  minHeightClass?: string;
}

/**
 * Rich text editor with live B/I/U/S formatting that emits clean plain text
 * for accurate word counting and answer persistence.
 */
export const RichWritingEditor: React.FC<RichWritingEditorProps> = ({
  value,
  onChange,
  placeholder = 'Write your response...',
  minHeightClass = 'min-h-[140px]'
}) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [activeFormats, setActiveFormats] = useState<Record<string, boolean>>({});

  // Sync external reset / initial value without clobbering active typing cursor
  useEffect(() => {
    const el = editorRef.current;
    if (!el) return;
    const currentText = (el.innerText || '').replace(/\u00a0/g, ' ');
    if (value === '' && currentText.trim() !== '') {
      el.innerHTML = '';
    } else if (value !== '' && currentText.trim() === '') {
      el.innerText = value;
    }
  }, [value]);

  const refreshFormatState = useCallback(() => {
    try {
      setActiveFormats({
        bold: document.queryCommandState('bold'),
        italic: document.queryCommandState('italic'),
        underline: document.queryCommandState('underline'),
        strikeThrough: document.queryCommandState('strikeThrough')
      });
    } catch {
      // Ignore if queryCommandState is unavailable
    }
  }, []);

  const handleToggleFormat = (fmt: RichFormatType) => {
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    document.execCommand(fmt, false);
    refreshFormatState();
    onChange((el.innerText || '').replace(/\u00a0/g, ' '));
  };

  const handleInput = () => {
    const el = editorRef.current;
    if (!el) return;
    const text = (el.innerText || '').replace(/\u00a0/g, ' ');
    onChange(text);
    refreshFormatState();
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const plain = e.clipboardData.getData('text/plain');
    document.execCommand('insertText', false, plain);
  };

  return (
    <div>
      <WritingToolbar activeFormats={activeFormats} onToggleFormat={handleToggleFormat} />
      <div className="relative">
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-multiline="true"
          onInput={handleInput}
          onKeyUp={refreshFormatState}
          onMouseUp={refreshFormatState}
          onPaste={handlePaste}
          data-placeholder={placeholder}
          className={`w-full p-3.5 rounded-b-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm sm:text-base leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500 whitespace-pre-wrap break-words ${minHeightClass}`}
        />
        {!value.trim() && (
          <div className="pointer-events-none absolute top-3.5 left-3.5 text-sm sm:text-base text-slate-400 dark:text-slate-500">
            {placeholder}
          </div>
        )}
      </div>
    </div>
  );
};

export const EXAM_ZOOM_KEY = 'ECS_A11Y_SCALE';
export const MIN_EXAM_ZOOM = 0.8;
export const MAX_EXAM_ZOOM = 1.4;

export function readSavedExamZoom(): number {
  if (typeof window === 'undefined') return 1.0;
  try {
    const raw = localStorage.getItem(EXAM_ZOOM_KEY);
    const parsed = raw ? parseFloat(raw) : 1.0;
    if (!Number.isFinite(parsed)) return 1.0;
    return Math.min(MAX_EXAM_ZOOM, Math.max(MIN_EXAM_ZOOM, Number(parsed.toFixed(2))));
  } catch {
    return 1.0;
  }
}

/**
 * Shared Accessibility Zoom hook that scales root `rem` font-size
 * across Setup, Active Exam, drawers, modals, and Results, and persists to localStorage.
 */
export function useExamZoom(applyToRoot = true) {
  const [fontScale, setFontScale] = useState<number>(readSavedExamZoom);

  const updateScale = useCallback((next: number) => {
    const clamped = Math.min(MAX_EXAM_ZOOM, Math.max(MIN_EXAM_ZOOM, Number(next.toFixed(2))));
    setFontScale(clamped);
    try {
      localStorage.setItem(EXAM_ZOOM_KEY, String(clamped));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const zoomIn = useCallback(() => updateScale(fontScale + 0.1), [fontScale, updateScale]);
  const zoomOut = useCallback(() => updateScale(fontScale - 0.1), [fontScale, updateScale]);
  const resetZoom = useCallback(() => updateScale(1.0), [updateScale]);
  const refreshZoom = useCallback(() => setFontScale(readSavedExamZoom()), []);

  useEffect(() => {
    if (!applyToRoot || typeof document === 'undefined') return;
    document.documentElement.style.fontSize = `${Math.round(fontScale * 100)}%`;
    return () => {
      document.documentElement.style.fontSize = '';
    };
  }, [fontScale, applyToRoot]);

  return { fontScale, zoomIn, zoomOut, resetZoom, refreshZoom };
}

interface ZoomControlPillProps {
  fontScale: number;
  onZoomOut: () => void;
  onZoomIn: () => void;
  onResetZoom: () => void;
}

export const ZoomControlPill: React.FC<ZoomControlPillProps> = ({
  fontScale,
  onZoomOut,
  onZoomIn,
  onResetZoom
}) => {
  const pct = Math.round(fontScale * 100);
  return (
    <div className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-1.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
      <button
        type="button"
        onClick={onZoomOut}
        disabled={fontScale <= MIN_EXAM_ZOOM}
        aria-label="Zoom Out"
        title="Zoom Out (-)"
        className="px-2 py-0.5 rounded hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors font-bold"
      >
        -
      </button>
      <span className="font-mono text-[11px] min-w-[38px] text-center">{pct}%</span>
      <button
        type="button"
        onClick={onZoomIn}
        disabled={fontScale >= MAX_EXAM_ZOOM}
        aria-label="Zoom In"
        title="Zoom In (+)"
        className="px-2 py-0.5 rounded hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors font-bold"
      >
        +
      </button>
      {fontScale !== 1.0 && (
        <button
          type="button"
          onClick={onResetZoom}
          aria-label="Reset Zoom"
          title="Reset to Default (100%)"
          className="ml-0.5 px-1.5 py-0.5 rounded text-[11px] text-blue-700 dark:text-blue-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          Reset
        </button>
      )}
    </div>
  );
};
