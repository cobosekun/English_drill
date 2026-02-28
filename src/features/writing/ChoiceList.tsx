import { cn } from "@/lib/cn";

interface ChoiceListProps {
  choices: string[];
  selected: string | null;
  onSelect: (choice: string) => void;
  disabled?: boolean;
}

export function ChoiceList({ choices, selected, onSelect, disabled = false }: ChoiceListProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {choices.map((choice, i) => (
        <button
          key={choice}
          onClick={() => onSelect(choice)}
          disabled={disabled}
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-left font-medium transition-all",
            "focus:outline-none focus:ring-2 focus:ring-blue-500",
            "disabled:cursor-not-allowed",
            selected === choice
              ? "border-blue-500 bg-blue-50 text-blue-700"
              : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50"
          )}
        >
          <span className={cn(
            "w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold shrink-0",
            selected === choice
              ? "border-blue-500 bg-blue-500 text-white"
              : "border-slate-300 text-slate-500"
          )}>
            {String.fromCharCode(65 + i)}
          </span>
          {choice}
        </button>
      ))}
    </div>
  );
}
