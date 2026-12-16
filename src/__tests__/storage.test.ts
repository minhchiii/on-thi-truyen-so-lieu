import '@testing-library/jest-dom/vitest';
import { createElement } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import App from '../App';
import { MathText, tokenizeMathText } from '../components/MathText';
import { TheoryView } from '../components/TheoryView';
import { CHAPTERS } from '../data';
import {
  STORAGE_KEY,
  computeProgressSummary,
  getDefaultState,
  gradeExerciseInput,
  gradeQuizQuestion,
  isShortAnswerCorrect,
  loadState,
  normalizeAnswer,
  resetState,
  sanitizeState,
  saveState
} from '../state/storage';

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.dataset.theme = 'light';
});

afterEach(() => {
  cleanup();
});

describe('storage.ts persistence and sanitization', () => {
  it('returns default state when localStorage is empty', () => {
    const state = loadState();
    expect(state).toEqual(getDefaultState('light'));
    expect(state.version).toBe(1);
    expect(state.activeChapterId).toBe('ch1');
    expect(state.activeTab).toBe('theory');
  });

  it('round-trips saveState -> loadState preserving all fields', () => {
    const custom = {
      version: 1 as const,
      theme: 'dark' as const,
      activeChapterId: 'ch3' as const,
      activeTab: 'quiz' as const,
      completedExercises: { 'ch3-ex-1': true },
      exerciseInputs: { 'ch3-ex-1': '1001011' },
      revealedSolutions: { 'ch3-ex-1': true },
      quizAnswers: { 'ch3-q-1': 0, 'ch3-q-2': '101100' },
      quizSubmitted: { 'ch3-q-1': true }
    };

    expect(saveState(custom)).toBe(true);
    expect(loadState()).toEqual(custom);
  });

  it('falls back safely on corrupt JSON, non-objects, and wrong version', () => {
    window.localStorage.setItem(STORAGE_KEY, '{broken json');
    expect(loadState()).toEqual(getDefaultState('light'));

    for (const invalidRaw of ['null', '[]', '123', '"text"']) {
      window.localStorage.setItem(STORAGE_KEY, invalidRaw);
      expect(loadState()).toEqual(getDefaultState('light'));
    }

    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ version: 2, theme: 'dark', activeChapterId: 'ch4' })
    );
    expect(loadState()).toEqual(getDefaultState('light'));
  });

  it('sanitizes malformed fields and blocks prototype-pollution keys while keeping valid entries', () => {
    const raw = JSON.parse(
      '{"version":1,"theme":"blue","activeChapterId":"ch9","activeTab":"unknown","completedExercises":{"ch1-ex-1":true,"bad":123,"__proto__":true},"exerciseInputs":{"ch2-ex-1":"3","bad":99,"constructor":"evil"},"revealedSolutions":{"ch1-ex-1":true,"prototype":true},"quizAnswers":{"q1":1,"q2":"abc","q3":null,"q4":null},"quizSubmitted":{"q1":true,"bad":"yes"}}'
    );

    const sanitized = sanitizeState(raw, 'light');
    expect(sanitized.theme).toBe('light');
    expect(sanitized.activeChapterId).toBe('ch1');
    expect(sanitized.activeTab).toBe('theory');
    expect(sanitized.completedExercises).toEqual({ 'ch1-ex-1': true });
    expect(sanitized.exerciseInputs).toEqual({ 'ch2-ex-1': '3' });
    expect(sanitized.revealedSolutions).toEqual({ 'ch1-ex-1': true });
    expect(sanitized.quizAnswers).toEqual({ q1: 1, q2: 'abc' });
    expect(sanitized.quizSubmitted).toEqual({ q1: true });
    expect(Object.prototype.hasOwnProperty.call(sanitized.completedExercises, '__proto__')).toBe(false);
    expect(Object.prototype.hasOwnProperty.call(sanitized.exerciseInputs, 'constructor')).toBe(false);
  });

  it('resetState clears STORAGE_KEY from localStorage and returns fresh state', () => {
    saveState({
      ...getDefaultState('dark'),
      completedExercises: { 'ch1-ex-1': true }
    });
    expect(window.localStorage.getItem(STORAGE_KEY)).not.toBeNull();

    const reset = resetState('dark');
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
    expect(reset).toEqual(getDefaultState('dark'));
  });
});

describe('grading, normalization, and progress calculation', () => {
  it('normalizes Vietnamese decimal commas and polynomial whitespace', () => {
    expect(normalizeAnswer('  0,875  ')).toBe('0.875');
    expect(normalizeAnswer('1 + x + x^3')).toBe('1+x+x^3');
    expect(normalizeAnswer('1+X+x ^ 3')).toBe('1+x+x^3');
    expect(normalizeAnswer('  Đơn Trị   Hai Chiều ')).toBe('đơn trị hai chiều');
  });

  it('grades MCQ, short-answer with tolerance, and exercise self-check inputs', () => {
    expect(
      gradeQuizQuestion(
        {
          id: 'q-mcq',
          type: 'mcq',
          topic: 'test',
          prompt: 'p',
          options: ['a', 'b'],
          correctIndex: 1,
          explanation: 'e'
        },
        1
      )
    ).toBe(true);

    expect(
      gradeQuizQuestion(
        {
          id: 'q-num',
          type: 'short-answer',
          topic: 'test',
          prompt: 'p',
          acceptedAnswers: ['0.875'],
          numericTolerance: 0.002,
          explanation: 'e'
        },
        '0,874'
      )
    ).toBe(true);

    const ch3Ex1 = CHAPTERS[2].exercises[0];
    expect(gradeExerciseInput(ch3Ex1, '1001011')).toBe(true);
    expect(gradeExerciseInput(ch3Ex1, '1110010')).toBe(false);
  });

  it('handles IEEE 754 tolerance boundaries and leading-dot decimals accurately', () => {
    expect(isShortAnswerCorrect('0.873', ['0.875'], 0.002)).toBe(true);
    expect(isShortAnswerCorrect('0.877', ['0.875'], 0.002)).toBe(true);
    expect(isShortAnswerCorrect('0.8729', ['0.875'], 0.002)).toBe(false);
    expect(isShortAnswerCorrect('.875', ['0.875'], 0.001)).toBe(true);

    const ch2q2 = CHAPTERS[1].quizzes[1];
    expect(gradeQuizQuestion(ch2q2, '0.874')).toBe(true);
    expect(gradeQuizQuestion(ch2q2, '0,874')).toBe(true);
    expect(gradeQuizQuestion(ch2q2, '0.876')).toBe(true);
    expect(gradeQuizQuestion(ch2q2, '.875')).toBe(true);

    const ch4q2 = CHAPTERS[3].quizzes[1];
    expect(gradeQuizQuestion(ch4q2, '0.999')).toBe(true);
    expect(gradeQuizQuestion(ch4q2, '1.001')).toBe(true);
  });

  it('computes overall and per-chapter progress summary accurately', () => {
    const state = {
      ...getDefaultState('light'),
      completedExercises: { 'ch1-ex-1': true, 'ch2-ex-1': true },
      quizAnswers: { 'ch1-q-1': 1 },
      quizSubmitted: { 'ch1-q-1': true }
    };
    const summary = computeProgressSummary(CHAPTERS, state);
    expect(summary.completedExercisesCount).toBe(2);
    expect(summary.submittedQuizzesCount).toBe(1);
    expect(summary.correctQuizzesCount).toBe(1);
    expect(summary.byChapter.ch1.completedExercises).toBe(1);
    expect(summary.byChapter.ch1.correctQuizzes).toBe(1);
  });
});

describe('MathText edge cases', () => {
  it('handles escaped dollar signs and unclosed delimiters without throwing', () => {
    const tokens = tokenizeMathText('Giá \\$50 và $x^2 + 1$ và $unclosed');
    expect(tokens).toEqual([
      { type: 'text', value: 'Giá $50 và ' },
      { type: 'inline', value: 'x^2 + 1' },
      { type: 'text', value: ' và $unclosed' }
    ]);

    const { container } = render(
      createElement(MathText, {
        text: 'Giá \\$50, công thức $I(x) = -\\log_2 p(x)$ và $chưa đóng'
      })
    );
    expect(container.querySelectorAll('.katex').length).toBeGreaterThan(0);
    expect(container.querySelectorAll('.katex-error').length).toBe(0);
    expect(container.textContent).toContain('$50');
    expect(container.textContent).toContain('$chưa đóng');
  });

  it('renders inline markdown (**bold**, *italic*, `code`) safely alongside KaTeX without italicizing arithmetic *', () => {
    const { container } = render(
      createElement(MathText, {
        text: 'Môn **Cơ sở lý thuyết truyền tin** (*Kỹ thuật truyền số liệu*) dùng mã `1001011`, phép nhân 2 * 3 và a * b, cùng công thức $a * b + x^{**}$ và **nhấn mạnh $r$ bit**.'
      })
    );

    expect(container.querySelectorAll('.katex').length).toBeGreaterThan(0);
    expect(container.querySelectorAll('.katex-error').length).toBe(0);
    expect(container.querySelector('annotation')?.textContent).toBe('a * b + x^{**}');
    expect(container.querySelector('strong')?.textContent).toBe('Cơ sở lý thuyết truyền tin');
    expect(container.querySelectorAll('strong').length).toBe(2);
    expect(container.querySelector('em')?.textContent).toBe('Kỹ thuật truyền số liệu');
    expect(container.querySelectorAll('em').length).toBe(1);
    expect(container.querySelector('code')?.textContent).toBe('1001011');
    const clone = container.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('.katex').forEach((el) => el.remove());
    const textOutsideKatex = clone.textContent ?? '';
    expect(textOutsideKatex).toContain('2 * 3');
    expect(textOutsideKatex).toContain('a * b');
    expect(textOutsideKatex).not.toContain('**');
    expect(textOutsideKatex).not.toContain('`');
  });

  it('guards block={true} degenerate $$ inputs without emitting .katex-error', () => {
    for (const input of ['', '   ', '$$', '$$$$', '$$   $$', '$$x^2 + 1']) {
      const { container, unmount } = render(createElement(MathText, { text: input, block: true }));
      expect(container.querySelectorAll('.katex-error').length).toBe(0);
      unmount();
    }

    const { container } = render(createElement(MathText, { text: '$$x^2 + 1$$', block: true }));
    expect(container.querySelectorAll('.katex-display').length).toBe(1);
    expect(container.querySelectorAll('.katex-error').length).toBe(0);
  });

  it('renders all 4 chapters theory, exercises, and quizzes without literal ** or ` leaks or KaTeX errors', () => {
    const stripKatexText = (root: HTMLElement): string => {
      const clone = root.cloneNode(true) as HTMLElement;
      clone.querySelectorAll('.katex').forEach((el) => el.remove());
      return clone.textContent ?? '';
    };

    for (const chapter of CHAPTERS) {
      const { container, unmount } = render(createElement(TheoryView, { chapter }));
      expect(container.querySelectorAll('.katex-error').length).toBe(0);
      const visibleText = stripKatexText(container);
      expect(visibleText).not.toContain('**');
      expect(visibleText).not.toContain('`');
      unmount();

      for (const ex of chapter.exercises) {
        for (const field of [ex.prompt, ex.finalAnswer, ...ex.steps, ...(ex.hint ? [ex.hint] : [])]) {
          const rendered = render(createElement(MathText, { text: field }));
          expect(rendered.container.querySelectorAll('.katex-error').length).toBe(0);
          const text = stripKatexText(rendered.container);
          expect(text).not.toContain('**');
          expect(text).not.toContain('`');
          rendered.unmount();
        }
      }

      for (const q of chapter.quizzes) {
        for (const field of [q.prompt, q.explanation, ...(q.options ?? [])]) {
          const rendered = render(createElement(MathText, { text: field }));
          expect(rendered.container.querySelectorAll('.katex-error').length).toBe(0);
          const text = stripKatexText(rendered.container);
          expect(text).not.toContain('**');
          expect(text).not.toContain('`');
          rendered.unmount();
        }
      }
    }
  }, 30000);
});

describe('<App /> UI interaction and persistence across remount', () => {
  it('persists theme toggle, chapter/tab selection, exercise progress, quiz submission, and reset across remount', () => {
    const firstRender = render(createElement(App));

    // 1. Toggle theme -> dark
    fireEvent.click(screen.getByTestId('theme-toggle'));
    expect(document.documentElement.dataset.theme).toBe('dark');

    // 2. Navigate to Ch.3 & Exercises tab
    fireEvent.click(screen.getByTestId('nav-ch3'));
    fireEvent.click(screen.getByTestId('tab-exercises'));

    // 3. Interact with exercise ch3-ex-1
    fireEvent.change(screen.getByTestId('exercise-input-ch3-ex-1'), {
      target: { value: '1001011' }
    });
    fireEvent.click(screen.getByTestId('exercise-check-ch3-ex-1'));
    expect(screen.getByText(/Chính xác!/)).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('toggle-solution-ch3-ex-1'));
    expect(screen.getByText(/Lời giải từng bước:/)).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('toggle-complete-ch3-ex-1'));
    expect(screen.getByTestId('overall-progress')).toHaveTextContent('BT: 1/');

    // Unmount and remount to simulate browser reload
    firstRender.unmount();
    const secondRender = render(createElement(App));

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(screen.getByRole('heading', { level: 2, name: /Chương 3/ })).toBeInTheDocument();
    expect(screen.getByTestId('exercise-input-ch3-ex-1')).toHaveValue('1001011');
    expect(screen.getByTestId('toggle-complete-ch3-ex-1')).toHaveAttribute('aria-pressed', 'true');

    // 4. Switch to Quiz tab, verify empty submit alert, then answer & submit
    fireEvent.click(screen.getByTestId('tab-quiz'));
    fireEvent.click(screen.getByTestId('quiz-submit-ch3-q-2'));
    expect(screen.getByRole('alert')).toHaveTextContent(
      /Vui lòng chọn hoặc nhập đáp án trước khi kiểm tra/
    );

    fireEvent.click(screen.getByTestId('quiz-option-ch3-q-1-0'));
    fireEvent.change(screen.getByTestId('quiz-input-ch3-q-2'), {
      target: { value: '101100' }
    });
    fireEvent.click(screen.getByTestId('quiz-submit-all'));
    const expectedScoreText = `2/${CHAPTERS[2].quizzes.length} câu đúng`;
    expect(screen.getByTestId('quiz-score-summary')).toHaveTextContent(expectedScoreText);

    // Remount again and verify quiz score persists
    secondRender.unmount();
    render(createElement(App));
    expect(screen.getByTestId('quiz-score-summary')).toHaveTextContent(expectedScoreText);

    // 5. Reset progress via two-step inline confirmation (preserving dark theme)
    fireEvent.click(screen.getByTestId('reset-progress-btn'));
    fireEvent.click(screen.getByTestId('reset-confirm-btn'));
    expect(screen.getByTestId('overall-progress')).toHaveTextContent('Tiến độ: 0/');
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});
