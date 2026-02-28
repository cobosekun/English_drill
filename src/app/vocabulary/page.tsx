"use client";

import { useState, useMemo } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { FlashcardDeck } from "@/features/vocabulary/FlashcardDeck";
import { QuizDeck } from "@/features/vocabulary/QuizDeck";
import { AddWordModal } from "@/features/vocabulary/AddWordModal";
import { useVocabulary } from "@/hooks/useVocabulary";
import { EIKEN_LEVELS } from "@/types/vocabulary";
import type { EikenLevel } from "@/types/vocabulary";
import { cn } from "@/lib/cn";

type Tab = "flashcard" | "quiz" | "list";
type LevelFilter = "全て" | EikenLevel;

const LEVEL_COLORS: Record<EikenLevel, string> = {
  "5級":  "bg-slate-100 text-slate-700 hover:bg-slate-200",
  "4級":  "bg-blue-100 text-blue-700 hover:bg-blue-200",
  "3級":  "bg-green-100 text-green-700 hover:bg-green-200",
  "準2級": "bg-yellow-100 text-yellow-700 hover:bg-yellow-200",
  "2級":  "bg-orange-100 text-orange-700 hover:bg-orange-200",
  "準1級": "bg-rose-100 text-rose-700 hover:bg-rose-200",
  "1級":  "bg-purple-100 text-purple-700 hover:bg-purple-200",
};

const LEVEL_ACTIVE: Record<EikenLevel, string> = {
  "5級":  "bg-slate-600 text-white",
  "4級":  "bg-blue-500 text-white",
  "3級":  "bg-green-500 text-white",
  "準2級": "bg-yellow-500 text-white",
  "2級":  "bg-orange-500 text-white",
  "準1級": "bg-rose-500 text-white",
  "1級":  "bg-purple-600 text-white",
};

const TABS: { key: Tab; label: string }[] = [
  { key: "flashcard", label: "フラッシュカード" },
  { key: "quiz",      label: "4択クイズ" },
  { key: "list",      label: "単語一覧" },
];

export default function VocabularyPage() {
  const [tab, setTab] = useState<Tab>("flashcard");
  const [levelFilter, setLevelFilter] = useState<LevelFilter>("全て");
  const [showAddModal, setShowAddModal] = useState(false);
  const { words, loaded, addWord, removeWord, recordStudy, getWordStats } = useVocabulary();

  const filteredWords = useMemo(
    () => (levelFilter === "全て" ? words : words.filter((w) => w.level === levelFilter)),
    [words, levelFilter]
  );

  const countByLevel = useMemo(() => {
    const map: Partial<Record<EikenLevel, number>> = {};
    for (const w of words) {
      if (w.level) map[w.level] = (map[w.level] ?? 0) + 1;
    }
    return map;
  }, [words]);

  if (!loaded) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="animate-pulse flex flex-col gap-4">
          <div className="h-8 bg-slate-200 rounded w-48" />
          <div className="h-60 bg-slate-200 rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">単語学習</h1>
          <p className="text-sm text-slate-500 mt-0.5">全{words.length}語収録</p>
        </div>
        <Button onClick={() => setShowAddModal(true)} size="sm">+ 単語を追加</Button>
      </div>

      {/* Level filter */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        <button
          onClick={() => setLevelFilter("全て")}
          className={cn(
            "px-3 py-1 rounded-full text-xs font-medium transition-colors",
            levelFilter === "全て"
              ? "bg-slate-800 text-white"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          )}
        >
          全て ({words.length})
        </button>
        {EIKEN_LEVELS.map((level) => (
          <button
            key={level}
            onClick={() => setLevelFilter(level)}
            className={cn(
              "px-3 py-1 rounded-full text-xs font-medium transition-colors",
              levelFilter === level ? LEVEL_ACTIVE[level] : LEVEL_COLORS[level]
            )}
          >
            {level} ({countByLevel[level] ?? 0})
          </button>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-5 bg-slate-100 rounded-lg p-1">
        {TABS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={cn(
              "flex-1 py-2 rounded-md text-xs font-medium transition-colors",
              tab === key
                ? "bg-white text-slate-800 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <Card>
        {tab === "flashcard" && (
          <FlashcardDeck
            words={filteredWords}
            onKnown={(id) => recordStudy(id, "known")}
            onUnknown={(id) => recordStudy(id, "unknown")}
          />
        )}

        {tab === "quiz" && (
          <QuizDeck
            words={filteredWords}
            allWords={words}
            onKnown={(id) => recordStudy(id, "known")}
            onUnknown={(id) => recordStudy(id, "unknown")}
          />
        )}

        {tab === "list" && (
          <div className="flex flex-col gap-2">
            {filteredWords.length === 0 ? (
              <p className="text-center text-slate-500 py-8">単語がありません</p>
            ) : (
              filteredWords.map((word) => {
                const stats = getWordStats(word.id);
                return (
                  <div key={word.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-slate-800">{word.english}</span>
                        {word.level && (
                          <span className={cn(
                            "text-xs font-medium px-2 py-0.5 rounded-full",
                            LEVEL_COLORS[word.level as EikenLevel] ?? "bg-slate-100 text-slate-600"
                          )}>
                            {word.level}
                          </span>
                        )}
                        {stats.total > 0 && (
                          <Badge variant={stats.known > stats.unknown ? "success" : "warning"}>
                            {stats.known}/{stats.total}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-slate-500 truncate">{word.japanese}</p>
                    </div>
                    <button
                      onClick={() => removeWord(word.id)}
                      className="ml-3 p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                      aria-label="削除"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                );
              })
            )}
          </div>
        )}
      </Card>

      {showAddModal && (
        <AddWordModal onAdd={addWord} onClose={() => setShowAddModal(false)} />
      )}
    </div>
  );
}
