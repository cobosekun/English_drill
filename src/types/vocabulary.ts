export type EikenLevel = "5級" | "4級" | "3級" | "準2級" | "2級" | "準1級" | "1級";

export const EIKEN_LEVELS: EikenLevel[] = ["5級", "4級", "3級", "準2級", "2級", "準1級", "1級"];

export type VocabularyWord = {
  id: string;
  english: string;
  japanese: string;
  example?: string;
  level?: EikenLevel;
  createdAt: string;
};

export type StudyRecord = {
  wordId: string;
  reviewedAt: string;
  result: "known" | "unknown";
};

export type VocabularyStore = {
  words: VocabularyWord[];
  records: StudyRecord[];
};
