import type { EikenLevel } from "./vocabulary";

export type SyntaxQuestion = {
  japanese: string;
  answer: string;
  words: string[];
  level: EikenLevel;
  point: string;
  explanation: string;
};
