import type {
  AppPersistedState,
  ChapterContent,
  ChapterId,
  QuizQuestion,
  TabId,
  ThemeMode,
  WorkedExercise
} from '../types/course';

export const STORAGE_KEY = 'onthi_tsl_state_v1';

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const VALID_CHAPTER_IDS = new Set<ChapterId>(['ch1', 'ch2', 'ch3', 'ch4']);
const VALID_TAB_IDS = new Set<TabId>(['theory', 'exercises', 'quiz']);
const VALID_THEMES = new Set<ThemeMode>(['light', 'dark']);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sanitizeBooleanMap(value: unknown): Record<string, boolean> {
  if (!isPlainObject(value)) return {};
  const result: Record<string, boolean> = {};
  for (const [key, val] of Object.entries(value)) {
    if (!FORBIDDEN_KEYS.has(key) && typeof val === 'boolean') {
      result[key] = val;
    }
  }
  return result;
}

function sanitizeStringMap(value: unknown): Record<string, string> {
  if (!isPlainObject(value)) return {};
  const result: Record<string, string> = {};
  for (const [key, val] of Object.entries(value)) {
    if (!FORBIDDEN_KEYS.has(key) && typeof val === 'string') {
      result[key] = val;
    }
  }
  return result;
}

function sanitizeQuizAnswerMap(value: unknown): Record<string, number | string> {
  if (!isPlainObject(value)) return {};
  const result: Record<string, number | string> = {};
  for (const [key, val] of Object.entries(value)) {
    if (FORBIDDEN_KEYS.has(key)) continue;
    if ((typeof val === 'number' && Number.isFinite(val)) || typeof val === 'string') {
      result[key] = val;
    }
  }
  return result;
}

export function detectSystemTheme(): ThemeMode {
  try {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
  } catch {
    // Ignore matchMedia errors in restricted environments
  }
  return 'light';
}

export function getDefaultState(theme?: ThemeMode): AppPersistedState {
  return {
    version: 1,
    theme: theme ?? 'light',
    activeChapterId: 'ch1',
    activeTab: 'theory',
    completedExercises: {},
    exerciseInputs: {},
    revealedSolutions: {},
    quizAnswers: {},
    quizSubmitted: {}
  };
}

export function sanitizeState(raw: unknown, fallbackTheme?: ThemeMode): AppPersistedState {
  const defaultTheme = fallbackTheme ?? 'light';
  if (!isPlainObject(raw) || raw.version !== 1) {
    return getDefaultState(defaultTheme);
  }

  const theme =
    typeof raw.theme === 'string' && VALID_THEMES.has(raw.theme as ThemeMode)
      ? (raw.theme as ThemeMode)
      : defaultTheme;

  const activeChapterId =
    typeof raw.activeChapterId === 'string' &&
    VALID_CHAPTER_IDS.has(raw.activeChapterId as ChapterId)
      ? (raw.activeChapterId as ChapterId)
      : 'ch1';

  const activeTab =
    typeof raw.activeTab === 'string' && VALID_TAB_IDS.has(raw.activeTab as TabId)
      ? (raw.activeTab as TabId)
      : 'theory';

  return {
    version: 1,
    theme,
    activeChapterId,
    activeTab,
    completedExercises: sanitizeBooleanMap(raw.completedExercises),
    exerciseInputs: sanitizeStringMap(raw.exerciseInputs),
    revealedSolutions: sanitizeBooleanMap(raw.revealedSolutions),
    quizAnswers: sanitizeQuizAnswerMap(raw.quizAnswers),
    quizSubmitted: sanitizeBooleanMap(raw.quizSubmitted)
  };
}

export function loadState(): AppPersistedState {
  const fallbackTheme = detectSystemTheme();
  if (typeof window === 'undefined') {
    return getDefaultState(fallbackTheme);
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return getDefaultState(fallbackTheme);
    }
    const parsed: unknown = JSON.parse(raw);
    return sanitizeState(parsed, fallbackTheme);
  } catch {
    return getDefaultState(fallbackTheme);
  }
}

export function saveState(state: AppPersistedState): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function resetState(theme?: ThemeMode): AppPersistedState {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignore storage removal errors
  }
  return getDefaultState(theme ?? 'light');
}

export function normalizeAnswer(value: string): string {
  let normalized = value.trim().replace(/\s+/g, ' ').toLowerCase();
  // Convert Vietnamese decimal commas inside numbers (e.g. "1,443" -> "1.443", "86,83%" -> "86.83%")
  normalized = normalized.replace(/(\d),(\d)/g, '$1.$2');
  // Normalize whitespace around polynomial/math operators (+, ^, =, binary -)
  normalized = normalized
    .replace(/\s*([+^=])\s*/g, '$1')
    .replace(/([a-z0-9)])\s*-\s*([a-z0-9(])/g, '$1-$2');
  return normalized;
}

function parseFiniteNumeric(normalized: string): number | null {
  if (!normalized) return null;
  if (!/^-?(?:\d+(?:\.\d+)?|\.\d+)$/.test(normalized)) return null;
  const num = Number(normalized);
  return Number.isFinite(num) ? num : null;
}

const FLOAT_EPSILON = 1e-12;

export function isShortAnswerCorrect(
  input: string,
  acceptedAnswers: string[],
  numericTolerance?: number
): boolean {
  const normalizedInput = normalizeAnswer(input);
  if (!normalizedInput) return false;

  const inputNum = numericTolerance !== undefined ? parseFiniteNumeric(normalizedInput) : null;

  for (const accepted of acceptedAnswers) {
    const normalizedAccepted = normalizeAnswer(accepted);
    if (!normalizedAccepted) continue;
    if (normalizedInput === normalizedAccepted) {
      return true;
    }
    if (numericTolerance !== undefined && inputNum !== null) {
      const acceptedNum = parseFiniteNumeric(normalizedAccepted);
      if (
        acceptedNum !== null &&
        numericTolerance >= 0 &&
        Math.abs(inputNum - acceptedNum) <=
          numericTolerance + FLOAT_EPSILON * Math.max(1, Math.abs(inputNum), Math.abs(acceptedNum))
      ) {
        return true;
      }
    }
  }

  return false;
}

export function gradeQuizQuestion(
  question: QuizQuestion,
  answer: number | string | undefined
): boolean {
  if (question.type === 'mcq') {
    return typeof answer === 'number' && answer === question.correctIndex;
  }
  return (
    typeof answer === 'string' &&
    isShortAnswerCorrect(answer, question.acceptedAnswers ?? [], question.numericTolerance)
  );
}

export function gradeExerciseInput(
  exercise: WorkedExercise,
  input: string | undefined
): boolean | null {
  const accepted = [
    ...(exercise.expectedShortAnswer ? [exercise.expectedShortAnswer] : []),
    ...(exercise.acceptedAnswers ?? [])
  ];
  if (accepted.length === 0) return null;
  return isShortAnswerCorrect(input ?? '', accepted, exercise.numericTolerance);
}

export interface ChapterProgressSummary {
  chapterId: ChapterId;
  completedExercises: number;
  totalExercises: number;
  submittedQuizzes: number;
  correctQuizzes: number;
  totalQuizzes: number;
}

export interface ProgressSummary {
  completedExercisesCount: number;
  totalExercisesCount: number;
  submittedQuizzesCount: number;
  correctQuizzesCount: number;
  totalQuizzesCount: number;
  totalItemsCount: number;
  doneItemsCount: number;
  overallPercent: number;
  byChapter: Record<ChapterId, ChapterProgressSummary>;
}

export function computeProgressSummary(
  chapters: ChapterContent[],
  state: AppPersistedState
): ProgressSummary {
  let completedExercisesCount = 0;
  let totalExercisesCount = 0;
  let submittedQuizzesCount = 0;
  let correctQuizzesCount = 0;
  let totalQuizzesCount = 0;

  const byChapter = {} as Record<ChapterId, ChapterProgressSummary>;

  for (const chapter of chapters) {
    const chCompletedEx = chapter.exercises.filter(
      (ex) => state.completedExercises[ex.id] === true
    ).length;
    const chTotalEx = chapter.exercises.length;

    let chSubmittedQuiz = 0;
    let chCorrectQuiz = 0;
    for (const q of chapter.quizzes) {
      if (state.quizSubmitted[q.id] === true) {
        chSubmittedQuiz += 1;
        if (gradeQuizQuestion(q, state.quizAnswers[q.id])) {
          chCorrectQuiz += 1;
        }
      }
    }
    const chTotalQuiz = chapter.quizzes.length;

    completedExercisesCount += chCompletedEx;
    totalExercisesCount += chTotalEx;
    submittedQuizzesCount += chSubmittedQuiz;
    correctQuizzesCount += chCorrectQuiz;
    totalQuizzesCount += chTotalQuiz;

    byChapter[chapter.id] = {
      chapterId: chapter.id,
      completedExercises: chCompletedEx,
      totalExercises: chTotalEx,
      submittedQuizzes: chSubmittedQuiz,
      correctQuizzes: chCorrectQuiz,
      totalQuizzes: chTotalQuiz
    };
  }

  const totalItemsCount = totalExercisesCount + totalQuizzesCount;
  const doneItemsCount = completedExercisesCount + submittedQuizzesCount;
  const overallPercent =
    totalItemsCount > 0 ? Math.round((doneItemsCount / totalItemsCount) * 100) : 0;

  return {
    completedExercisesCount,
    totalExercisesCount,
    submittedQuizzesCount,
    correctQuizzesCount,
    totalQuizzesCount,
    totalItemsCount,
    doneItemsCount,
    overallPercent,
    byChapter
  };
}
