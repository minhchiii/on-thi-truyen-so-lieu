import { useMemo, useRef, useState } from 'react';
import { CHAPTERS, getChapterById } from './data';
import {
  computeProgressSummary,
  loadState,
  resetState,
  saveState
} from './state/storage';
import type { AppState, ChapterId, TabId } from './types/course';
import { Header } from './components/Header';
import { ChapterNav } from './components/ChapterNav';
import { TheoryView } from './components/TheoryView';
import { ExercisesView } from './components/ExercisesView';
import { QuizView } from './components/QuizView';

function applyThemeToDom(theme: AppState['theme']) {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = theme;
  }
}

export default function App() {
  const [state, setState] = useState<AppState>(() => {
    const initial = loadState();
    applyThemeToDom(initial.theme);
    return initial;
  });

  const stateRef = useRef<AppState>(state);
  stateRef.current = state;

  const updateState = (updater: (prev: AppState) => AppState) => {
    const next = updater(stateRef.current);
    stateRef.current = next;
    applyThemeToDom(next.theme);
    saveState(next);
    setState(next);
  };

  const activeChapter = getChapterById(state.activeChapterId);
  const progress = useMemo(() => computeProgressSummary(CHAPTERS, state), [state]);
  const chStats = progress.byChapter[activeChapter.id];

  const handleToggleTheme = () => {
    updateState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark'
    }));
  };

  const handleResetProgress = () => {
    const currentTheme = stateRef.current.theme;
    const next = resetState(currentTheme);
    stateRef.current = next;
    applyThemeToDom(next.theme);
    saveState(next);
    setState(next);
  };

  const handleSelectChapter = (chapterId: ChapterId) => {
    updateState((prev) => ({
      ...prev,
      activeChapterId: chapterId
    }));
  };

  const handleSelectTab = (tab: TabId) => {
    updateState((prev) => ({
      ...prev,
      activeTab: tab
    }));
  };

  const handleToggleExerciseComplete = (exerciseId: string) => {
    updateState((prev) => ({
      ...prev,
      completedExercises: {
        ...prev.completedExercises,
        [exerciseId]: !prev.completedExercises[exerciseId]
      }
    }));
  };

  const handleToggleExerciseSolution = (exerciseId: string) => {
    updateState((prev) => ({
      ...prev,
      revealedSolutions: {
        ...prev.revealedSolutions,
        [exerciseId]: !prev.revealedSolutions[exerciseId]
      }
    }));
  };

  const handleChangeExerciseInput = (exerciseId: string, value: string) => {
    updateState((prev) => ({
      ...prev,
      exerciseInputs: {
        ...prev.exerciseInputs,
        [exerciseId]: value
      }
    }));
  };

  const handleSelectMcqOption = (questionId: string, optionIndex: number) => {
    updateState((prev) => ({
      ...prev,
      quizAnswers: {
        ...prev.quizAnswers,
        [questionId]: optionIndex
      },
      quizSubmitted: {
        ...prev.quizSubmitted,
        [questionId]: true
      }
    }));
  };

  const handleChangeShortAnswer = (questionId: string, value: string) => {
    updateState((prev) => ({
      ...prev,
      quizAnswers: {
        ...prev.quizAnswers,
        [questionId]: value
      }
    }));
  };

  const handleSubmitQuizQuestion = (questionId: string) => {
    updateState((prev) => ({
      ...prev,
      quizSubmitted: {
        ...prev.quizSubmitted,
        [questionId]: true
      }
    }));
  };

  const handleSubmitAllChapterQuiz = (questionIds: string[]) => {
    updateState((prev) => {
      const nextSubmitted = { ...prev.quizSubmitted };
      for (const id of questionIds) {
        nextSubmitted[id] = true;
      }
      return {
        ...prev,
        quizSubmitted: nextSubmitted
      };
    });
  };

  const handleRetryChapterQuiz = (questionIds: string[]) => {
    updateState((prev) => {
      const nextAnswers = { ...prev.quizAnswers };
      const nextSubmitted = { ...prev.quizSubmitted };
      for (const id of questionIds) {
        delete nextAnswers[id];
        delete nextSubmitted[id];
      }
      return {
        ...prev,
        quizAnswers: nextAnswers,
        quizSubmitted: nextSubmitted
      };
    });
  };

  return (
    <div className="app-root">
      <Header
        theme={state.theme}
        progress={progress}
        onToggleTheme={handleToggleTheme}
        onResetProgress={handleResetProgress}
      />

      <div className="app-shell">
        <ChapterNav
          chapters={CHAPTERS}
          activeChapterId={state.activeChapterId}
          progressByChapter={progress.byChapter}
          onSelectChapter={handleSelectChapter}
        />

        <main className="workspace">
          <div className="chapter-banner">
            <h2 className="chapter-banner-title">{activeChapter.title}</h2>
            <p className="chapter-banner-subtitle">{activeChapter.subtitle}</p>
          </div>

          <div className="tab-bar" role="tablist" aria-label="Nội dung chương">
            <button
              type="button"
              role="tab"
              aria-selected={state.activeTab === 'theory'}
              className={state.activeTab === 'theory' ? 'tab-btn is-active' : 'tab-btn'}
              data-testid="tab-theory"
              onClick={() => handleSelectTab('theory')}
            >
              Lý thuyết &amp; Công thức
              <span className="tab-badge">{activeChapter.sections.length} mục</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={state.activeTab === 'exercises'}
              className={state.activeTab === 'exercises' ? 'tab-btn is-active' : 'tab-btn'}
              data-testid="tab-exercises"
              onClick={() => handleSelectTab('exercises')}
            >
              Bài tập có lời giải
              <span className="tab-badge">
                {chStats.completedExercises}/{chStats.totalExercises}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={state.activeTab === 'quiz'}
              className={state.activeTab === 'quiz' ? 'tab-btn is-active' : 'tab-btn'}
              data-testid="tab-quiz"
              onClick={() => handleSelectTab('quiz')}
            >
              Luyện tập &amp; Kiểm tra
              <span className="tab-badge">
                {chStats.submittedQuizzes}/{chStats.totalQuizzes}
              </span>
            </button>
          </div>

          {state.activeTab === 'theory' && <TheoryView chapter={activeChapter} />}

          {state.activeTab === 'exercises' && (
            <ExercisesView
              chapter={activeChapter}
              completedExercises={state.completedExercises}
              exerciseInputs={state.exerciseInputs}
              revealedSolutions={state.revealedSolutions}
              onToggleComplete={handleToggleExerciseComplete}
              onToggleSolution={handleToggleExerciseSolution}
              onChangeExerciseInput={handleChangeExerciseInput}
            />
          )}

          {state.activeTab === 'quiz' && (
            <QuizView
              chapter={activeChapter}
              quizAnswers={state.quizAnswers}
              quizSubmitted={state.quizSubmitted}
              onSelectMcqOption={handleSelectMcqOption}
              onChangeShortAnswer={handleChangeShortAnswer}
              onSubmitQuestion={handleSubmitQuizQuestion}
              onSubmitAllChapter={handleSubmitAllChapterQuiz}
              onRetryChapter={handleRetryChapterQuiz}
            />
          )}
        </main>
      </div>
    </div>
  );
}
