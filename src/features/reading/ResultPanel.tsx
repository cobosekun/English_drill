import { cn } from "@/lib/cn";

interface ReadingResultPanelProps {
  isCorrect: boolean;
  modelAnswer: string;
  userAnswer: string;
}

export function ReadingResultPanel({ isCorrect, modelAnswer, userAnswer }: ReadingResultPanelProps) {
  return (
    <div className={cn(
      "rounded-xl p-5 fade-in border",
      isCorrect ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"
    )}>
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">{isCorrect ? "✓" : "✗"}</span>
        <span className={cn("font-bold text-lg", isCorrect ? "text-green-700" : "text-red-700")}>
          {isCorrect ? "よくできました！" : "次回また挑戦しましょう！"}
        </span>
      </div>

      <div className="mb-3">
        <p className="text-sm font-medium text-slate-700 mb-1">あなたの訳</p>
        <p className="text-sm text-slate-600 leading-relaxed bg-white rounded-lg p-3 border border-slate-100 whitespace-pre-wrap">
          {userAnswer || <span className="text-slate-400">（未入力）</span>}
        </p>
      </div>

      <div>
        <p className="text-sm font-medium text-slate-700 mb-1">模範解答</p>
        <p className="text-sm text-slate-600 leading-relaxed bg-white rounded-lg p-3 border border-slate-100">
          {modelAnswer}
        </p>
      </div>
    </div>
  );
}
