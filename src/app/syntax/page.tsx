"use client";

import { useState, useCallback } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { WordTile } from "@/features/syntax/WordTile";
import { syntaxQuestions } from "@/data/syntaxQuestions";
import { EIKEN_LEVELS } from "@/types/vocabulary";
import type { EikenLevel } from "@/types/vocabulary";
import type { SyntaxQuestion } from "@/types/syntax";
import { cn } from "@/lib/cn";

type State = "idle" | "answering" | "result";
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

const LEVEL_BADGE: Record<EikenLevel, string> = {
  "5級":  "bg-slate-100 text-slate-700",
  "4級":  "bg-blue-100 text-blue-700",
  "3級":  "bg-green-100 text-green-700",
  "準2級": "bg-yellow-100 text-yellow-700",
  "2級":  "bg-orange-100 text-orange-700",
  "準1級": "bg-rose-100 text-rose-700",
  "1級":  "bg-purple-100 text-purple-700",
};

// Each tile has a unique id so duplicate words (e.g. two "to") work correctly
type Tile = { id: string; word: string };

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function pickRandom(pool: SyntaxQuestion[], exclude?: SyntaxQuestion): SyntaxQuestion {
  const filtered = exclude ? pool.filter((q) => q.answer !== exclude.answer) : pool;
  const src = filtered.length > 0 ? filtered : pool;
  return src[Math.floor(Math.random() * src.length)];
}

function buildTiles(words: string[]): Tile[] {
  return words.map((word, i) => ({ id: `${i}-${word}`, word }));
}

function ExplanationBox({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-amber-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 bg-amber-50 text-sm font-medium text-amber-800 hover:bg-amber-100 transition-colors"
      >
        <span>解説を見る</span>
        <span className="text-amber-500">{open ? "▲" : "▼"}</span>
      </button>
      {open && (
        <div className="px-4 py-4 bg-white fade-in">
          {text.split("\n").map((line, i) => (
            <p
              key={i}
              className={cn(
                "text-sm leading-relaxed",
                line.startsWith("【")
                  ? "font-bold text-slate-700 mt-3 mb-1 first:mt-0"
                  : "text-slate-600 ml-2"
              )}
            >
              {line}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SyntaxPage() {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>("全て");
  const [state, setState] = useState<State>("idle");
  const [question, setQuestion] = useState<SyntaxQuestion | null>(null);
  const [bankTiles, setBankTiles] = useState<Tile[]>([]);
  const [selectedTiles, setSelectedTiles] = useState<Tile[]>([]);
  const [isCorrect, setIsCorrect] = useState(false);

  const pool =
    levelFilter === "全て"
      ? syntaxQuestions
      : syntaxQuestions.filter((q) => q.level === levelFilter);

  const countByLevel = EIKEN_LEVELS.reduce((acc, l) => {
    acc[l] = syntaxQuestions.filter((q) => q.level === l).length;
    return acc;
  }, {} as Record<EikenLevel, number>);

  const handleStart = useCallback(() => {
    const q = pickRandom(pool, question ?? undefined);
    setQuestion(q);
    setBankTiles(shuffle(buildTiles(q.words)));
    setSelectedTiles([]);
    setState("answering");
  }, [pool, question]);

  const handlePickFromBank = (tile: Tile) => {
    setBankTiles((prev) => prev.filter((t) => t.id !== tile.id));
    setSelectedTiles((prev) => [...prev, tile]);
  };

  const handleReturnToBank = (tile: Tile) => {
    setSelectedTiles((prev) => prev.filter((t) => t.id !== tile.id));
    setBankTiles((prev) => [...prev, tile]);
  };

  const handleCheck = () => {
    if (!question) return;
    const userAnswer = selectedTiles.map((t) => t.word).join(" ");
    setIsCorrect(userAnswer === question.answer);
    setState("result");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-5">
        <h1 className="text-2xl font-bold text-slate-800">構文学習</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          日本語を見て、英単語を並べ替えて正しい文を作ろう（全{syntaxQuestions.length}問）
        </p>
      </div>

      {/* Level filter */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        <button
          onClick={() => { setLevelFilter("全て"); setState("idle"); }}
          className={cn(
            "px-3 py-1 rounded-full text-xs font-medium transition-colors",
            levelFilter === "全て" ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          )}
        >
          全て ({syntaxQuestions.length})
        </button>
        {EIKEN_LEVELS.map((level) => (
          <button
            key={level}
            onClick={() => { setLevelFilter(level); setState("idle"); }}
            className={cn(
              "px-3 py-1 rounded-full text-xs font-medium transition-colors",
              levelFilter === level ? LEVEL_ACTIVE[level] : LEVEL_COLORS[level]
            )}
          >
            {level} ({countByLevel[level]})
          </button>
        ))}
      </div>

      <Card>
        {state === "idle" && (
          <div className="text-center py-8">
            <p className="text-slate-500 mb-2">
              {levelFilter === "全て" ? "全レベルから" : `英検 ${levelFilter} の`}ランダムに出題されます
            </p>
            <p className="text-sm text-slate-400 mb-6">対象: {pool.length}問</p>
            {pool.length === 0 ? (
              <p className="text-sm text-red-500">このレベルの問題がありません</p>
            ) : (
              <Button onClick={handleStart} size="lg">問題を開始</Button>
            )}
          </div>
        )}

        {state === "answering" && question && (
          <div className="flex flex-col gap-5">
            {/* Level badge + grammar point */}
            <div className="flex items-center gap-2">
              <span className={cn("text-xs font-bold px-2.5 py-0.5 rounded-full", LEVEL_BADGE[question.level])}>
                英検 {question.level}
              </span>
              <span className="text-xs text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                {question.point}
              </span>
            </div>

            {/* Japanese prompt */}
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
              <p className="text-xs font-medium text-slate-500 mb-1">日本語</p>
              <p className="text-slate-800 text-base leading-relaxed font-medium">{question.japanese}</p>
            </div>

            {/* Answer area */}
            <div>
              <p className="text-xs font-medium text-slate-500 mb-2">あなたの答え（クリックで戻す）</p>
              <div className="min-h-[52px] bg-white border-2 border-dashed border-blue-200 rounded-xl p-3 flex flex-wrap gap-2 items-start">
                {selectedTiles.length === 0 && (
                  <span className="text-sm text-slate-300 self-center">ここに並べましょう</span>
                )}
                {selectedTiles.map((tile) => (
                  <WordTile
                    key={tile.id}
                    word={tile.word}
                    variant="selected"
                    onClick={() => handleReturnToBank(tile)}
                  />
                ))}
              </div>
            </div>

            {/* Word bank */}
            <div>
              <p className="text-xs font-medium text-slate-500 mb-2">単語（クリックで選ぶ）</p>
              <div className="min-h-[52px] bg-slate-50 rounded-xl p-3 flex flex-wrap gap-2 items-start">
                {bankTiles.length === 0 && (
                  <span className="text-sm text-slate-400 self-center">全て選択済みです</span>
                )}
                {bankTiles.map((tile) => (
                  <WordTile
                    key={tile.id}
                    word={tile.word}
                    variant="bank"
                    onClick={() => handlePickFromBank(tile)}
                  />
                ))}
              </div>
            </div>

            <div className="flex gap-3 justify-center pt-1">
              <button
                onClick={() => { setBankTiles(shuffle(buildTiles(question.words))); setSelectedTiles([]); }}
                className="px-4 py-2 rounded-lg text-sm text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                リセット
              </button>
              <Button
                onClick={handleCheck}
                disabled={selectedTiles.length !== question.words.length}
              >
                答えを確認する
              </Button>
            </div>
          </div>
        )}

        {state === "result" && question && (
          <div className="flex flex-col gap-5 fade-in">
            {/* Result header */}
            <div className={cn(
              "rounded-xl p-4 flex items-center gap-3",
              isCorrect ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"
            )}>
              <span className="text-2xl">{isCorrect ? "✓" : "✗"}</span>
              <div>
                <p className={cn("font-bold text-base", isCorrect ? "text-green-700" : "text-red-700")}>
                  {isCorrect ? "正解！" : "不正解"}
                </p>
                {!isCorrect && (
                  <p className="text-sm text-red-600 mt-0.5">
                    あなたの答え: {selectedTiles.map((t) => t.word).join(" ")}
                  </p>
                )}
              </div>
            </div>

            {/* Level + point */}
            <div className="flex items-center gap-2">
              <span className={cn("text-xs font-bold px-2.5 py-0.5 rounded-full", LEVEL_BADGE[question.level])}>
                英検 {question.level}
              </span>
              <span className="text-xs text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                {question.point}
              </span>
            </div>

            {/* Japanese */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
              <p className="text-xs font-medium text-slate-500 mb-1">日本語</p>
              <p className="text-slate-800 font-medium">{question.japanese}</p>
            </div>

            {/* Correct answer */}
            <div>
              <p className="text-sm font-medium text-slate-700 mb-2">正解</p>
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-200 text-slate-700 text-sm leading-relaxed font-medium">
                {question.answer}
              </div>
            </div>

            <ExplanationBox text={question.explanation} />

            <div className="flex justify-center pt-2">
              <Button onClick={handleStart}>次の問題</Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
