"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import type { VocabularyWord } from "@/types/vocabulary";

interface QuizCardProps {
  word: VocabularyWord;
  choices: string[];
  onAnswer: (isCorrect: boolean) => void;
  onNext: () => void;
}

export function QuizCard({ word, choices, onAnswer, onNext }: QuizCardProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const answered = selected !== null;
  const isCorrect = selected === word.japanese;

  const handleSelect = (choice: string) => {
    if (answered) return;
    setSelected(choice);
    onAnswer(choice === word.japanese);
  };

  const choiceStyle = (choice: string) => {
    if (!answered) {
      return "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50";
    }
    if (choice === word.japanese) {
      return "border-green-500 bg-green-50 text-green-800";
    }
    if (choice === selected) {
      return "border-red-400 bg-red-50 text-red-800";
    }
    return "border-slate-200 bg-white text-slate-400";
  };

  const choiceIcon = (choice: string) => {
    if (!answered) return null;
    if (choice === word.japanese) return <span className="text-green-600 font-bold">✓</span>;
    if (choice === selected) return <span className="text-red-500 font-bold">✗</span>;
    return null;
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Question */}
      <div className="text-center py-6 bg-slate-50 rounded-2xl relative">
        {word.level && (
          <span className="absolute top-3 right-3 text-xs font-medium px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-500">
            {word.level}
          </span>
        )}
        <p className="text-xs text-slate-400 mb-2 uppercase tracking-widest">英語</p>
        <p className="text-3xl font-bold text-slate-800">{word.english}</p>
        {word.example && answered && (
          <p className="text-sm text-slate-500 mt-3 italic px-4">{word.example}</p>
        )}
      </div>

      {/* Choices */}
      <div className="grid grid-cols-2 gap-3">
        {choices.map((choice) => (
          <button
            key={choice}
            onClick={() => handleSelect(choice)}
            disabled={answered}
            className={cn(
              "flex items-center justify-between gap-2 px-4 py-3 rounded-xl border-2 text-sm font-medium text-left transition-all",
              "focus:outline-none focus:ring-2 focus:ring-blue-400",
              "disabled:cursor-default",
              choiceStyle(choice)
            )}
          >
            <span className="flex-1">{choice}</span>
            {choiceIcon(choice)}
          </button>
        ))}
      </div>

      {/* Result + Next */}
      {answered && (
        <div className="flex flex-col items-center gap-3 fade-in">
          <p className={cn(
            "text-sm font-semibold",
            isCorrect ? "text-green-600" : "text-red-600"
          )}>
            {isCorrect ? "正解！" : `不正解 — 正解は「${word.japanese}」`}
          </p>
          <button
            onClick={onNext}
            className="px-6 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition-colors"
          >
            次へ →
          </button>
        </div>
      )}
    </div>
  );
}
