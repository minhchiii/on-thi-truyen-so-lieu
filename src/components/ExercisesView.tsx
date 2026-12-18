import { useState } from 'react';
import type { ChapterContent, WorkedExercise } from '../types/course';
import { gradeExerciseInput } from '../state/storage';
import { MathText } from './MathText';

type DifficultyFilter = 'Tất cả' | WorkedExercise['difficulty'];

const DIFFICULTIES: DifficultyFilter[] = ['Tất cả', 'Cơ bản', 'Trung bình', 'Vận dụng'];

export interface ExercisesViewProps {
  chapter: ChapterContent;
  completedExercises: Record<string, boolean>;
  exerciseInputs: Record<string, string>;
  revealedSolutions: Record<string, boolean>;
  onToggleComplete: (exerciseId: string) => void;
  onToggleSolution: (exerciseId: string) => void;
  onChangeExerciseInput: (exerciseId: string, value: string) => void;
}

export function ExercisesView({
  chapter,
  completedExercises,
  exerciseInputs,
  revealedSolutions,
  onToggleComplete,
  onToggleSolution,
  onChangeExerciseInput
}: ExercisesViewProps) {
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('Tất cả');
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [checkedResults, setCheckedResults] = useState<Record<string, boolean | null>>({});

  const completedCount = chapter.exercises.filter(
    (ex) => completedExercises[ex.id] === true
  ).length;

  const filteredExercises =
    difficultyFilter === 'Tất cả'
      ? chapter.exercises
      : chapter.exercises.filter((ex) => ex.difficulty === difficultyFilter);

  const handleToggleHint = (exerciseId: string) => {
    setOpenHints((prev) => ({ ...prev, [exerciseId]: !prev[exerciseId] }));
  };

  const handleCheck = (ex: WorkedExercise) => {
    const result = gradeExerciseInput(ex, exerciseInputs[ex.id]);
    setCheckedResults((prev) => ({ ...prev, [ex.id]: result }));
  };

  return (
    <div className="view-stack">
      <div className="card toolbar-card">
        <strong>
          Hoàn thành: {completedCount} / {chapter.exercises.length} bài tập
        </strong>
        <div className="filter-group" role="group" aria-label="Lọc theo mức độ bài tập">
          {DIFFICULTIES.map((level) => (
            <button
              key={level}
              type="button"
              className={difficultyFilter === level ? 'filter-btn is-active' : 'filter-btn'}
              aria-pressed={difficultyFilter === level}
              onClick={() => setDifficultyFilter(level)}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {filteredExercises.map((ex, index) => {
        const isDone = completedExercises[ex.id] === true;
        const isRevealed = revealedSolutions[ex.id] === true;
        const isHintOpen = openHints[ex.id] === true;
        const checkStatus = checkedResults[ex.id];
        const hasCheck = Boolean(ex.checkPrompt || ex.expectedShortAnswer || ex.acceptedAnswers?.length);

        return (
          <article
            key={ex.id}
            className={isDone ? 'card exercise-card is-completed' : 'card exercise-card'}
            data-testid={`exercise-card-${ex.id}`}
          >
            <div className="card-meta-row">
              <h3 className="card-title">
                Bài {index + 1}: {ex.title}
              </h3>
              <div className="chip-row">
                <span className="chip">{ex.topic}</span>
                <span className="chip">{ex.difficulty}</span>
              </div>
            </div>

            <div className="prompt-box">
              <MathText text={ex.prompt} />
            </div>

            {hasCheck && (
              <div className="self-check-box">
                <div>
                  <strong>Tự kiểm tra nhanh:</strong>{' '}
                  {ex.checkPrompt ? <MathText text={ex.checkPrompt} /> : 'Nhập kết quả của bạn:'}
                </div>
                <div className="input-row">
                  <input
                    type="text"
                    className="text-input"
                    data-testid={`exercise-input-${ex.id}`}
                    value={exerciseInputs[ex.id] ?? ''}
                    placeholder="Nhập đáp án để tự kiểm tra..."
                    onChange={(e) => {
                      onChangeExerciseInput(ex.id, e.target.value);
                      if (checkedResults[ex.id] !== undefined) {
                        setCheckedResults((prev) => ({ ...prev, [ex.id]: null }));
                      }
                    }}
                  />
                  <button
                    type="button"
                    className="btn btn-primary"
                    data-testid={`exercise-check-${ex.id}`}
                    onClick={() => handleCheck(ex)}
                  >
                    Kiểm tra nhanh
                  </button>
                </div>
                {checkStatus === true && (
                  <div className="feedback-banner is-correct" role="status">
                    Chính xác! Bạn có thể xem thêm lời giải từng bước để đối chiếu cách trình bày.
                  </div>
                )}
                {checkStatus === false && (
                  <div className="feedback-banner is-wrong" role="status">
                    Chưa khớp — hãy kiểm tra lại đơn vị/quy ước hoặc xem gợi ý &amp; lời giải chi tiết.
                  </div>
                )}
              </div>
            )}

            <div className="action-row">
              {ex.hint && (
                <button
                  type="button"
                  className="btn"
                  data-testid={`toggle-hint-${ex.id}`}
                  aria-expanded={isHintOpen}
                  onClick={() => handleToggleHint(ex.id)}
                >
                  {isHintOpen ? 'Ẩn gợi ý' : 'Xem gợi ý'}
                </button>
              )}

              <button
                type="button"
                className="btn"
                data-testid={`toggle-solution-${ex.id}`}
                aria-expanded={isRevealed}
                onClick={() => onToggleSolution(ex.id)}
              >
                {isRevealed ? 'Ẩn lời giải' : 'Xem lời giải chi tiết'}
              </button>

              <button
                type="button"
                className={isDone ? 'btn btn-success' : 'btn'}
                data-testid={`toggle-complete-${ex.id}`}
                aria-pressed={isDone}
                onClick={() => onToggleComplete(ex.id)}
              >
                {isDone ? 'Đã hoàn thành ✓' : 'Đánh dấu hoàn thành'}
              </button>
            </div>

            {ex.hint && isHintOpen && (
              <div className="hint-box">
                <strong>Gợi ý: </strong>
                <MathText text={ex.hint} />
              </div>
            )}

            {isRevealed && (
              <div className="solution-box">
                <strong>Lời giải từng bước:</strong>
                <ol className="solution-steps">
                  {ex.steps.map((step, stepIdx) => (
                    <li key={`${ex.id}-step-${stepIdx}`}>
                      <MathText text={step} />
                    </li>
                  ))}
                </ol>
                <div className="final-answer-box">
                  Kết luận: <MathText text={ex.finalAnswer} />
                </div>
              </div>
            )}

            {ex.sourceRef && (
              <div className="source-meta" data-testid={`exercise-source-${ex.id}`}>
                Nguồn: {ex.sourceRef}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
