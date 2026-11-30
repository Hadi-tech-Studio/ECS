import React from 'react';
import { WritingPart3 } from '../../types';
import { countWords, getWordCountStatusClass, RichWritingEditor } from './examUtils';

export interface WritingPart3ChatProps {
  part: WritingPart3;
  answers: Record<string, string>; // chatId -> response
  onUpdateAnswer: (chatId: string, value: string) => void;
}

export const WritingPart3Chat: React.FC<WritingPart3ChatProps> = ({
  part,
  answers,
  onUpdateAnswer
}) => {
  return (
    <div className="max-w-3xl mx-auto py-4 sm:py-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            Writing &bull; Part 3
          </span>
          {part.clubName && (
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {part.clubName}
            </span>
          )}
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
          Club Chat Room Responses
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          {part.context || 'You are a member of a club. Reply to each of the three messages below (30–40 words per reply).'}
        </p>
      </div>

      {/* 3 Member Chats */}
      <div className="space-y-6">
        {part.memberChats.map((chat, idx) => {
          const val = answers[chat.id] || '';
          const minW = chat.minWords || 30;
          const maxW = chat.maxWords || 40;
          const wc = countWords(val);

          return (
            <div
              key={chat.id}
              className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-4 sm:p-5"
            >
              {/* Member Bubble */}
              <div className="flex items-start gap-3 mb-4">
                <div className="w-9 h-9 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  {chat.avatarInitials || chat.memberName.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 rounded-2xl rounded-tl-none bg-slate-100 dark:bg-slate-800 px-4 py-3 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      {chat.memberName}
                    </span>
                    <span className="text-[11px] text-slate-400 dark:text-slate-500">
                      Message {idx + 1} of {part.memberChats.length}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                    {chat.message}
                  </p>
                </div>
              </div>

              {/* Reply Input */}
              <div className="pl-0 sm:pl-12">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Your Reply
                </label>
                <RichWritingEditor
                  value={val}
                  onChange={(plain) => onUpdateAnswer(chat.id, plain)}
                  placeholder={`Reply to ${chat.memberName} (${minW}–${maxW} words)...`}
                  minHeightClass="min-h-[115px]"
                />
                <div className="mt-1.5 flex items-center justify-between text-xs">
                  <span className={getWordCountStatusClass(wc, minW, maxW)}>
                    Words: {wc} / {minW}–{maxW}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
