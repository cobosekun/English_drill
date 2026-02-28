import type { EikenLevel } from "./vocabulary";

export type ReadingQuestion = {
  passage: string;
  modelAnswer: string;
  level: EikenLevel;
  explanation: string;
};
