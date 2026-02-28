import { cn } from "@/lib/cn";
import type { WritingResult } from "@/types/writing";

interface WritingResultPanelProps {
  result: WritingResult;
  userAnswer: string;
}

export function WritingResultPanel({ result, userAnswer }: WritingResultPanelProps) {
  return (
    <div className={cn(
      "rounded-xl p-5 fade-in",
      result.isCorrect ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"
    )}>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl">{result.isCorrect ? "✓" : "✗"}</span>
        <span className={cn(
          "font-bold text-lg",
          result.isCorrect ? "text-green-700" : "text-red-700"
        )}>
          {result.isCorrect ? "正解！" : "不正解"}
        </span>
      </div>

      {!result.isCorrect && (
        <div className="mb-3">
          <p className="text-sm text-slate-600">
            あなたの回答: <span className="font-medium text-red-600">{userAnswer}</span>
          </p>
          <p className="text-sm text-slate-600">
            正解: <span className="font-medium text-green-600">{result.correctAnswer}</span>
          </p>
        </div>
      )}

      {result.explanation && (
        <p className="text-sm text-slate-600 leading-relaxed">{result.explanation}</p>
      )}
    </div>
  );
}
