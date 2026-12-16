import { useState } from 'react';
import type { ChapterContent, QuizQuestion } from '../types/course';
import { gradeQuizQuestion } from '../state/storage';
import { MathText } from './MathText';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

export interface QuizViewProps {
  chapter: ChapterContent;
  quizAnswers: Record<string, number | string>;
  quizSubmitted: Record<string, boolean>;
  onSelectMcqOption: (questionId: string, optionIndex: number) => void;
  onChangeShortAnswer: (questionId: string, value: string) => void;
  onSubmitQuestion: (questionId: string) => void;
  onSubmitAllChapter: (questionIds: string[]) => void;
  onRetryChapter: (questionIds: string[]) => void;
}

function isAnswerProvided(question: QuizQuestion, answer: number | string | undefined): boolean {
  if (question.type === 'mcq') {
    return typeof answer === 'number' && Number.isInteger(answer);
  }
  return typeof answer === 'string' && answer.trim().length > 0;
}

export function QuizView({
  chapter,
  quizAnswers,
  quizSubmitted,
  onSelectMcqOption,
  onChangeShortAnswer,
  onSubmitQuestion,
  onSubmitAllChapter,
  onRetryChapter
}: QuizViewProps) {
  const [validationAlerts, setValidationAlerts] = useState<Record<string, boolean>>({});

  const questionIds = chapter.quizzes.map((q) => q.id);
  const submittedCount = chapter.quizzes.filter((q) => quizSubmitted[q.id] === true).length;
  const correctCount = chapter.quizzes.filter(
    (q) => quizSubmitted[q.id] === true && gradeQuizQuestion(q, quizAnswers[q.id])
  ).length;
  const scorePercent =
    submittedCount > 0 ? Math.round((correctCount / chapter.quizzes.length) * 100) : 0;

  const handleSubmitSingle = (question: QuizQuestion) => {
    const answer = quizAnswers[question.id];
    if (!isAnswerProvided(question, answer)) {
      setValidationAlerts((prev) => ({ ...prev, [question.id]: true }));
      return;
    }
    setValidationAlerts((prev) => ({ ...prev, [question.id]: false }));
    onSubmitQuestion(question.id);
  };

  const handleSubmitAll = () => {
    setValidationAlerts({});
    onSubmitAllChapter(questionIds);
  };

  const handleRetry = () => {
    setValidationAlerts({});
    onRetryChapter(questionIds);
  };

  return (
    <div className="view-stack">
      <div className="card quiz-summary-card" data-testid="quiz-score-summary">
        <div className="quiz-score-text">
          Kết quả chương: {correctCount}/{chapter.quizzes.length} câu đúng (Đã nộp{' '}
          {submittedCount}/{chapter.quizzes.length}
          {submittedCount > 0 ? ` — ${scorePercent}%` : ''})
        </div>
        <div className="header-btn-group">
          <button
            type="button"
            className="btn btn-primary"
            data-testid="quiz-submit-all"
            onClick={handleSubmitAll}
          >
            Nộp tất cả câu hỏi
          </button>
          <button
            type="button"
            className="btn"
            data-testid="quiz-retry-btn"
            onClick={handleRetry}
          >
            Làm lại chương này
          </button>
        </div>
      </div>

      {chapter.quizzes.map((q, index) => {
        const isSubmitted = quizSubmitted[q.id] === true;
        const userAnswer = quizAnswers[q.id];
        const isCorrect = isSubmitted && gradeQuizQuestion(q, userAnswer);
        const showAlert = validationAlerts[q.id] === true && !isSubmitted;

        return (
          <article key={q.id} className="card" data-testid={`quiz-card-${q.id}`}>
            <div className="card-meta-row">
              <h3 className="card-title">Câu {index + 1}</h3>
              <div className="chip-row">
                <span className="chip">{q.topic}</span>
                <span className="chip">
                  {q.type === 'mcq' ? 'Trắc nghiệm' : 'Điền đáp án'}
                </span>
                {q.sourceRef && <span className="chip">{q.sourceRef}</span>}
              </div>
            </div>

            <div className="prompt-box">
              <MathText text={q.prompt} />
            </div>

            {q.type === 'mcq' && q.options && (
              <div className="quiz-options" role="group" aria-label={`Các lựa chọn cho câu ${index + 1}`}>
                {q.options.map((opt, optIdx) => {
                  const isSelected = userAnswer === optIdx;
                  let cls = 'quiz-option-btn';
                  if (isSubmitted) {
                    if (optIdx === q.correctIndex) {
                      cls += ' is-correct';
                    } else if (isSelected && optIdx !== q.correctIndex) {
                      cls += ' is-wrong';
                    }
                  } else if (isSelected) {
                    cls += ' is-selected';
                  }

                  return (
                    <button
                      key={`${q.id}-opt-${optIdx}`}
                      type="button"
                      className={cls}
                      data-testid={`quiz-option-${q.id}-${optIdx}`}
                      aria-pressed={isSelected}
                      disabled={isSubmitted}
                      onClick={() => {
                        setValidationAlerts((prev) => ({ ...prev, [q.id]: false }));
                        onSelectMcqOption(q.id, optIdx);
                      }}
                    >
                      <span className="quiz-option-letter">
                        {OPTION_LETTERS[optIdx] ?? `${optIdx + 1}`}.
                      </span>
                      <span>
                        <MathText text={opt} />
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {q.type === 'short-answer' && (
              <div className="input-row">
                <input
                  type="text"
                  className="text-input"
                  data-testid={`quiz-input-${q.id}`}
                  value={typeof userAnswer === 'string' ? userAnswer : ''}
                  disabled={isSubmitted}
                  placeholder="Nhập đáp án (ví dụ: 1001011 hoặc 0.875)"
                  onChange={(e) => {
                    if (validationAlerts[q.id]) {
                      setValidationAlerts((prev) => ({ ...prev, [q.id]: false }));
                    }
                    onChangeShortAnswer(q.id, e.target.value);
                  }}
                />
              </div>
            )}

            {!isSubmitted && (
              <div className="action-row">
                <button
                  type="button"
                  className="btn btn-primary"
                  data-testid={`quiz-submit-${q.id}`}
                  onClick={() => handleSubmitSingle(q)}
                >
                  Kiểm tra câu này
                </button>
              </div>
            )}

            {showAlert && (
              <div className="alert-banner" role="alert">
                Vui lòng chọn hoặc nhập đáp án trước khi kiểm tra.
              </div>
            )}

            {isSubmitted && (
              <div className="quiz-explanation">
                <div
                  className={isCorrect ? 'feedback-banner is-correct' : 'feedback-banner is-wrong'}
                  style={{ marginTop: 0, marginBottom: '0.5rem' }}
                >
                  {isCorrect ? 'Chính xác' : 'Chưa đúng'}
                  {!isCorrect && q.type === 'short-answer' && q.acceptedAnswers?.[0]
                    ? ` — Đáp án đúng: ${q.acceptedAnswers[0]}`
                    : ''}
                </div>
                <div>
                  <strong>Giải thích: </strong>
                  <MathText text={q.explanation} />
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
