import { cn } from "@/lib/cn";

interface WordTileProps {
  word: string;
  onClick: () => void;
  variant: "bank" | "selected";
}

export function WordTile({ word, onClick, variant }: WordTileProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-3 py-1.5 rounded-lg border text-sm font-medium transition-all duration-150 select-none",
        variant === "bank"
          ? "border-slate-300 bg-white text-slate-700 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 active:scale-95"
          : "border-blue-400 bg-blue-500 text-white hover:bg-red-400 hover:border-red-400 active:scale-95"
      )}
    >
      {word}
    </button>
  );
}
