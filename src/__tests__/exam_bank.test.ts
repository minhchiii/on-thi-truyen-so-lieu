import '@testing-library/jest-dom/vitest';
import { createElement } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import katex from 'katex';
import { afterEach, describe, expect, it } from 'vitest';
import { QuizView } from '../components/QuizView';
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
    expect(screen.getByTestId('quiz-filtered-count')).toHaveTextContent(
      `Hiển thị ${ch1.quizzes.length} / ${ch1.quizzes.length} câu`
    );
    expect(screen.getByTestId(`quiz-source-${ch1.quizzes[0].id}`)).toHaveTextContent('Nguồn:');

    const examSelect = screen.getByTestId('quiz-exam-filter') as HTMLSelectElement;
    fireEvent.change(examSelect, { target: { value: 'Đề thi K17' } });
    const k17Expected = ch1.quizzes.filter((q) => (q.examTags ?? []).includes('Đề thi K17')).length;
    expect(screen.getByTestId('quiz-filtered-count')).toHaveTextContent(
      `Hiển thị ${k17Expected} / ${ch1.quizzes.length} câu`
    );

    fireEvent.change(examSelect, { target: { value: 'Tất cả' } });
    fireEvent.click(screen.getByTestId('quiz-status-filter-Làm sai'));
    expect(screen.getByTestId('quiz-filtered-count')).toHaveTextContent(
      `Hiển thị 1 / ${ch1.quizzes.length} câu`
    );
  });
});
