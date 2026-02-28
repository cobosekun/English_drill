"use client";

import { Button } from "@/components/ui/Button";

interface AnswerFormProps {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  loading: boolean;
  submitLabel?: string;
}

export function AnswerForm({ value, onChange, onSubmit, loading, submitLabel = "採点する" }: AnswerFormProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium text-slate-700">
        日本語訳を入力してください
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={loading}
        rows={4}
        placeholder="英文を読んで、日本語訳を入力してください…"
        className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none disabled:bg-slate-50 disabled:text-slate-400"
      />
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-400">Cmd/Ctrl + Enter で送信</span>
        <Button onClick={onSubmit} loading={loading}>
          {submitLabel}
        </Button>
      </div>
    </div>
  );
}
