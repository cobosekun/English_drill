"use client";

import { useState, useMemo } from "react";
import { QuizCard } from "./QuizCard";
import { ProgressBar } from "./ProgressBar";
import { Button } from "@/components/ui/Button";
import type { VocabularyWord } from "@/types/vocabulary";

interface QuizDeckProps {
  words: VocabularyWord[];
  allWords: VocabularyWord[];
  onKnown: (wordId: string) => void;
  onUnknown: (wordId: string) => void;
}

function generateChoices(word: VocabularyWord, pool: VocabularyWord[]): string[] {
  const distractors = pool
    .filter((w) => w.id !== word.id && w.japanese !== word.japanese)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map((w) => w.japanese);
  return [...distractors, word.japanese].sort(() => Math.random() - 0.5);
}

export function QuizDeck({ words, allWords, onKnown, onUnknown }: QuizDeckProps) {
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [finished, setFinished] = useState(false);

  // Shuffle words once per session, generate all choices upfront
  const { shuffled, choiceMap } = useMemo(() => {
    const pool = words.length >= 4 ? words : allWords;
    const shuffled = [...words].sort(() => Math.random() - 0.5);
    const choiceMap = new Map(shuffled.map((w) => [w.id, generateChoices(w, pool)]));
    return { shuffled, choiceMap };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [words.length, allWords.length]);

  const handleRestart = () => {
    setIndex(0);
    setResults([]);
    setFinished(false);
  };

  if (words.length < 2) {
    return (
      <div className="text-center py-12 text-slate-500">
        クイズには2語以上必要です。<br />レベルフィルターを変更してください。
      </div>
    );
  }

  if (finished) {
    const correctCount = results.filter(Boolean).length;
    const pct = Math.round((correctCount / shuffled.length) * 100);
    return (
      <div className="text-center py-10 fade-in">
        <p className="text-4xl mb-4">{pct >= 80 ? "🎉" : pct >= 50 ? "👍" : "💪"}</p>
        <h3 className="text-xl font-bold text-slate-800 mb-2">クイズ完了！</h3>
        <p className="text-slate-600 mb-1">
          {shuffled.length}問中{" "}
          <span className="font-bold text-green-600">{correctCount}問</span> 正解
        </p>
        <p className="text-slate-500 text-sm mb-6">正答率: {pct}%</p>
        <Button onClick={handleRestart}>もう一度</Button>
      </div>
    );
  }

  const current = shuffled[index];
  const choices = choiceMap.get(current.id) ?? [current.japanese];

  const handleAnswer = (isCorrect: boolean) => {
    setResults((r) => [...r, isCorrect]);
    if (isCorrect) {
      onKnown(current.id);
    } else {
      onUnknown(current.id);
    }
  };

  const handleNext = () => {
    if (index + 1 >= shuffled.length) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <ProgressBar current={index} total={shuffled.length} />
      <p className="text-center text-xs text-slate-400">
        {index + 1} / {shuffled.length}
        {results.length > 0 && (
          <span className="ml-3 text-green-600 font-medium">
            ✓ {results.filter(Boolean).length}
          </span>
        )}
        {results.filter((r) => !r).length > 0 && (
          <span className="ml-2 text-red-500 font-medium">
            ✗ {results.filter((r) => !r).length}
          </span>
        )}
      </p>
      <QuizCard
        key={current.id}
        word={current}
        choices={choices}
        onAnswer={handleAnswer}
        onNext={handleNext}
      />
    </div>
  );
}
