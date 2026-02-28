"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { PassageDisplay } from "@/features/reading/PassageDisplay";
import { AnswerForm } from "@/features/reading/AnswerForm";
import { ReadingResultPanel } from "@/features/reading/ResultPanel";
import { readingPassages } from "@/data/readingPassages";
import { EIKEN_LEVELS } from "@/types/vocabulary";
import type { EikenLevel } from "@/types/vocabulary";
import type { ReadingQuestion } from "@/types/reading";
import { cn } from "@/lib/cn";

type State = "idle" | "answering" | "comparing" | "result";
type SelfAssessment = "correct" | "incorrect";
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

function pickRandom(pool: ReadingQuestion[], exclude?: ReadingQuestion): ReadingQuestion {
  const filtered = exclude ? pool.filter((p) => p.passage !== exclude.passage) : pool;
  const src = filtered.length > 0 ? filtered : pool;
  return src[Math.floor(Math.random() * src.length)];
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
                line.startsWith("【") ? "font-bold text-slate-700 mt-3 mb-1 first:mt-0" : "text-slate-600 ml-2"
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

export default function ReadingPage() {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>("全て");
  const [state, setState] = useState<State>("idle");
  const [question, setQuestion] = useState<ReadingQuestion | null>(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [assessment, setAssessment] = useState<SelfAssessment | null>(null);

  const pool = levelFilter === "全て"
    ? readingPassages
    : readingPassages.filter((p) => p.level === levelFilter);

  const countByLevel = EIKEN_LEVELS.reduce((acc, l) => {
    acc[l] = readingPassages.filter((p) => p.level === l).length;
    return acc;
  }, {} as Record<EikenLevel, number>);

  const handleGenerate = () => {
    setQuestion(pickRandom(pool, question ?? undefined));
    setUserAnswer("");
    setAssessment(null);
    setState("answering");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-5">
        <h1 className="text-2xl font-bold text-slate-800">リーディング</h1>
        <p className="text-sm text-slate-500 mt-0.5">英文を読んで日本語訳に挑戦しよう（全{readingPassages.length}問）</p>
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
          全て ({readingPassages.length})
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

        {state === "answering" && question && (
          <div className="flex flex-col gap-6">
            <PassageDisplay passage={question.passage} level={question.level} />
            <AnswerForm
              value={userAnswer}
              onChange={setUserAnswer}
              onSubmit={() => setState("comparing")}
              loading={false}
              submitLabel="答えを見る"
            />
          </div>
        )}

        {state === "comparing" && question && (
          <div className="flex flex-col gap-5 fade-in">
            <PassageDisplay passage={question.passage} level={question.level} />

            <div>
              <p className="text-sm font-medium text-slate-700 mb-2">あなたの訳</p>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-sm text-slate-700 leading-relaxed whitespace-pre-wrap min-h-[56px]">
                {userAnswer || <span className="text-slate-400">（未入力）</span>}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-slate-700 mb-2">模範解答</p>
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-200 text-sm text-slate-700 leading-relaxed">
                {question.modelAnswer}
              </div>
            </div>

            <ExplanationBox text={question.explanation} />

            <div className="text-center">
              <p className="text-sm text-slate-600 mb-3">模範解答と比べて、いかがでしたか？</p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => { setAssessment("incorrect"); setState("result"); }}
                  className="px-6 py-2.5 rounded-lg bg-red-100 text-red-700 font-medium hover:bg-red-200 transition-colors"
                >
                  もう少し
                </button>
                <button
                  onClick={() => { setAssessment("correct"); setState("result"); }}
                  className="px-6 py-2.5 rounded-lg bg-green-100 text-green-700 font-medium hover:bg-green-200 transition-colors"
                >
                  合ってた！
                </button>
              </div>
            </div>
          </div>
        )}

        {state === "result" && question && assessment && (
          <div className="flex flex-col gap-5 fade-in">
            <ReadingResultPanel
              isCorrect={assessment === "correct"}
              modelAnswer={question.modelAnswer}
              userAnswer={userAnswer}
            />
            <ExplanationBox text={question.explanation} />
            <div className="flex justify-center pt-2">
              <Button onClick={handleGenerate}>次の問題</Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
