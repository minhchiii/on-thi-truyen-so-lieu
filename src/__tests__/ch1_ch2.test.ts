import '@testing-library/jest-dom/vitest';
import { createElement } from 'react';
import { cleanup, render } from '@testing-library/react';
import katex from 'katex';
import { afterEach, describe, expect, it } from 'vitest';
import { MathText, tokenizeMathText } from '../components/MathText';
import { TheoryView } from '../components/TheoryView';
import { chapter1 } from '../data/chapter1';
import { chapter2 } from '../data/chapter2';
import { gradeExerciseInput, gradeQuizQuestion } from '../state/storage';
import type { ChapterContent } from '../types/course';

afterEach(() => {
  cleanup();
});

type Unit = 'Bit' | 'Nat' | 'Hart';

function logUnit(x: number, unit: Unit): number {
  if (unit === 'Bit') return Math.log2(x);
  if (unit === 'Nat') return Math.log(x);
  return Math.log10(x);
}

function info(p: number, unit: Unit = 'Bit'): number {
  return -logUnit(p, unit);
}

function entropy(probs: number[], unit: Unit = 'Bit'): number {
  const sum = probs.reduce((acc, p) => acc + p, 0);
  expect(Math.abs(sum - 1)).toBeLessThan(1e-9);
  return probs.reduce((acc, p) => (p > 0 ? acc - p * logUnit(p, unit) : acc), 0);
}

function binaryEntropy(p: number, unit: Unit = 'Bit'): number {
  return entropy([p, 1 - p], unit);
}

function bscFull(pa1: number, q: number, unit: Unit = 'Bit', vkBps?: number) {
  const pa2 = 1 - pa1;
  const ps = 1 - q;
  const pb1 = pa1 * q + pa2 * ps;
  const pb2 = pa1 * ps + pa2 * q;

  const pa1_b1 = (pa1 * q) / pb1;
  const pa2_b1 = (pa2 * ps) / pb1;
  const pa1_b2 = (pa1 * ps) / pb2;
  const pa2_b2 = (pa2 * q) / pb2;

  const I_a1_b1 = info(pa1_b1, unit);
  const I_a2_b1 = info(pa2_b1, unit);
  const I_a1_b2 = info(pa1_b2, unit);
  const I_a2_b2 = info(pa2_b2, unit);

  const I_a1b1 = logUnit(pa1_b1 / pa1, unit);
  const I_a2b1 = logUnit(pa2_b1 / pa2, unit);
  const I_a1b2 = logUnit(pa1_b2 / pa1, unit);
  const I_a2b2 = logUnit(pa2_b2 / pa2, unit);

  const H_A_b1 = entropy([pa1_b1, pa2_b1], unit);
  const H_A_b2 = entropy([pa1_b2, pa2_b2], unit);
  const H_A_B = pb1 * H_A_b1 + pb2 * H_A_b2;
  const H_B_A = binaryEntropy(q, unit);

  const H_A = binaryEntropy(pa1, unit);
  const H_B = binaryEntropy(pb1, unit);
  const I_AB = H_A - H_A_B;
  const I_AB_alt = H_B - H_B_A;
  expect(Math.abs(I_AB - I_AB_alt)).toBeLessThan(1e-9);

  const C_sym = logUnit(2, unit) - H_B_A;
  const C_prime = vkBps !== undefined ? vkBps * C_sym : undefined;

  return {
    pb1,
    pb2,
    pa1_b1,
    pa2_b1,
    pa1_b2,
    pa2_b2,
    I_a1_b1,
    I_a2_b1,
    I_a1_b2,
    I_a2_b2,
    I_a1b1,
    I_a2b1,
    I_a1b2,
    I_a2b2,
    H_A_b1,
    H_A_b2,
    H_A,
    H_B,
    H_A_B,
    H_B_A,
    I_AB,
    C_sym,
    C_prime
  };
}

function collectMathTextStrings(chapter: ChapterContent): string[] {
  const strings: string[] = [chapter.overview];
  for (const sec of chapter.sections) {
    strings.push(sec.summary, ...sec.keyPoints, ...(sec.notes ?? []));
    for (const f of sec.formulas) {
      strings.push(f.description, ...(f.note ? [f.note] : []));
    }
  }
  for (const ex of chapter.exercises) {
    strings.push(
      ex.prompt,
      ex.finalAnswer,
      ...ex.steps,
      ...(ex.hint ? [ex.hint] : []),
      ...(ex.checkPrompt ? [ex.checkPrompt] : [])
    );
  }
  for (const q of chapter.quizzes) {
    strings.push(q.prompt, q.explanation, ...(q.options ?? []));
  }
  return strings;
}

function collectPlainTextFields(chapter: ChapterContent): string[] {
  const fields: string[] = [chapter.title, chapter.subtitle];
  for (const sec of chapter.sections) {
    fields.push(sec.code, sec.title);
    for (const f of sec.formulas) {
      fields.push(f.label, ...(f.code ? [f.code] : []), ...(f.unit ? [f.unit] : []));
    }
  }
  for (const ex of chapter.exercises) {
    fields.push(ex.title, ex.topic, ex.difficulty, ...(ex.sourceRef ? [ex.sourceRef] : []));
  }
  for (const q of chapter.quizzes) {
    fields.push(q.topic, ...(q.sourceRef ? [q.sourceRef] : []));
  }
  return fields;
}

function collectAllStrings(chapter: ChapterContent): string[] {
  const all = [...collectPlainTextFields(chapter), ...collectMathTextStrings(chapter)];
  for (const sec of chapter.sections) {
    for (const f of sec.formulas) {
      all.push(f.equation);
    }
  }
  for (const ex of chapter.exercises) {
    if (ex.expectedShortAnswer) all.push(ex.expectedShortAnswer);
    if (ex.acceptedAnswers) all.push(...ex.acceptedAnswers);
  }
  for (const q of chapter.quizzes) {
    if (q.acceptedAnswers) all.push(...q.acceptedAnswers);
  }
  return all;
}

function parseLeadingOptionNumber(optionText: string): number {
  const match = optionText.trim().match(/^(-?\d+(?:[.,]\d+)?)/);
  if (!match) {
    throw new Error(`Expected numeric option in "${optionText}"`);
  }
  return Number(match[1].replace(',', '.'));
}

describe('Structural, ID & Quota Integrity (Ch 1 & Ch 2)', () => {
  it('satisfies M2 metadata, quotas, section codes, and diagrams', () => {
    expect(chapter1.id).toBe('ch1');
    expect(chapter1.number).toBe(1);
    expect(chapter1.title).toMatch(/^Chương 1:/);
    expect(chapter1.overview).toContain('Cơ sở lý thuyết truyền tin');
    expect(chapter1.overview).toContain('Kỹ thuật truyền số liệu');
    expect(chapter1.sections.length).toBe(6);
    expect(chapter1.sections.map((s) => s.code)).toEqual([
      '1.1',
      '1.2.1–1.2.3',
      '1.2.4',
      '1.2.5',
      '1.2.6',
      '1.2.7–1.3'
    ]);
    expect(chapter1.sections.some((s) => s.diagramId === 'httt-5-block')).toBe(true);
    expect(chapter1.exercises.length).toBeGreaterThanOrEqual(6);
    expect(chapter1.exercises.length).toBe(8);
    expect(chapter1.quizzes.length).toBeGreaterThanOrEqual(18);
    expect(chapter1.quizzes.length).toBe(24);

    expect(chapter2.id).toBe('ch2');
    expect(chapter2.number).toBe(2);
    expect(chapter2.title).toMatch(/^Chương 2:/);
    expect(chapter2.sections.length).toBe(6);
    expect(chapter2.sections.map((s) => s.code)).toEqual(['2.1', '2.2', '2.3', '2.4', '2.5', '2.6']);
    expect(chapter2.sections.find((s) => s.code === '2.4')?.diagramId).toBe('channel-venn');
    expect(chapter2.exercises.length).toBeGreaterThanOrEqual(10);
    expect(chapter2.exercises.length).toBe(14);
    expect(chapter2.quizzes.length).toBeGreaterThanOrEqual(25);
    expect(chapter2.quizzes.length).toBe(32);
  });

  it('has unique safe IDs and preserves storage.test.ts compatibility invariants', () => {
    const allIds = new Set<string>();
    const safeIdPattern = /^[a-z0-9-]+$/;

    for (const ch of [chapter1, chapter2]) {
      for (const sec of ch.sections) {
        expect(sec.id).toMatch(safeIdPattern);
        expect(allIds.has(sec.id)).toBe(false);
        allIds.add(sec.id);
        for (const f of sec.formulas) {
          expect(f.id).toMatch(safeIdPattern);
          expect(allIds.has(f.id)).toBe(false);
          allIds.add(f.id);
        }
      }
      for (const ex of ch.exercises) {
        expect(ex.id).toMatch(safeIdPattern);
        expect(allIds.has(ex.id)).toBe(false);
        allIds.add(ex.id);
        expect(ex.prompt.trim().length).toBeGreaterThan(0);
        expect(ex.steps.length).toBeGreaterThanOrEqual(1);
        expect(ex.finalAnswer.trim().length).toBeGreaterThan(0);
        expect(['Cơ bản', 'Trung bình', 'Vận dụng']).toContain(ex.difficulty);
      }
      for (const q of ch.quizzes) {
        expect(q.id).toMatch(safeIdPattern);
        expect(allIds.has(q.id)).toBe(false);
        allIds.add(q.id);
        expect(q.prompt.trim().length).toBeGreaterThan(0);
        expect(q.explanation.trim().length).toBeGreaterThan(0);

        if (q.type === 'mcq') {
          expect(q.options?.length).toBeGreaterThanOrEqual(4);
          expect(new Set(q.options).size).toBe(q.options!.length);
          expect(q.correctIndex).toBeTypeOf('number');
          expect(q.correctIndex!).toBeGreaterThanOrEqual(0);
          expect(q.correctIndex!).toBeLessThan(q.options!.length);
        } else {
          expect(q.acceptedAnswers?.length).toBeGreaterThanOrEqual(1);
          expect(q.acceptedAnswers![0].trim().length).toBeGreaterThan(0);
          if (q.numericTolerance !== undefined) {
            for (const ans of q.acceptedAnswers!) {
              expect(ans).toMatch(/^-?\d+(?:[.,]\d+)?$/);
              expect(ans).not.toMatch(/^-?\./);
            }
            if (q.acceptedAnswers![0].includes('.')) {
              expect(q.acceptedAnswers!).toContain(q.acceptedAnswers![0].replace('.', ','));
            }
          }
        }
      }
    }

    // M1 storage.test.ts invariants
    expect(chapter1.exercises.some((e) => e.id === 'ch1-ex-1')).toBe(true);
    expect(chapter2.exercises.some((e) => e.id === 'ch2-ex-1')).toBe(true);
    const ch1q1 = chapter1.quizzes.find((q) => q.id === 'ch1-q-1');
    expect(ch1q1).toBeDefined();
    expect(ch1q1?.correctIndex).toBe(1);

    const ch2q2 = chapter2.quizzes[1];
    expect(ch2q2.id).toBe('ch2-q-2');
    expect(ch2q2.type).toBe('short-answer');
    expect(ch2q2.acceptedAnswers).toContain('0.875');
    expect(ch2q2.numericTolerance).toBeGreaterThanOrEqual(0.001);
  });
});

describe('KaTeX, Markdown, Plain-Text & Anti-Placeholder Lint', () => {
  it('validates every FormulaItem.equation and every inline/display $...$ token under strict KaTeX', () => {
    for (const ch of [chapter1, chapter2]) {
      for (const sec of ch.sections) {
        for (const f of sec.formulas) {
          expect(f.equation).not.toContain('$$');
          expect(() =>
            katex.renderToString(f.equation, {
              displayMode: true,
              throwOnError: true,
              strict: 'ignore'
            })
          ).not.toThrow();
        }
      }

      for (const text of collectMathTextStrings(ch)) {
        const tokens = tokenizeMathText(text);
        for (const tok of tokens) {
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
  });

  it('enforces plain-text field hygiene, no nested markdown/backtick-$ bugs, and zero placeholders', () => {
    const stubRe = /TODO|TBD|FIXME|lorem ipsum|coming soon|placeholder|đang cập nhật|chưa có nội dung|nội dung giữ chỗ|Khoan:|hai đỉnh bậc lẻ/i;

    for (const ch of [chapter1, chapter2]) {
      for (const plain of collectPlainTextFields(ch)) {
        expect(plain).not.toContain('$');
        expect(plain).not.toContain('**');
        expect(plain).not.toContain('`');
      }

      for (const text of collectAllStrings(ch)) {
        expect(text).not.toMatch(stubRe);
        expect(text).not.toContain('***');
      }

      for (const text of collectMathTextStrings(ch)) {
        const tokens = tokenizeMathText(text);
        let backtickDepth = 0;
        for (const tok of tokens) {
          if (tok.type === 'text') {
            for (const line of tok.value.split('\n')) {
              const tickCount = (line.match(/`/g) ?? []).length;
              expect(tickCount % 2).toBe(0);
              backtickDepth += tickCount;
            }
          } else {
            // An inline/display math token must never appear while inside an open backtick
            expect(backtickDepth % 2).toBe(0);
          }
        }
        expect(backtickDepth % 2).toBe(0);
      }
    }
  });

  it('renders TheoryView and MathText across all Ch 1 & Ch 2 fields with zero .katex-error or markdown leaks', () => {
    const stripKatexText = (root: HTMLElement): string => {
      const clone = root.cloneNode(true) as HTMLElement;
      clone.querySelectorAll('.katex').forEach((el) => el.remove());
      return clone.textContent ?? '';
    };

    for (const ch of [chapter1, chapter2]) {
      const theory = render(createElement(TheoryView, { chapter: ch }));
      expect(theory.container.querySelectorAll('.katex-error').length).toBe(0);
      const theoryVisible = stripKatexText(theory.container);
      expect(theoryVisible).not.toContain('**');
      expect(theoryVisible).not.toContain('`');
      if (ch.id === 'ch1') {
        expect(theoryVisible.length).toBeGreaterThanOrEqual(800);
      }
      theory.unmount();

      for (const text of collectMathTextStrings(ch)) {
        const rendered = render(createElement(MathText, { text }));
        expect(rendered.container.querySelectorAll('.katex-error').length).toBe(0);
        const visible = stripKatexText(rendered.container);
        expect(visible).not.toContain('**');
        expect(visible).not.toContain('`');
        rendered.unmount();
      }
    }
  }, 30000);
});

describe('Grading Helpers Verification (Ch 1 & Ch 2)', () => {
  it('grades every Ch 1 & Ch 2 quiz question and worked exercise accurately', () => {
    for (const ch of [chapter1, chapter2]) {
      for (const q of ch.quizzes) {
        if (q.type === 'mcq') {
          expect(gradeQuizQuestion(q, q.correctIndex)).toBe(true);
          for (let i = 0; i < q.options!.length; i += 1) {
            if (i !== q.correctIndex) {
              expect(gradeQuizQuestion(q, i)).toBe(false);
            }
          }
          expect(gradeQuizQuestion(q, undefined)).toBe(false);
        } else {
          for (const ans of q.acceptedAnswers!) {
            expect(gradeQuizQuestion(q, ans)).toBe(true);
            if (/^-?\d+\.\d+$/.test(ans)) {
              expect(gradeQuizQuestion(q, ans.replace('.', ','))).toBe(true);
            }
          }
          expect(gradeQuizQuestion(q, '')).toBe(false);
          expect(gradeQuizQuestion(q, '__invalid__')).toBe(false);
        }
      }

      for (const ex of ch.exercises) {
        if (ex.expectedShortAnswer || ex.acceptedAnswers?.length) {
          if (ex.expectedShortAnswer) {
            expect(gradeExerciseInput(ex, ex.expectedShortAnswer)).toBe(true);
          }
          for (const ans of ex.acceptedAnswers ?? []) {
            expect(gradeExerciseInput(ex, ans)).toBe(true);
          }
          expect(gradeExerciseInput(ex, '')).toBe(false);
          expect(gradeExerciseInput(ex, '__invalid__')).toBe(false);
        }
      }
    }
  });
});

describe('Independent Computational Verification for Ch 2 Exercises & Numerical Quizzes', () => {
  it('verifies all 14 Ch 2 worked exercises against independent TypeScript formulas', () => {
    const getEx = (id: string) => chapter2.exercises.find((e) => e.id === id)!;

    // Ex 1: Ace (p=1/13) [Bit/Nat/Hart], Die (1/6) [Hart], 40 cards (1/40) [Hart]
    const ex1 = getEx('ch2-ex-1');
    const iAceHart = info(4 / 52, 'Hart');
    expect(Math.abs(iAceHart - Number(ex1.expectedShortAnswer))).toBeLessThan(ex1.numericTolerance!);
    expect(Math.abs(info(1 / 13, 'Bit') - 3.70044)).toBeLessThan(1e-4);
    expect(Math.abs(info(1 / 13, 'Nat') - 2.56495)).toBeLessThan(1e-4);
    expect(Math.abs(info(1 / 6, 'Hart') - 0.77815)).toBeLessThan(1e-4);
    expect(Math.abs(info(1 / 40, 'Hart') - 1.60206)).toBeLessThan(1e-4);

    // Ex 2: (a) s=4 mu=0.875, Dn=0.125; (b) s=7 H=2.4375, mu1=86.8255%
    const ex2 = getEx('ch2-ex-2');
    const p2a = [1 / 2, 1 / 4, 1 / 8, 1 / 8];
    const h2a = entropy(p2a, 'Bit');
    const mu2a = h2a / Math.log2(4);
    const dn2a = 1 - mu2a;
    expect(mu2a).toBeGreaterThanOrEqual(0);
    expect(mu2a).toBeLessThanOrEqual(1);
    expect(Math.abs(dn2a - (1 - mu2a))).toBeLessThan(1e-12);
    expect(Math.abs(mu2a - Number(ex2.expectedShortAnswer))).toBeLessThan(ex2.numericTolerance!);

    const p2b = [1 / 4, 1 / 4, 1 / 4, 1 / 8, 1 / 16, 1 / 32, 1 / 32];
    const h2b = entropy(p2b, 'Bit');
    const mu2b = h2b / Math.log2(7);
    expect(Math.abs(h2b - 2.4375)).toBeLessThan(1e-9);
    expect(Math.abs(mu2b * 100 - 86.83)).toBeLessThan(0.01);

    // Ex 3: Bayes IC failure
    const ex3 = getEx('ch2-ex-3');
    const pH = 0.5 * 0.04 + 0.2 * 0.05 + 0.3 * 0.02;
    expect(Math.abs(pH - 0.036)).toBeLessThan(1e-12);
    const iHNat = info(pH, 'Nat');
    expect(Math.abs(iHNat - Number(ex3.expectedShortAnswer))).toBeLessThan(ex3.numericTolerance!);
    expect(Math.abs((0.5 * 0.04) / pH - 5 / 9)).toBeLessThan(1e-12);
    expect(Math.abs((0.2 * 0.05) / pH - 5 / 18)).toBeLessThan(1e-12);
    expect(Math.abs((0.3 * 0.02) / pH - 1 / 6)).toBeLessThan(1e-12);

    // Ex 4: 8-block binary search -> n_min = 3
    const ex4 = getEx('ch2-ex-4');
    const nMin = info(1 / 8, 'Bit') / binaryEntropy(0.5, 'Bit');
    expect(Math.abs(nMin - Number(ex4.expectedShortAnswer))).toBeLessThan(ex4.numericTolerance!);

    // Ex 5: Optimal source coding inverse problem
    const ex5 = getEx('ch2-ex-5');
    const known5 = [0.25, 0.125, 0.125, 0.125, 0.0625, 0.03125, 0.015625];
    const rem5 = 1 - known5.reduce((a, b) => a + b, 0);
    expect(Math.abs(rem5 - Number(ex5.expectedShortAnswer))).toBeLessThan(ex5.numericTolerance!);
    expect(Math.abs(rem5 - (0.25 + 0.015625))).toBeLessThan(1e-12);

    // Ex 6: BSC #1 (pa1=0.25, q=0.75, Bit, Vk=2048 Kbps)
    const ex6 = getEx('ch2-ex-6');
    const bsc1 = bscFull(0.25, 0.75, 'Bit', 2048);
    expect(Math.abs(bsc1.pb1 - 0.375)).toBeLessThan(1e-9);
    expect(Math.abs(bsc1.pb2 - 0.625)).toBeLessThan(1e-9);
    expect(Math.abs(bsc1.H_A_B - 0.66812)).toBeLessThan(1e-4);
    expect(Math.abs(bsc1.H_B_A - 0.81128)).toBeLessThan(1e-4);
    expect(Math.abs(bsc1.I_AB - Number(ex6.expectedShortAnswer))).toBeLessThan(ex6.numericTolerance!);
    expect(Math.abs(bsc1.C_prime! - 386.5)).toBeLessThan(0.05);

    // Ex 7: BSC #2 (pa1=5/8, q=7/8, Nat)
    const ex7 = getEx('ch2-ex-7');
    const bsc2 = bscFull(5 / 8, 7 / 8, 'Nat');
    expect(Math.abs(bsc2.I_a1b1 - Number(ex7.expectedShortAnswer))).toBeLessThan(ex7.numericTolerance!);
    expect(Math.abs(bsc2.I_a2b2 - 0.76726)).toBeLessThan(1e-4);
    expect(Math.abs(bsc2.H_A_B - 0.36287)).toBeLessThan(1e-4);
    expect(Math.abs(bsc2.I_AB - 0.29869)).toBeLessThan(1e-4);
    expect(Math.abs(bsc2.C_sym - 0.31638)).toBeLessThan(1e-4);

    // Ex 8: BSC #3 (pa1=1/4, q=7/8, Hart + Vk=2048 Kbps)
    const ex8 = getEx('ch2-ex-8');
    const bsc3Hart = bscFull(1 / 4, 7 / 8, 'Hart');
    const bsc3Bit = bscFull(1 / 4, 7 / 8, 'Bit', 2048);
    expect(Math.abs(bsc3Hart.I_a2b2 - 0.104735)).toBeLessThan(1e-6);
    expect(Math.abs(bsc3Hart.H_A_B - 0.138114)).toBeLessThan(1e-5);
    expect(Math.abs(bsc3Hart.I_AB - 0.106105)).toBeLessThan(1e-5);
    expect(Math.abs(bsc3Bit.C_prime! - Number(ex8.expectedShortAnswer))).toBeLessThan(ex8.numericTolerance!);

    // Ex 9: BSC #4 (pa1=2/5, q=7/8, Bit)
    const ex9 = getEx('ch2-ex-9');
    const bsc4 = bscFull(2 / 5, 7 / 8, 'Bit');
    expect(Math.abs(bsc4.pb1 - 0.425)).toBeLessThan(1e-9);
    expect(Math.abs(bsc4.I_a1b1 - 1.04182)).toBeLessThan(1e-4);
    expect(Math.abs(bsc4.H_A_B - 0.53081)).toBeLessThan(1e-4);
    expect(Math.abs(bsc4.I_AB - Number(ex9.expectedShortAnswer))).toBeLessThan(ex9.numericTolerance!);

    // Ex 10: Vn, H'(A), C'
    const ex10 = getEx('ch2-ex-10');
    const vn = 1 / 0.5e-3;
    const hPrimeA = vn * 1.6;
    const cPrime10 = 4000 * 0.9;
    expect(Math.abs(hPrimeA - Number(ex10.expectedShortAnswer))).toBeLessThan(ex10.numericTolerance!);
    expect(hPrimeA).toBeLessThan(cPrime10);

    // Ex 11: Differential entropy h(s)
    const ex11 = getEx('ch2-ex-11');
    const hUnif = Math.log2(6 - 2);
    const hScaled1 = hUnif + Math.log2(0.25);
    const hScaled2 = hUnif + Math.log2(0.125);
    const hNorm = 0.5 * Math.log2(2 * Math.PI * Math.E * 4);
    const hExp = Math.log2(Math.E * 2);
    expect(Math.abs(hScaled1 - 0)).toBeLessThan(1e-9);
    expect(Math.abs(hScaled2 - Number(ex11.expectedShortAnswer))).toBeLessThan(ex11.numericTolerance!);
    expect(Math.abs(hNorm - 3.0471)).toBeLessThan(1e-3);
    expect(Math.abs(hExp - 2.4427)).toBeLessThan(1e-3);

    // Ex 12: Continuous Gaussian channel (2.29)
    const ex12 = getEx('ch2-ex-12');
    const cGaussCont = 3000 * Math.log2(1 + 0.063 / (3000 * 3e-6));
    expect(Math.abs(cGaussCont - Number(ex12.expectedShortAnswer))).toBeLessThan(ex12.numericTolerance!);

    // Ex 13: Discrete-time Gaussian channel (2.30)
    const ex13 = getEx('ch2-ex-13');
    const cGaussDisc1 = 0.5 * 1000 * Math.log2(1 + 15);
    const cGaussDisc2 = 0.5 * 4000 * Math.log2(1 + 3);
    expect(Math.abs(cGaussDisc1 - Number(ex13.expectedShortAnswer))).toBeLessThan(ex13.numericTolerance!);
    expect(Math.abs(cGaussDisc2 - 4000)).toBeLessThan(1e-9);

    // Ex 14: Pen boxes A & B
    const ex14 = getEx('ch2-ex-14');
    const hBoxA = entropy([8 / 27, 9 / 27, 10 / 27], 'Bit');
    const hBoxB = entropy([7 / 22, 7 / 22, 8 / 22], 'Bit');
    expect(hBoxB).toBeGreaterThan(hBoxA);
    expect(Math.abs(hBoxB - Number(ex14.expectedShortAnswer))).toBeLessThan(ex14.numericTolerance!);
  });

  it('verifies every numerical Ch 2 quiz question (MCQ & short-answer) independently', () => {
    const getQuiz = (id: string) => chapter2.quizzes.find((q) => q.id === id)!;

    const mcqChecks: Array<{ id: string; computed: number; tol: number }> = [
      { id: 'ch2-q-4', computed: bscFull(1 / 4, 7 / 8, 'Hart').I_a2b2, tol: 1e-5 },
      { id: 'ch2-q-5', computed: bscFull(3 / 8, 12 / 13, 'Nat').H_B_A, tol: 1e-4 },
      {
        id: 'ch2-q-7',
        computed: entropy([1 / 4, 1 / 4, 1 / 4, 1 / 8, 1 / 16, 1 / 32, 1 / 64, 1 / 64], 'Hart'),
        tol: 1e-4
      },
      { id: 'ch2-q-9', computed: bscFull(5 / 8, 7 / 8, 'Nat').I_a1b1, tol: 1e-4 },
      {
        id: 'ch2-q-10',
        computed: (entropy([1 / 4, 1 / 4, 1 / 4, 1 / 8, 1 / 16, 1 / 32, 1 / 32], 'Bit') / Math.log2(7)) * 100,
        tol: 1e-2
      },
      { id: 'ch2-q-11', computed: bscFull(7 / 15, 11 / 12, 'Nat').I_a1_b1, tol: 1e-4 },
      { id: 'ch2-q-12', computed: bscFull(1 / 4, 11 / 12, 'Nat').I_a1_b2, tol: 1e-4 },
      { id: 'ch2-q-13', computed: bscFull(1 / 3, 5 / 6, 'Bit').H_A_b1, tol: 1e-4 },
      { id: 'ch2-q-14', computed: info(0.5 * 0.04 + 0.2 * 0.05 + 0.3 * 0.02, 'Nat'), tol: 1e-4 },
      { id: 'ch2-q-15', computed: bscFull(8 / 15, 5 / 6, 'Nat').I_a2_b1, tol: 1e-5 },
      { id: 'ch2-q-17', computed: info(4 / 52, 'Hart'), tol: 1e-3 },
      { id: 'ch2-q-19', computed: bscFull(5 / 7, 13 / 15, 'Bit').I_a2b2, tol: 1e-5 },
      { id: 'ch2-q-20', computed: bscFull(5 / 8, 7 / 8, 'Nat').I_a2b2, tol: 1e-4 },
      { id: 'ch2-q-21', computed: bscFull(1 / 5, 6 / 7, 'Bit').I_a1_b1, tol: 1e-5 }
    ];

    for (const check of mcqChecks) {
      const q = getQuiz(check.id);
      const chosenText = q.options![q.correctIndex!];
      const expectedNum = parseLeadingOptionNumber(chosenText);
      expect(Math.abs(check.computed - expectedNum)).toBeLessThanOrEqual(check.tol);
    }

    const shortChecks: Array<{ id: string; computed: number }> = [
      { id: 'ch2-q-2', computed: entropy([1 / 2, 1 / 4, 1 / 8, 1 / 8], 'Bit') / Math.log2(4) },
      { id: 'ch2-q-25', computed: 2000 * Math.log2(1 + 7) },
      { id: 'ch2-q-26', computed: 0.5 * 4000 * Math.log2(1 + 3) },
      { id: 'ch2-q-27', computed: bscFull(0.5, 7 / 8, 'Bit', 2048).C_prime! },
      { id: 'ch2-q-28', computed: info(1 / 256, 'Hart') },
      {
        id: 'ch2-q-29',
        computed: entropy([1 / 2, 1 / 4, 1 / 16, 1 / 16, 1 / 16, 1 / 64, 1 / 64, 1 / 64, 1 / 64], 'Bit')
      },
      {
        id: 'ch2-q-30',
        computed: (entropy([1 / 2, 1 / 8, 1 / 8, 1 / 16, 1 / 16, 1 / 16, 1 / 16], 'Bit') / Math.log2(7)) * 100
      },
      { id: 'ch2-q-31', computed: bscFull(3 / 10, 8 / 9, 'Nat').I_a1_b2 }
    ];

    for (const check of shortChecks) {
      const q = getQuiz(check.id);
      const expectedNum = Number(q.acceptedAnswers![0]);
      expect(Math.abs(check.computed - expectedNum)).toBeLessThanOrEqual(q.numericTolerance!);
    }
  });
});
