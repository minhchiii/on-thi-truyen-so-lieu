import { describe, expect, it } from 'vitest';
import { chapter3 } from '../data/chapter3';
import { chapter4 } from '../data/chapter4';
import { gradeExerciseInput, gradeQuizQuestion } from '../state/storage';

describe('Chapter 3 content & LSB-first Cyclic verification', () => {
  it('satisfies M3 minimums and LSB-first convention', () => {
    expect(chapter3.sections.length).toBeGreaterThanOrEqual(4);
    expect(chapter3.exercises.length).toBeGreaterThanOrEqual(10);
    expect(chapter3.quizzes.length).toBeGreaterThanOrEqual(25);
    expect(chapter3.overview).toContain('LSB-first');
  });

  it('verifies GF(2) LSB-first Cyclic exercises & Ch 3.pdf p.39', () => {
    expect(gradeExerciseInput(chapter3.exercises[0], '1001011')).toBe(true);
    const p39 = chapter3.exercises.find((e) => e.id === 'ch3-ex-9')!;
    expect(gradeExerciseInput(p39, '1001110')).toBe(true);
    const ex10 = chapter3.exercises.find((e) => e.id === 'ch3-ex-10')!;
    expect(gradeExerciseInput(ex10, '0100000')).toBe(true);
    const ex11 = chapter3.exercises.find((e) => e.id === 'ch3-ex-11')!;
    expect(gradeExerciseInput(ex11, '1110010')).toBe(true);

    for (const q of chapter3.quizzes) {
      if (q.type === 'mcq') {
        expect(gradeQuizQuestion(q, q.correctIndex)).toBe(true);
      } else {
        expect(gradeQuizQuestion(q, q.acceptedAnswers![0])).toBe(true);
      }
    }
  });
});

describe('Chapter 4 content & Signal Theory verification', () => {
  it('satisfies M3 minimums and core formulas', () => {
    expect(chapter4.sections.length).toBeGreaterThanOrEqual(3);
    expect(chapter4.exercises.length).toBeGreaterThanOrEqual(10);
    expect(chapter4.quizzes.length).toBeGreaterThanOrEqual(22);
  });

  it('grades all Ch 4 exercises and quizzes accurately', () => {
    const ex1 = chapter4.exercises.find((e) => e.id === 'ch4-ex-1')!;
    expect(gradeExerciseInput(ex1, '40')).toBe(true);
    const ex7 = chapter4.exercises.find((e) => e.id === 'ch4-ex-7')!;
    expect(gradeExerciseInput(ex7, '1570.8')).toBe(true);
    const ex10 = chapter4.exercises.find((e) => e.id === 'ch4-ex-10')!;
    expect(gradeExerciseInput(ex10, '10')).toBe(true);

    for (const q of chapter4.quizzes) {
      if (q.type === 'mcq') {
        expect(gradeQuizQuestion(q, q.correctIndex)).toBe(true);
      } else {
        expect(gradeQuizQuestion(q, q.acceptedAnswers![0])).toBe(true);
      }
    }
  });
});
