import type { ChapterContent, ChapterId } from '../types/course';
import { chapter1 } from './chapter1';
import { chapter2 } from './chapter2';
import { chapter3 } from './chapter3';
import { chapter4 } from './chapter4';

export const CHAPTERS: ChapterContent[] = [chapter1, chapter2, chapter3, chapter4];

export function getChapterById(id: ChapterId): ChapterContent {
  return CHAPTERS.find((chapter) => chapter.id === id) ?? chapter1;
}
