"use client";

import { useState, useEffect, useCallback } from "react";
import { getItem, setItem } from "@/lib/localStorage";
import { vocabularyWordBank } from "@/data/vocabularyWords";
import type { VocabularyWord, VocabularyStore, StudyRecord } from "@/types/vocabulary";

const STORAGE_KEY = "english-study:vocabulary:v2";

const SEED_DATE = "2024-01-01T00:00:00.000Z";

const DEFAULT_WORDS: VocabularyWord[] = vocabularyWordBank.map((w, i) => ({
  id: `seed-${i}`,
  english: w.english,
  japanese: w.japanese,
  example: w.example,
  level: w.level,
  createdAt: SEED_DATE,
}));

const DEFAULT_STORE: VocabularyStore = { words: DEFAULT_WORDS, records: [] };

export function useVocabulary() {
  const [store, setStore] = useState<VocabularyStore>(DEFAULT_STORE);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = getItem<VocabularyStore>(STORAGE_KEY, DEFAULT_STORE);
    setStore(saved);
    setLoaded(true);
  }, []);

  const persist = useCallback((next: VocabularyStore) => {
    setStore(next);
    setItem(STORAGE_KEY, next);
  }, []);

  const addWord = useCallback((word: Omit<VocabularyWord, "id" | "createdAt">) => {
    const next: VocabularyStore = {
      ...store,
      words: [
        ...store.words,
        { ...word, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
      ],
    };
    persist(next);
  }, [store, persist]);

  const removeWord = useCallback((id: string) => {
    const next: VocabularyStore = {
      ...store,
      words: store.words.filter((w) => w.id !== id),
      records: store.records.filter((r) => r.wordId !== id),
    };
    persist(next);
  }, [store, persist]);

  const recordStudy = useCallback((wordId: string, result: "known" | "unknown") => {
    const record: StudyRecord = { wordId, result, reviewedAt: new Date().toISOString() };
    const next: VocabularyStore = { ...store, records: [...store.records, record] };
    persist(next);
  }, [store, persist]);

  const getWordStats = useCallback((wordId: string) => {
    const wordRecords = store.records.filter((r) => r.wordId === wordId);
    const known = wordRecords.filter((r) => r.result === "known").length;
    const unknown = wordRecords.filter((r) => r.result === "unknown").length;
    return { total: wordRecords.length, known, unknown };
  }, [store.records]);

  return {
    words: store.words,
    records: store.records,
    loaded,
    addWord,
    removeWord,
    recordStudy,
    getWordStats,
  };
}
