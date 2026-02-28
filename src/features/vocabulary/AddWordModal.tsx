"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { EIKEN_LEVELS } from "@/types/vocabulary";
import type { EikenLevel } from "@/types/vocabulary";

interface AddWordModalProps {
  onAdd: (word: { english: string; japanese: string; example?: string; level?: EikenLevel }) => void;
  onClose: () => void;
}

export function AddWordModal({ onAdd, onClose }: AddWordModalProps) {
  const [english, setEnglish] = useState("");
  const [japanese, setJapanese] = useState("");
  const [example, setExample] = useState("");
  const [level, setLevel] = useState<EikenLevel | "">("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!english.trim() || !japanese.trim()) return;
    onAdd({
      english: english.trim(),
      japanese: japanese.trim(),
      example: example.trim() || undefined,
      level: level || undefined,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-bold text-slate-800 mb-4">単語を追加</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">英語 *</label>
            <input
              type="text"
              value={english}
              onChange={(e) => setEnglish(e.target.value)}
              placeholder="e.g. eloquent"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">日本語 *</label>
            <input
              type="text"
              value={japanese}
              onChange={(e) => setJapanese(e.target.value)}
              placeholder="e.g. 雄弁な"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">英検レベル（任意）</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as EikenLevel | "")}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="">選択しない</option>
              {EIKEN_LEVELS.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">例文（任意）</label>
            <input
              type="text"
              value={example}
              onChange={(e) => setExample(e.target.value)}
              placeholder="e.g. She gave an eloquent speech."
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
              キャンセル
            </Button>
            <Button type="submit" disabled={!english.trim() || !japanese.trim()} className="flex-1">
              追加
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
