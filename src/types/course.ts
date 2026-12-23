export type ChapterId = 'ch1' | 'ch2' | 'ch3' | 'ch4';

export type TabId = 'theory' | 'exercises' | 'quiz';

export type ThemeMode = 'light' | 'dark';

export type DiagramId =
  | 'httt-block'
  | 'httt-5-block'
  | 'channel-venn'
  | 'huffman-tree'
  | 'noise-sphere';

export interface FormulaItem {
  id: string;
  code?: string;
  label: string;
  equation: string;
  unit?: string;
  description: string;
  note?: string;
}

export interface TheorySection {
  id: string;
  code: string;
  title: string;
  summary: string;
  keyPoints: string[];
  formulas: FormulaItem[];
  notes?: string[];
  diagramId?: DiagramId;
}

export interface WorkedExercise {
  id: string;
  title: string;
  topic: string;
  difficulty: 'Cơ bản' | 'Trung bình' | 'Vận dụng';
  prompt: string;
  hint?: string;
  checkPrompt?: string;
  expectedShortAnswer?: string;
  acceptedAnswers?: string[];
  numericTolerance?: number;
  steps: string[];
  finalAnswer: string;
  sourceRef?: string;
}

export interface QuizQuestion {
  id: string;
  type: 'mcq' | 'short-answer';
  topic: string;
  prompt: string;
  options?: string[];
  correctIndex?: number;
  acceptedAnswers?: string[];
  numericTolerance?: number;
  explanation: string;
  sourceRef?: string;
  examTags?: string[];
  sourceKind?: 'exam' | 'slide';
}

export interface ChapterContent {
  id: ChapterId;
  number: 1 | 2 | 3 | 4;
  title: string;
  subtitle: string;
  overview: string;
  sections: TheorySection[];
  exercises: WorkedExercise[];
  quizzes: QuizQuestion[];
}

export interface AppPersistedState {
  version: 1;
  theme: ThemeMode;
  activeChapterId: ChapterId;
  activeTab: TabId;
  completedExercises: Record<string, boolean>;
  exerciseInputs: Record<string, string>;
  revealedSolutions: Record<string, boolean>;
  quizAnswers: Record<string, number | string>;
  quizSubmitted: Record<string, boolean>;
}

export type AppState = AppPersistedState;
