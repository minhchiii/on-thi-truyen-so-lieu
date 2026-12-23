import { useEffect, useMemo, useState } from 'react';
import type { ChapterContent, QuizQuestion } from '../types/course';
import { gradeQuizQuestion } from '../state/storage';
import { MathText } from './MathText';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

type QuizStatusFilter = 'Tất cả' | 'Chưa làm' | 'Làm sai';
const STATUS_FILTERS: QuizStatusFilter[] = ['Tất cả', 'Chưa làm', 'Làm sai'];

type QuizSourceKindFilter = 'all' | 'exam' | 'slide';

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
  const [sourceKindFilter, setSourceKindFilter] = useState<QuizSourceKindFilter>('all');
  const [selectedExamTag, setSelectedExamTag] = useState<string>('Tất cả');
  const [statusFilter, setStatusFilter] = useState<QuizStatusFilter>('Tất cả');

  useEffect(() => {
    setSourceKindFilter('all');
    setSelectedExamTag('Tất cả');
    setStatusFilter('Tất cả');
    setValidationAlerts({});
  }, [chapter.id]);

  const examTotalCount = useMemo(
    () => chapter.quizzes.filter((q) => (q.sourceKind ?? 'exam') === 'exam').length,
    [chapter.quizzes]
  );
  const slideTotalCount = chapter.quizzes.length - examTotalCount;

  const kindScopedQuizzes = useMemo(
    () =>
      chapter.quizzes.filter((q) => {
        const kind = q.sourceKind ?? 'exam';
        if (sourceKindFilter === 'all') return true;
        return kind === sourceKindFilter;
      }),
    [chapter.quizzes, sourceKindFilter]
  );

  const availableExamTags = useMemo(() => {
    const seen = new Set<string>();
    const tags: string[] = [];
    for (const q of kindScopedQuizzes) {
      for (const t of q.examTags ?? []) {
        if (!seen.has(t)) {
          seen.add(t);
          tags.push(t);
        }
      }
    }
    return tags;
  }, [kindScopedQuizzes]);

  const filteredEntries = useMemo(
    () =>
      chapter.quizzes
        .map((q, index) => ({ q, index }))
        .filter(({ q }) => {
          const kind = q.sourceKind ?? 'exam';
          if (sourceKindFilter !== 'all' && kind !== sourceKindFilter) {
            return false;
          }
          if (selectedExamTag !== 'Tất cả') {
            if (!(q.examTags ?? []).includes(selectedExamTag)) {
              return false;
            }
          }
          const isSub = quizSubmitted[q.id] === true;
          if (statusFilter === 'Chưa làm') {
            return !isSub;
          }
          if (statusFilter === 'Làm sai') {
            return isSub && !gradeQuizQuestion(q, quizAnswers[q.id]);
          }
          return true;
        }),
    [chapter.quizzes, sourceKindFilter, selectedExamTag, statusFilter, quizSubmitted, quizAnswers]
  );

  const examEntries = useMemo(
    () => filteredEntries.filter(({ q }) => (q.sourceKind ?? 'exam') === 'exam'),
    [filteredEntries]
  );
  const slideEntries = useMemo(
    () => filteredEntries.filter(({ q }) => q.sourceKind === 'slide'),
    [filteredEntries]
  );

  const visibleQuestionIds = filteredEntries.map(({ q }) => q.id);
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
    onSubmitAllChapter(visibleQuestionIds);
  };

  const handleRetry = () => {
    setValidationAlerts({});
    onRetryChapter(visibleQuestionIds);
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

      <div className="card quiz-filter-bar" data-testid="quiz-filter-bar">
        <div className="filter-control-group">
          <div className="filter-group" role="group" aria-label="Lọc theo nguồn câu hỏi">
            <button
              type="button"
              className={sourceKindFilter === 'all' ? 'filter-btn is-active' : 'filter-btn'}
              data-testid="quiz-kind-filter-all"
              aria-pressed={sourceKindFilter === 'all'}
              onClick={() => {
                setSourceKindFilter('all');
                setSelectedExamTag('Tất cả');
              }}
            >
              Tất cả ({chapter.quizzes.length})
            </button>
            <button
              type="button"
              className={sourceKindFilter === 'exam' ? 'filter-btn is-active' : 'filter-btn'}
              data-testid="quiz-kind-filter-exam"
              aria-pressed={sourceKindFilter === 'exam'}
              onClick={() => {
                setSourceKindFilter('exam');
                setSelectedExamTag('Tất cả');
              }}
            >
              Đề thi thật ({examTotalCount})
            </button>
            <button
              type="button"
              className={sourceKindFilter === 'slide' ? 'filter-btn is-active' : 'filter-btn'}
              data-testid="quiz-kind-filter-slide"
              aria-pressed={sourceKindFilter === 'slide'}
              onClick={() => {
                setSourceKindFilter('slide');
                setSelectedExamTag('Tất cả');
              }}
            >
              Ôn từ Slide ({slideTotalCount})
            </button>
          </div>
        </div>

        <div className="filter-control-group">
          <label className="filter-label" htmlFor="quiz-exam-select">
            Bộ đề:
          </label>
          <select
            id="quiz-exam-select"
            className="filter-select"
            data-testid="quiz-exam-filter"
            value={selectedExamTag}
            onChange={(e) => setSelectedExamTag(e.target.value)}
          >
            <option value="Tất cả">Tất cả ({kindScopedQuizzes.length})</option>
            {availableExamTags.map((tag) => {
              const count = kindScopedQuizzes.filter((q) => (q.examTags ?? []).includes(tag)).length;
              return (
                <option key={tag} value={tag}>
                  {tag} ({count})
                </option>
              );
            })}
          </select>
        </div>

        <div className="filter-control-group">
          <div className="filter-group" role="group" aria-label="Lọc theo trạng thái làm bài">
            {STATUS_FILTERS.map((st) => (
              <button
                key={st}
                type="button"
                className={statusFilter === st ? 'filter-btn is-active' : 'filter-btn'}
                data-testid={`quiz-status-filter-${st}`}
                aria-pressed={statusFilter === st}
                onClick={() => setStatusFilter(st)}
              >
                {st}
              </button>
            ))}
          </div>
          <span className="filter-count" data-testid="quiz-filtered-count">
            Hiển thị {filteredEntries.length} / {chapter.quizzes.length} câu
          </span>
        </div>
      </div>

      {filteredEntries.length === 0 && (
        <div className="card quiz-empty-card" data-testid="quiz-empty-state">
          <p style={{ margin: '0 0 0.75rem' }}>Không có câu hỏi nào khớp với bộ lọc hiện tại.</p>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setSourceKindFilter('all');
              setSelectedExamTag('Tất cả');
              setStatusFilter('Tất cả');
            }}
          >
            Hiển thị lại tất cả câu hỏi
          </button>
        </div>
      )}

      {[
        {
          key: 'exam',
          title: `Phần 1: Đề thi thật — Nguyên văn (${examEntries.length} câu)`,
          entries: examEntries,
          sectionTestId: 'quiz-section-exam'
        },
        {
          key: 'slide',
          title: `Phần 2: Câu hỏi ôn tập từ Slide & tài liệu Chương ${chapter.number} (${slideEntries.length} câu)`,
          entries: slideEntries,
          sectionTestId: 'quiz-section-slide'
        }
      ]
        .filter((group) => group.entries.length > 0)
        .map((group) => (
          <section key={group.key} className="view-stack" data-testid={group.sectionTestId}>
            <div className="quiz-section-divider">{group.title}</div>
            {group.entries.map(({ q }, localIdx) => {
              const isSubmitted = quizSubmitted[q.id] === true;
              const userAnswer = quizAnswers[q.id];
              const isCorrect = isSubmitted && gradeQuizQuestion(q, userAnswer);
              const showAlert = validationAlerts[q.id] === true && !isSubmitted;
              const labelNum = localIdx + 1;

              return (
                <article key={q.id} className="card" data-testid={`quiz-card-${q.id}`}>
                  <div className="card-meta-row">
                    <h3 className="card-title">Câu {labelNum}</h3>
                    <div className="chip-row">
                      <span className="chip">{q.topic}</span>
                      <span className="chip">
                        {q.type === 'mcq' ? 'Trắc nghiệm' : 'Điền đáp án'}
                      </span>
                    </div>
                  </div>

                  <div className="prompt-box">
                    <MathText text={q.prompt} />
                  </div>

                  {q.type === 'mcq' && q.options && (
                    <div
                      className="quiz-options"
                      role="group"
                      aria-label={`Các lựa chọn cho câu ${labelNum}`}
                    >
                      {q.options.map((opt, optIdx) => {
                        const isSelected = userAnswer === optIdx;
                        const isRightOpt = optIdx === q.correctIndex;
                        let cls = 'quiz-option-btn';
                        let tagLabel: string | null = null;
                        let tagCls = 'quiz-option-tag';
                        if (isSubmitted) {
                          if (isRightOpt) {
                            cls += ' is-correct';
                            tagCls += ' is-correct-tag';
                            tagLabel = isSelected ? '✓ Bạn chọn · Đúng' : '✓ Đáp án đúng';
                          } else if (isSelected) {
                            cls += ' is-wrong';
                            tagCls += ' is-wrong-tag';
                            tagLabel = '✗ Bạn chọn';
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
                            <span className="quiz-option-main">
                              <span className="quiz-option-letter">
                                {OPTION_LETTERS[optIdx] ?? `${optIdx + 1}`}.
                              </span>
                              <span>
                                <MathText text={opt} />
                              </span>
                            </span>
                            {tagLabel && <span className={tagCls}>{tagLabel}</span>}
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

                  {!isSubmitted && q.type === 'short-answer' && (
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
                        className={
                          isCorrect ? 'feedback-banner is-correct' : 'feedback-banner is-wrong'
                        }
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

                  {q.sourceRef && (
                    <div className="source-meta" data-testid={`quiz-source-${q.id}`}>
                      Nguồn: {q.sourceRef}
                    </div>
                  )}
                </article>
              );
            })}
          </section>
        ))}
    </div>
  );
}
