"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import type { VocabularyWord } from "@/types/vocabulary";

interface FlashcardProps {
  word: VocabularyWord;
  onKnown: () => void;
  onUnknown: () => void;
}

export function Flashcard({ word, onKnown, onUnknown }: FlashcardProps) {
  const [flipped, setFlipped] = useState(false);

  const handleFlip = () => setFlipped((f) => !f);

  return (
    <div className="flex flex-col items-center gap-6">
      {/* 3D flip card */}
      <div
        className="perspective-1000 w-full max-w-md cursor-pointer"
        style={{ height: 240 }}
        onClick={handleFlip}
        role="button"
        aria-label={flipped ? "カードを表に戻す" : "クリックして裏面を見る"}
      >
        <div className={cn("card-flip relative w-full h-full", flipped && "flipped")}>
          {/* Front */}
          <div className="backface-hidden absolute inset-0 bg-white rounded-2xl border-2 border-slate-200 shadow-md flex flex-col items-center justify-center p-6">
            {word.level && (
              <span className="absolute top-3 right-3 text-xs font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                {word.level}
              </span>
            )}
            <p className="text-xs text-slate-400 mb-2 uppercase tracking-wide">English</p>
            <p className="text-3xl font-bold text-slate-800">{word.english}</p>
            <p className="text-xs text-slate-400 mt-4">クリックで答えを見る</p>
          </div>
          {/* Back */}
          <div className="backface-hidden rotate-y-180 absolute inset-0 bg-blue-50 rounded-2xl border-2 border-blue-200 shadow-md flex flex-col items-center justify-center p-6">
            <p className="text-xs text-blue-400 mb-2 uppercase tracking-wide">Japanese</p>
            <p className="text-2xl font-bold text-blue-800">{word.japanese}</p>
            {word.example && (
              <p className="text-sm text-slate-500 mt-4 text-center italic">{word.example}</p>
            )}
          </div>
        </div>
      </div>

      {/* Action buttons - only show when flipped */}
      {flipped && (
        <div className="flex gap-4 fade-in">
          <button
            onClick={() => { setFlipped(false); onUnknown(); }}
            className="px-6 py-2.5 rounded-lg bg-red-100 text-red-700 font-medium hover:bg-red-200 transition-colors"
          >
            知らなかった
          </button>
          <button
            onClick={() => { setFlipped(false); onKnown(); }}
            className="px-6 py-2.5 rounded-lg bg-green-100 text-green-700 font-medium hover:bg-green-200 transition-colors"
          >
            知っていた
          </button>
        </div>
      )}
    </div>
  );
}
