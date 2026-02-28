import { cn } from "@/lib/cn";
import type { EikenLevel } from "@/types/vocabulary";

interface PassageDisplayProps {
  passage: string;
  level: EikenLevel;
}

const LEVEL_COLORS: Record<EikenLevel, string> = {
  "5級":  "bg-slate-100 text-slate-700",
  "4級":  "bg-blue-100 text-blue-700",
  "3級":  "bg-green-100 text-green-700",
  "準2級": "bg-yellow-100 text-yellow-700",
  "2級":  "bg-orange-100 text-orange-700",
  "準1級": "bg-rose-100 text-rose-700",
  "1級":  "bg-purple-100 text-purple-700",
};

export function PassageDisplay({ passage, level }: PassageDisplayProps) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-sm font-medium text-slate-600">レベル:</span>
        <span className={cn("text-xs font-bold px-2.5 py-0.5 rounded-full", LEVEL_COLORS[level])}>
          英検 {level}
        </span>
      </div>
      <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
        <p className="text-slate-800 leading-relaxed text-base">{passage}</p>
      </div>
    </div>
  );
}
