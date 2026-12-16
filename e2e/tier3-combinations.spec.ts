import { expect, test } from '@playwright/test';
import {
  answerQuizCard,
  assertKatexValid,
  assertNoHorizontalOverflow,
  CHAPTER_IDS,
  clearStorageAndReload,
  discoverAllExerciseIds,
  expectOverallProgressCount,
  getDynamicIds,
  getEffectiveColorMetrics,
  getExerciseInputsMap,
  getTheme,
  gotoApp,
  navigateTo,
  readDesignDoc,
  readPersistedState,
  resetAllProgress,
  setTheme,
  STORAGE_KEY,
  submitQuiz,
  submitQuizIds,
} from './helpers';

test.describe('Tier 3: Cross-Feature Combinations (10 tests)', () => {
  test('T3-01: Multi-chapter exercises + quizzes + theme toggle + chapter/tab switch + reload preservation', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);

    const { totalExercises, byChapter } = await discoverAllExerciseIds(page);
    expect(totalExercises).toBeGreaterThanOrEqual(4);

    await setTheme(page, 'dark');

    const completedIds: string[] = [];
    const submittedQuizIds: string[] = [];

    // Ch 1: reveal first solution + complete up to 2 exercises + submit up to 2 quizzes
    await navigateTo(page, 'ch1', 'exercises');
    const ch1ExCount = Math.min(2, byChapter.ch1.length);
    expect(ch1ExCount).toBeGreaterThanOrEqual(1);
    const ch1FirstId = byChapter.ch1[0];
    const ch1CollapsedLen = (await page.getByTestId(`exercise-card-${ch1FirstId}`).innerText()).length;
    await page.getByTestId(`toggle-solution-${ch1FirstId}`).click();
    for (let i = 0; i < ch1ExCount; i++) {
      await page.getByTestId(`toggle-complete-${byChapter.ch1[i]}`).click();
      completedIds.push(byChapter.ch1[i]);
    }

    await page.getByTestId('tab-quiz').click();
    const ch1Quizzes = await getDynamicIds(page, 'quiz-card-');
    expect(ch1Quizzes.length).toBeGreaterThanOrEqual(1);
    const ch1Take = ch1Quizzes.slice(0, Math.min(2, ch1Quizzes.length));
    for (const qId of ch1Take) {
      await answerQuizCard(page, qId);
      submittedQuizIds.push(qId);
    }
    await submitQuizIds(page, ch1Take);

    // Ch 2: complete 1 exercise + submit 1 quiz
    await navigateTo(page, 'ch2', 'exercises');
    expect(byChapter.ch2.length).toBeGreaterThanOrEqual(1);
    await page.getByTestId(`toggle-complete-${byChapter.ch2[0]}`).click();
    completedIds.push(byChapter.ch2[0]);

    await page.getByTestId('tab-quiz').click();
    const ch2Quizzes = await getDynamicIds(page, 'quiz-card-');
    expect(ch2Quizzes.length).toBeGreaterThanOrEqual(1);
    await answerQuizCard(page, ch2Quizzes[0]);
    await submitQuiz(page, ch2Quizzes[0]);
    submittedQuizIds.push(ch2Quizzes[0]);

    // Ch 3: complete 1 exercise
    await navigateTo(page, 'ch3', 'exercises');
    expect(byChapter.ch3.length).toBeGreaterThanOrEqual(1);
    await page.getByTestId(`toggle-complete-${byChapter.ch3[0]}`).click();
    completedIds.push(byChapter.ch3[0]);

    // Scan chapters for an unsubmitted short-answer quiz
    let extraSaSubmitted = false;
    for (const ch of CHAPTER_IDS) {
      await navigateTo(page, ch, 'quiz');
      const saIds = await getDynamicIds(page, 'quiz-input-');
      const unsubmittedSaId = saIds.find((id) => !submittedQuizIds.includes(id));
      if (unsubmittedSaId) {
        await page.getByTestId(`quiz-input-${unsubmittedSaId}`).fill('1001011');
        await submitQuiz(page, unsubmittedSaId);
        submittedQuizIds.push(unsubmittedSaId);
        extraSaSubmitted = true;
        break;
      }
    }
    expect(
      extraSaSubmitted,
      'Expected at least one unsubmitted short-answer quiz across Ch 1-4',
    ).toBe(true);

    // Final active view: Ch 4 Theory
    await navigateTo(page, 'ch4', 'theory');
    await expectOverallProgressCount(page, completedIds.length, totalExercises, submittedQuizIds.length);

    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });

    expect(await getTheme(page)).toBe('dark');
    await expectOverallProgressCount(page, completedIds.length, totalExercises, submittedQuizIds.length);
    expect(await page.locator('body').innerText()).toMatch(/Chương\s*4/i);

    const state = await readPersistedState(page);
    expect(state?.version).toBe(1);
    expect(state?.theme).toBe('dark');
    expect(state?.activeChapterId).toBe('ch4');
    expect(state?.activeTab).toBe('theory');
    for (const id of completedIds) {
      expect(state?.completedExercises?.[id]).toBe(true);
    }
    for (const qId of submittedQuizIds) {
      expect(state?.quizSubmitted?.[qId]).toBe(true);
      expect(state?.quizAnswers?.[qId]).not.toBeUndefined();
    }

    // Revisit Ch 1 Exercises to verify solution stays expanded
    await navigateTo(page, 'ch1', 'exercises');
    const postReloadLen = (await page.getByTestId(`exercise-card-${ch1FirstId}`).innerText()).length;
    expect(postReloadLen).toBeGreaterThan(ch1CollapsedLen);

    trap.assertNoErrors();
  });

  test('T3-02 @full-content: Mixed MCQ + short-answer quiz grading, score summary, and dark theme reload', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);

    let targetChapter: (typeof CHAPTER_IDS)[number] | null = null;
    let mcqIds: string[] = [];
    let saIds: string[] = [];

    for (const ch of CHAPTER_IDS) {
      await navigateTo(page, ch, 'quiz');
      const foundSa = await getDynamicIds(page, 'quiz-input-');
      const foundOpt = await getDynamicIds(page, 'quiz-option-');
      const uniqueMcqIds = Array.from(
        new Set(foundOpt.map((s) => s.replace(/-\d+$/, ''))),
      );
      if (foundSa.length >= 1 && uniqueMcqIds.length >= 2) {
        targetChapter = ch;
        saIds = foundSa;
        mcqIds = uniqueMcqIds;
        break;
      }
    }

    expect(targetChapter, 'Expected a chapter with >=2 MCQs and >=1 short-answer').not.toBeNull();
    if (!targetChapter) return;

    await page.getByTestId(`quiz-option-${mcqIds[0]}-0`).click();
    await page.getByTestId(`quiz-option-${mcqIds[1]}-0`).click();
    await page.getByTestId(`quiz-input-${saIds[0]}`).fill('0.5');
    await submitQuizIds(page, [mcqIds[0], mcqIds[1], saIds[0]]);

    await expect(page.getByTestId('quiz-score-summary')).toBeVisible();
    const summaryBefore = await page.getByTestId('quiz-score-summary').innerText();
    await expectOverallProgressCount(page, 0, undefined, 3);
    await setTheme(page, 'dark');

    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });

    expect(await getTheme(page)).toBe('dark');
    await expect(page.getByTestId('quiz-score-summary')).toBeVisible();
    expect(await page.getByTestId('quiz-score-summary').innerText()).toBe(summaryBefore);

    const state = await readPersistedState(page);
    expect(state?.activeChapterId).toBe(targetChapter);
    expect(state?.activeTab).toBe('quiz');
    expect(state?.quizSubmitted?.[saIds[0]]).toBe(true);
    expect(state?.quizSubmitted?.[mcqIds[0]]).toBe(true);
    expect(state?.quizSubmitted?.[mcqIds[1]]).toBe(true);
    expect(String(state?.quizAnswers?.[saIds[0]] ?? '')).toContain('0.5');
    await expectOverallProgressCount(page, 0, undefined, 3);

    trap.assertNoErrors();
  });

  test('T3-03: Overall progress bar exact arithmetic sync across increment, reload, and decrement', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);

    const { totalExercises, byChapter } = await discoverAllExerciseIds(page);
    await expectOverallProgressCount(page, 0, totalExercises, 0);

    let completed = 0;
    for (const ch of CHAPTER_IDS) {
      await navigateTo(page, ch, 'exercises');
      expect(byChapter[ch].length).toBeGreaterThanOrEqual(1);
      await page.getByTestId(`toggle-complete-${byChapter[ch][0]}`).click();
      completed += 1;
      await expectOverallProgressCount(page, completed, totalExercises, 0);
    }

    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });
    await expectOverallProgressCount(page, 4, totalExercises, 0);

    // Un-complete Ch 2 exercise
    await navigateTo(page, 'ch2', 'exercises');
    await page.getByTestId(`toggle-complete-${byChapter.ch2[0]}`).click();
    await expectOverallProgressCount(page, 3, totalExercises, 0);

    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });
    await expectOverallProgressCount(page, 3, totalExercises, 0);

    const state = await readPersistedState(page);
    expect(Boolean(state?.completedExercises?.[byChapter.ch2[0]])).toBe(false);

    trap.assertNoErrors();
  });

  test('T3-04: Theme toggle (light <-> dark) + KaTeX & inline SVG rendering across all 4 chapters + reload', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);
    await setTheme(page, 'light');

    let totalKatex = 0;
    let totalVisibleSvgs = 0;
    for (const ch of CHAPTER_IDS) {
      await navigateTo(page, ch, 'theory');
      totalKatex += await assertKatexValid(page, false);
      const svgs = await page.locator('svg').count();
      for (let i = 0; i < svgs; i++) {
        const el = page.locator('svg').nth(i);
        if (await el.isVisible()) {
          const box = await el.boundingBox();
          expect(box && box.width > 0 && box.height > 0).toBe(true);
          totalVisibleSvgs += 1;
        }
      }
    }
    expect(totalKatex).toBeGreaterThan(0);
    expect(
      totalVisibleSvgs,
      'Expected visible inline SVG diagrams across all 4 chapters',
    ).toBeGreaterThanOrEqual(4);

    const lightMetrics = await getEffectiveColorMetrics(page, 'body');
    await navigateTo(page, 'ch3', 'theory');
    await setTheme(page, 'dark');
    const darkMetrics = await getEffectiveColorMetrics(page, 'body');

    expect(lightMetrics && darkMetrics).not.toBeNull();
    if (lightMetrics && darkMetrics) {
      expect(darkMetrics.bgLuminance).toBeLessThan(lightMetrics.bgLuminance);
      expect(darkMetrics.contrastRatio).toBeGreaterThanOrEqual(4.5);
    }

    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });
    expect(await getTheme(page)).toBe('dark');
    await assertKatexValid(page, false);
    expect(await page.locator('body').innerText()).toMatch(/Chương\s*3/i);

    trap.assertNoErrors();
  });

  test('T3-05: Exercise self-practice input + solution reveal + completion + tab/chapter round-trip + reload', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);

    let chosenCh: (typeof CHAPTER_IDS)[number] = 'ch1';
    let chosenExId = '';
    let hasExerciseInput = false;

    for (const ch of CHAPTER_IDS) {
      await navigateTo(page, ch, 'exercises');
      const ids = await getDynamicIds(page, 'exercise-card-');
      for (const id of ids) {
        const card = page.getByTestId(`exercise-card-${id}`);
        const input = card.locator('input[type="text"], input:not([type]), textarea');
        if ((await input.count()) > 0 && (await input.first().isVisible())) {
          chosenCh = ch;
          chosenExId = id;
          hasExerciseInput = true;
          await input.first().fill('1.75');
          break;
        }
      }
      if (hasExerciseInput) break;
    }

    expect(
      hasExerciseInput,
      'Expected at least one exercise with a self-practice input across Ch 1-4',
    ).toBe(true);

    const card = page.getByTestId(`exercise-card-${chosenExId}`);
    const collapsedLen = (await card.innerText()).length;
    await page.getByTestId(`toggle-solution-${chosenExId}`).click();
    await page.getByTestId(`toggle-complete-${chosenExId}`).click();

    await page.getByTestId('tab-theory').click();
    await page.getByTestId('tab-quiz').click();
    await navigateTo(page, 'ch4', 'theory');
    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });

    await navigateTo(page, chosenCh, 'exercises');
    expect((await card.innerText()).length).toBeGreaterThan(collapsedLen);
    await expectOverallProgressCount(page, 1, undefined, 0);

    const state = await readPersistedState(page);
    expect(state?.completedExercises?.[chosenExId]).toBe(true);
    const inputsMap = getExerciseInputsMap(state);
    expect(inputsMap[chosenExId]).toBe('1.75');

    trap.assertNoErrors();
  });

  test('T3-06: Multi-chapter activity -> resetAllProgress -> post-reset clean persistence', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);

    await setTheme(page, 'dark');
    await navigateTo(page, 'ch1', 'exercises');
    const ch1Ex = await getDynamicIds(page, 'exercise-card-');
    expect(ch1Ex.length).toBeGreaterThanOrEqual(1);
    await page.getByTestId(`toggle-solution-${ch1Ex[0]}`).click();
    await page.getByTestId(`toggle-complete-${ch1Ex[0]}`).click();

    await navigateTo(page, 'ch2', 'quiz');
    const ch2Q = await getDynamicIds(page, 'quiz-card-');
    expect(ch2Q.length).toBeGreaterThanOrEqual(1);
    await answerQuizCard(page, ch2Q[0]);
    await submitQuiz(page, ch2Q[0]);

    await expectOverallProgressCount(page, 1, undefined, 1);
    await resetAllProgress(page);
    await expectOverallProgressCount(page, 0, undefined, 0);

    // Complete 1 new exercise in Ch 4 post-reset and reload
    await navigateTo(page, 'ch4', 'exercises');
    const ch4Ex = await getDynamicIds(page, 'exercise-card-');
    expect(ch4Ex.length).toBeGreaterThanOrEqual(1);
    await page.getByTestId(`toggle-complete-${ch4Ex[0]}`).click();

    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });
    await expectOverallProgressCount(page, 1, undefined, 0);

    const state = await readPersistedState(page);
    expect(Boolean(state?.completedExercises?.[ch1Ex[0]])).toBe(false);
    expect(Boolean(state?.quizSubmitted?.[ch2Q[0]])).toBe(false);
    expect(state?.completedExercises?.[ch4Ex[0]]).toBe(true);

    trap.assertNoErrors();
  });

  test('T3-07: Mobile viewport (390x844) full interactive flow + dark mode + zero overflow + reload', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);

    await setTheme(page, 'dark');
    await assertNoHorizontalOverflow(page, 'mobile initial dark');

    for (const ch of CHAPTER_IDS) {
      await navigateTo(page, ch, 'theory');
      await assertNoHorizontalOverflow(page, `mobile ${ch}/theory`);
    }

    await navigateTo(page, 'ch4', 'exercises');
    const exIds = await getDynamicIds(page, 'exercise-card-');
    expect(exIds.length).toBeGreaterThanOrEqual(1);
    await page.getByTestId(`toggle-solution-${exIds[0]}`).click();
    await page.getByTestId(`toggle-complete-${exIds[0]}`).click();
    await assertNoHorizontalOverflow(page, 'mobile ch4/exercises');

    await page.getByTestId('tab-quiz').click();
    const qIds = await getDynamicIds(page, 'quiz-card-');
    expect(qIds.length).toBeGreaterThanOrEqual(1);
    await answerQuizCard(page, qIds[0]);
    await submitQuiz(page, qIds[0]);
    await assertNoHorizontalOverflow(page, 'mobile ch4/quiz');

    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });
    expect(await getTheme(page)).toBe('dark');
    await expectOverallProgressCount(page, 1, undefined, 1);
    await assertNoHorizontalOverflow(page, 'mobile post-reload');

    trap.assertNoErrors();
  });

  test('T3-08: Pre-seeded legacy/unknown exercise ID in localStorage + real UI mutations & reload', async ({
    page,
  }) => {
    const trap = await gotoApp(page);

    await page.evaluate((key) => {
      localStorage.setItem(
        key,
        JSON.stringify({
          version: 1,
          theme: 'dark',
          activeChapterId: 'ch2',
          activeTab: 'exercises',
          completedExercises: { 'nonexistent-legacy-id': true },
          revealedSolutions: {},
          quizAnswers: {},
          quizSubmitted: {},
        }),
      );
    }, STORAGE_KEY);

    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });

    expect(await getTheme(page)).toBe('dark');
    expect(await page.locator('body').innerText()).toMatch(/Chương\s*2/i);
    expect(await page.getByTestId('overall-progress').innerText()).not.toMatch(/NaN|undefined/i);
    await expectOverallProgressCount(page, 0, undefined, 0);

    const ch2Ex = await getDynamicIds(page, 'exercise-card-');
    expect(ch2Ex.length).toBeGreaterThanOrEqual(1);
    await page.getByTestId(`toggle-complete-${ch2Ex[0]}`).click();

    await navigateTo(page, 'ch3', 'quiz');
    const ch3Q = await getDynamicIds(page, 'quiz-card-');
    expect(ch3Q.length).toBeGreaterThanOrEqual(1);
    await answerQuizCard(page, ch3Q[0]);
    await submitQuiz(page, ch3Q[0]);

    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });
    await expectOverallProgressCount(page, 1, undefined, 1);
    const state = await readPersistedState(page);
    expect(state?.completedExercises?.[ch2Ex[0]]).toBe(true);
    expect(state?.quizSubmitted?.[ch3Q[0]]).toBe(true);

    trap.assertNoErrors();
  });

  test('T3-09: PHUONG_AN_THIET_KE.md design spec vs live app 4-chapter structural parity', async ({
    page,
  }) => {
    const doc = readDesignDoc();
    expect(doc).toMatch(/Cơ sở lý thuyết truyền tin/i);
    expect(doc).toMatch(/Kỹ thuật truyền số liệu/i);

    const trap = await gotoApp(page);
    const bodyText = await page.locator('body').innerText();
    expect(bodyText).toMatch(/Cơ sở lý thuyết truyền tin/i);

    const expectedThemes = [
      /Nhập môn/i,
      /thông tin thống kê/i,
      /lý thuyết mã/i,
      /lý thuyết tín hiệu/i,
    ];
    for (let i = 0; i < CHAPTER_IDS.length; i++) {
      await navigateTo(page, CHAPTER_IDS[i], 'theory');
      const chText = await page.locator('body').innerText();
      expect(chText).toMatch(expectedThemes[i]);
      expect(doc).toMatch(expectedThemes[i]);
    }

    trap.assertNoErrors();
  });

  test('T3-10: Rapid interleaved mutations (chapter/tab/theme/exercise/quiz) + immediate reload', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);

    await navigateTo(page, 'ch1', 'exercises');
    const ch1Ex = await getDynamicIds(page, 'exercise-card-');
    expect(ch1Ex.length).toBeGreaterThanOrEqual(1);
    await page.getByTestId(`toggle-complete-${ch1Ex[0]}`).click();

    await navigateTo(page, 'ch2', 'quiz');
    const ch2Q = await getDynamicIds(page, 'quiz-card-');
    expect(ch2Q.length).toBeGreaterThanOrEqual(1);
    await answerQuizCard(page, ch2Q[0]);
    await submitQuiz(page, ch2Q[0]);

    await page.getByTestId('theme-toggle').click();
    const expectedTheme = await getTheme(page);

    await navigateTo(page, 'ch4', 'exercises');
    const ch4Ex = await getDynamicIds(page, 'exercise-card-');
    expect(ch4Ex.length).toBeGreaterThanOrEqual(1);
    await page.getByTestId(`toggle-solution-${ch4Ex[0]}`).click();
    await page.getByTestId(`toggle-complete-${ch4Ex[0]}`).click();

    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });

    expect(await getTheme(page)).toBe(expectedTheme);
    await expectOverallProgressCount(page, 2, undefined, 1);

    const state = await readPersistedState(page);
    expect(state?.activeChapterId).toBe('ch4');
    expect(state?.activeTab).toBe('exercises');
    expect(state?.completedExercises?.[ch1Ex[0]]).toBe(true);
    expect(state?.completedExercises?.[ch4Ex[0]]).toBe(true);
    expect(state?.quizSubmitted?.[ch2Q[0]]).toBe(true);

    trap.assertNoErrors();
  });
});
