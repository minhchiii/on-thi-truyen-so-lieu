import type { QuizQuestion } from '../types/course';

export interface ExamQuizMeta {
  sourceRef?: string;
  examTags: string[];
  explanation?: string;
}

export type ExamQuizMetaMap = Record<string, ExamQuizMeta>;

export function mergeQuizBank(
  base: QuizQuestion[],
  meta: ExamQuizMetaMap,
  extra: QuizQuestion[]
): QuizQuestion[] {
  return [
    ...base.map((q) => (meta[q.id] ? { ...q, ...meta[q.id] } : q)),
    ...extra
  ];
}
