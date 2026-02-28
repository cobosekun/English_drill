"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SentenceDisplay } from "@/features/writing/SentenceDisplay";
import { ChoiceList } from "@/features/writing/ChoiceList";
import { WritingResultPanel } from "@/features/writing/ResultPanel";
import { writingQuestions } from "@/data/writingQuestions";
import { EIKEN_LEVELS } from "@/types/vocabulary";
import type { EikenLevel } from "@/types/vocabulary";
import type { WritingQuestion, WritingResult } from "@/types/writing";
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

function pickRandom(pool: WritingQuestion[], exclude?: WritingQuestion): WritingQuestion {
  const filtered = exclude ? pool.filter((q) => q.sentence !== exclude.sentence) : pool;
  const src = filtered.length > 0 ? filtered : pool;
  return src[Math.floor(Math.random() * src.length)];
}

function shuffleChoices(q: WritingQuestion): WritingQuestion {
  return { ...q, choices: [...q.choices].sort(() => Math.random() - 0.5) };
}

export default function WritingPage() {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>("全て");
  const [state, setState] = useState<State>("idle");
  const [question, setQuestion] = useState<WritingQuestion | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<WritingResult | null>(null);

  const pool = levelFilter === "全て"
    ? writingQuestions
    : writingQuestions.filter((q) => q.level === levelFilter);

  const countByLevel = EIKEN_LEVELS.reduce((acc, l) => {
    acc[l] = writingQuestions.filter((q) => q.level === l).length;
    return acc;
  }, {} as Record<EikenLevel, number>);

  const handleGenerate = () => {
    const q = shuffleChoices(pickRandom(pool, question ?? undefined));
    setQuestion(q);
    setSelected(null);
    setResult(null);
    setState("answering");
  };

  const handleAnswer = (choice: string) => {
    if (!question || state !== "answering") return;
    setSelected(choice);
    const isCorrect = choice === question.blankWord;
    setResult({
      isCorrect,
      correctAnswer: question.blankWord,
      explanation: isCorrect
        ? `正解です！ "${question.blankWord}" はこの文脈で最も適切な語です。`
        : `不正解。正解は "${question.blankWord}" です。"${choice}" はこの文脈では適切ではありません。`,
    });
    setState("result");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-5">
        <h1 className="text-2xl font-bold text-slate-800">ライティング</h1>
        <p className="text-sm text-slate-500 mt-0.5">穴埋め問題で語彙力を鍛えよう（全{writingQuestions.length}問）</p>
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
          全て ({writingQuestions.length})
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
              <Button onClick={handleGenerate} size="lg">問題を開始</Button>
            )}
          </div>
        )}

        {(state === "answering" || state === "result") && question && (
          <div className="flex flex-col gap-6">
            {/* Level badge */}
            <div className="flex justify-end">
              <span className={cn(
                "text-xs font-bold px-2.5 py-0.5 rounded-full",
                {
                  "bg-slate-100 text-slate-700": question.level === "5級",
                  "bg-blue-100 text-blue-700":   question.level === "4級",
                  "bg-green-100 text-green-700":  question.level === "3級",
                  "bg-yellow-100 text-yellow-700":question.level === "準2級",
                  "bg-orange-100 text-orange-700":question.level === "2級",
                  "bg-rose-100 text-rose-700":    question.level === "準1級",
                  "bg-purple-100 text-purple-700":question.level === "1級",
                }
              )}>
                英検 {question.level}
              </span>
            </div>

            <SentenceDisplay sentence={question.sentence} translation={question.translation} />
            <ChoiceList
              choices={question.choices}
              selected={selected}
              onSelect={handleAnswer}
              disabled={state === "result"}
            />
            {state === "result" && result && (
              <WritingResultPanel result={result} userAnswer={selected ?? ""} />
            )}
            {state === "result" && (
              <div className="flex justify-center pt-2">
                <Button onClick={handleGenerate}>次の問題</Button>
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  );
}
