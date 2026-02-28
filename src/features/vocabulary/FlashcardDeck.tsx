"use client";

import { useState } from "react";
import { Flashcard } from "./Flashcard";
import { ProgressBar } from "./ProgressBar";
import { Button } from "@/components/ui/Button";
import type { VocabularyWord } from "@/types/vocabulary";

interface FlashcardDeckProps {
  words: VocabularyWord[];
  onKnown: (wordId: string) => void;
  onUnknown: (wordId: string) => void;
}

export function FlashcardDeck({ words, onKnown, onUnknown }: FlashcardDeckProps) {
  const [index, setIndex] = useState(0);
  const [sessionResults, setSessionResults] = useState<Record<string, "known" | "unknown">>({});

  if (words.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500">
        単語がありません。単語を追加してください。
      </div>
    );
  }

  const current = words[index];
  const reviewed = Object.keys(sessionResults).length;
  const done = reviewed === words.length;

  const handleKnown = () => {
    onKnown(current.id);
    setSessionResults((r) => ({ ...r, [current.id]: "known" }));
    if (index + 1 < words.length) setIndex((i) => i + 1);
  };

  const handleUnknown = () => {
    onUnknown(current.id);
    setSessionResults((r) => ({ ...r, [current.id]: "unknown" }));
    if (index + 1 < words.length) setIndex((i) => i + 1);
  };

  const handleRestart = () => {
    setIndex(0);
    setSessionResults({});
  };

  if (done) {
    const knownCount = Object.values(sessionResults).filter((v) => v === "known").length;
    return (
      <div className="text-center py-12 fade-in">
        <p className="text-4xl mb-4">🎉</p>
        <h3 className="text-xl font-bold text-slate-800 mb-2">セッション完了！</h3>
        <p className="text-slate-600 mb-2">
          {words.length}語中 <span className="font-bold text-green-600">{knownCount}語</span> 知っていました
        </p>
        <p className="text-slate-500 text-sm mb-6">
          正答率: {Math.round((knownCount / words.length) * 100)}%
        </p>
        <Button onClick={handleRestart}>もう一度</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <ProgressBar current={reviewed} total={words.length} />
      <div className="text-center text-sm text-slate-500">
        {index + 1} / {words.length}
      </div>
      <Flashcard word={current} onKnown={handleKnown} onUnknown={handleUnknown} />
      <div className="flex justify-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
        >
          ← 前へ
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIndex((i) => Math.min(words.length - 1, i + 1))}
          disabled={index === words.length - 1}
        >
          次へ →
        </Button>
      </div>
    </div>
  );
}
