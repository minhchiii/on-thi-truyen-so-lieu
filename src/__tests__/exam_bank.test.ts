import '@testing-library/jest-dom/vitest';
import { createElement } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import katex from 'katex';
import { afterEach, describe, expect, it } from 'vitest';
import { QuizView } from '../components/QuizView';
import App from '../App';
import { tokenizeMathText } from '../components/MathText';
import { CHAPTERS } from '../data';
import { gradeQuizQuestion } from '../state/storage';

afterEach(() => {
  cleanup();
});

describe('Full OCR Exam Bank Integrity & KaTeX Validation (Ch 1–Ch 4)', () => {
  it('enforces unique safe IDs, non-empty sourceRef/examTags, valid grading, and strict KaTeX across all 4 chapters', () => {
    const seenIds = new Set<string>();
    const safeIdRe = /^[a-z0-9-]+$/;

    for (const ch of CHAPTERS) {
      expect(ch.quizzes.length).toBeGreaterThanOrEqual(23);
      for (const q of ch.quizzes) {
        expect(q.id).toMatch(safeIdRe);
        expect(seenIds.has(q.id)).toBe(false);
        seenIds.add(q.id);

        expect(q.sourceRef && q.sourceRef.trim().length > 0).toBe(true);
        expect(q.sourceRef).not.toMatch(/[$`*]|\*{2}/);
        expect(Array.isArray(q.examTags) && q.examTags.length > 0).toBe(true);
        expect(q.topic.trim().length).toBeGreaterThan(0);
        expect(q.topic).not.toMatch(/[$`*]|\*{2}/);
        expect(q.prompt.trim().length).toBeGreaterThan(0);
        expect(q.explanation.trim().length).toBeGreaterThan(0);

        if (q.type === 'mcq') {
          expect(q.options?.length).toBe(4);
          expect(new Set(q.options).size).toBe(4);
          for (const opt of q.options!) {
            expect(opt.trim()).not.toMatch(/^(?:\([A-D]\)|[A-D]\.)\s/);
          }
          expect(q.correctIndex).toBeTypeOf('number');
          expect(gradeQuizQuestion(q, q.correctIndex)).toBe(true);
        } else {
          expect(q.acceptedAnswers?.length).toBeGreaterThanOrEqual(1);
          expect(gradeQuizQuestion(q, q.acceptedAnswers![0])).toBe(true);
        }

        for (const text of [q.prompt, q.explanation, ...(q.options ?? [])]) {
          for (const tok of tokenizeMathText(text)) {
            if (tok.type === 'inline' || tok.type === 'display') {
              expect(() =>
                katex.renderToString(tok.value, {
                  displayMode: tok.type === 'display',
                  throwOnError: true,
                  strict: 'ignore'
                })
              ).not.toThrow();
            }
          }
        }
      }
    }
  });

  it('renders QuizView filter bar, source attribution, and filters cleanly by examTag and status', () => {
    const ch1 = CHAPTERS[0];
    const submitted: Record<string, boolean> = { [ch1.quizzes[0].id]: true };
    const answers: Record<string, number | string> = {
      [ch1.quizzes[0].id]: ch1.quizzes[0].correctIndex === 0 ? 1 : 0
    };

    render(
      createElement(QuizView, {
        chapter: ch1,
        quizAnswers: answers,
        quizSubmitted: submitted,
        onSelectMcqOption: () => {},
        onChangeShortAnswer: () => {},
        onSubmitQuestion: () => {},
        onSubmitAllChapter: () => {},
        onRetryChapter: () => {}
      })
    );

    expect(screen.getByTestId('quiz-filter-bar')).toBeInTheDocument();
    expect(screen.getByTestId('quiz-section-exam')).toBeInTheDocument();
    expect(screen.getByTestId('quiz-section-slide')).toBeInTheDocument();
    expect(screen.getByTestId('quiz-filtered-count')).toHaveTextContent(
      `Hiển thị ${ch1.quizzes.length} / ${ch1.quizzes.length} câu`
    );
    expect(screen.getByTestId(`quiz-source-${ch1.quizzes[0].id}`)).toHaveTextContent('Nguồn:');

    // Wrong option badge & correct option badge must both be explicitly labeled
    expect(screen.getByTestId(`quiz-card-${ch1.quizzes[0].id}`)).toHaveTextContent('✗ Bạn chọn');
    expect(screen.getByTestId(`quiz-card-${ch1.quizzes[0].id}`)).toHaveTextContent('✓ Đáp án đúng');

    // Source kind filter: Đề thi thật hides Slide section completely
    fireEvent.click(screen.getByTestId('quiz-kind-filter-exam'));
    const examCount = ch1.quizzes.filter((q) => q.sourceKind === 'exam').length;
    expect(screen.getByTestId('quiz-filtered-count')).toHaveTextContent(
      `Hiển thị ${examCount} / ${ch1.quizzes.length} câu`
    );
    expect(screen.queryByTestId('quiz-section-slide')).not.toBeInTheDocument();

    const examSelect = screen.getByTestId('quiz-exam-filter') as HTMLSelectElement;
    fireEvent.change(examSelect, { target: { value: 'Đề thi K17' } });
    const k17Expected = ch1.quizzes.filter(
      (q) => q.sourceKind === 'exam' && (q.examTags ?? []).includes('Đề thi K17')
    ).length;
    expect(screen.getByTestId('quiz-filtered-count')).toHaveTextContent(
      `Hiển thị ${k17Expected} / ${ch1.quizzes.length} câu`
    );

    fireEvent.click(screen.getByTestId('quiz-kind-filter-all'));
    fireEvent.click(screen.getByTestId('quiz-status-filter-Làm sai'));
    expect(screen.getByTestId('quiz-filtered-count')).toHaveTextContent(
      `Hiển thị 1 / ${ch1.quizzes.length} câu`
    );
  });

  it('keeps slide-review questions cleanly separated from verbatim real exam papers', () => {
    const ch1 = CHAPTERS[0];
    const ch1q1 = ch1.quizzes.find((q) => q.id === 'ch1-q-1')!;
    expect(ch1q1.sourceKind).toBe('slide');
    expect(ch1q1.sourceRef).not.toContain('dethimau');
    expect(ch1q1.explanation).not.toContain('dethimau');

    const verbatimQ7 = ch1.quizzes.find(
      (q) =>
        q.sourceKind === 'exam' &&
        q.prompt.includes('Tính chất hàm ý của nguồn tin thể hiện dưới hình thức nào sau đây?')
    );
    expect(verbatimQ7).toBeDefined();
    expect(verbatimQ7?.sourceRef).toContain('Đề thi mẫu — Câu 7');

    for (const ch of CHAPTERS) {
      for (const q of ch.quizzes) {
        if (q.sourceKind === 'slide') {
          expect(q.sourceRef).not.toMatch(/dethimau|Đề thi K17|thầy Đoàn|2021-2022/i);
        }
      }
    }
  });

  it('auto-grades MCQ immediately on option click without requiring an extra submit button', () => {
    localStorage.clear();
    render(createElement(App));
    fireEvent.click(screen.getByTestId('tab-quiz'));

    const firstMcq = CHAPTERS[0].quizzes.find((q) => q.type === 'mcq')!;
    expect(screen.queryByTestId(`quiz-submit-${firstMcq.id}`)).not.toBeInTheDocument();

    const wrongIdx = firstMcq.correctIndex === 0 ? 1 : 0;
    fireEvent.click(screen.getByTestId(`quiz-option-${firstMcq.id}-${wrongIdx}`));

    const card = screen.getByTestId(`quiz-card-${firstMcq.id}`);
    expect(card).toHaveTextContent('Chưa đúng');
    expect(card).toHaveTextContent('✗ Bạn chọn');
    expect(card).toHaveTextContent('✓ Đáp án đúng');
  });
});
