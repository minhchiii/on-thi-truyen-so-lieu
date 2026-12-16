import { expect, test } from '@playwright/test';
import {
  answerQuizCard,
  assertKatexValid,
  assertNoStubText,
  CHAPTER_IDS,
  clearStorageAndReload,
  expandAllExercisesInCurrentTab,
  expectOverallProgressCount,
  getDynamicIds,
  getRenderedAndMathText,
  getTheme,
  gotoApp,
  navigateTo,
  readDesignDoc,
  readPersistedState,
  submitQuiz,
} from './helpers';

test.describe('Tier 1: Feature Coverage (F1-F7, 35 tests)', () => {
  // =========================================================================
  // F1: R1 Course Survey & Design Doc (PHUONG_AN_THIET_KE.md)
  // =========================================================================

  test('T1-F1-01: PHUONG_AN_THIET_KE.md exists at project root and is non-empty', async () => {
    const content = readDesignDoc();
    expect(content.trim().length).toBeGreaterThan(500);
  });

  test('T1-F1-02: PHUONG_AN_THIET_KE.md clarifies Cơ sở lý thuyết truyền tin vs Kỹ thuật truyền số liệu', async () => {
    const content = readDesignDoc();
    expect(content).toMatch(/Cơ sở lý thuyết truyền tin/i);
    expect(content).toMatch(/Kỹ thuật truyền số liệu/i);
  });

  test('T1-F1-03: PHUONG_AN_THIET_KE.md lists all 4 official chapters in order', async () => {
    const content = readDesignDoc();
    const idx1 = content.search(/Chương\s*1[\s\S]{0,80}Nhập môn/i);
    const idx2 = content.search(/Chương\s*2[\s\S]{0,80}thông tin thống kê/i);
    const idx3 = content.search(/Chương\s*3[\s\S]{0,80}lý thuyết mã/i);
    const idx4 = content.search(/Chương\s*4[\s\S]{0,80}lý thuyết tín hiệu/i);
    expect(idx1, 'Missing structured Chương 1 (Nhập môn) entry').toBeGreaterThan(-1);
    expect(idx2, 'Chương 2 (thông tin thống kê) must appear after Chương 1').toBeGreaterThan(idx1);
    expect(idx3, 'Chương 3 (lý thuyết mã) must appear after Chương 2').toBeGreaterThan(idx2);
    expect(idx4, 'Chương 4 (lý thuyết tín hiệu) must appear after Chương 3').toBeGreaterThan(idx3);
  });

  test('T1-F1-04: PHUONG_AN_THIET_KE.md documents web architecture, math conventions and study roadmap', async () => {
    const content = readDesignDoc();
    expect(content).toMatch(/lý thuyết|công thức/i);
    expect(content).toMatch(/bài tập/i);
    expect(content).toMatch(/luyện tập|kiểm tra/i);
    expect(content).toMatch(/localStorage|onthi_tsl_state_v1|tiến độ/i);
    expect(content).toMatch(/dark\s*mode|chế độ tối/i);
  });

  test('T1-F1-05: PHUONG_AN_THIET_KE.md has zero placeholder or template markers', async () => {
    const content = readDesignDoc();
    assertNoStubText(content, 'PHUONG_AN_THIET_KE.md');
  });

  // =========================================================================
  // F2: R3/R4 App Shell, KaTeX, Simple UI & Dark Mode
  // =========================================================================

  test('T1-F2-01: App loads at / with course title, core controls, and 0 console/page errors', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    const bodyText = await page.locator('body').innerText();
    expect(bodyText).toMatch(/Cơ sở lý thuyết truyền tin/i);

    await expect(page.getByTestId('overall-progress')).toBeVisible();
    await expect(page.getByTestId('theme-toggle')).toBeVisible();
    await expect(page.getByTestId('reset-progress-btn')).toBeVisible();
    for (const ch of CHAPTER_IDS) {
      await expect(page.getByTestId(`nav-${ch}`)).toBeVisible();
    }
    await expect(page.getByTestId('tab-theory')).toBeVisible();
    await expect(page.getByTestId('tab-exercises')).toBeVisible();
    await expect(page.getByTestId('tab-quiz')).toBeVisible();

    trap.assertNoErrors();
  });

  test('T1-F2-02: nav-ch1..nav-ch4 switch chapters cleanly', async ({ page }) => {
    const trap = await gotoApp(page);
    const observedChapters: string[] = [];

    for (const ch of CHAPTER_IDS) {
      await navigateTo(page, ch, 'theory');
      const mainContainer = page.locator('main, [role="main"]');
      expect(await mainContainer.count(), `Expected <main> landmark for ${ch}`).toBeGreaterThan(0);
      const main = mainContainer.first();
      const headingText = (await main.locator('h1, h2').first().innerText()).trim();
      const mainText = (await main.innerText()).trim();
      const num = ch.replace('ch', '');
      expect(headingText).toMatch(new RegExp(`Chương\\s*${num}`, 'i'));
      expect(mainText.length).toBeGreaterThan(50);
      observedChapters.push(headingText);
    }
    expect(new Set(observedChapters).size).toBe(4);
    trap.assertNoErrors();
  });

  test('T1-F2-03: tab-theory, tab-exercises, and tab-quiz switch tabs and render content', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch1', 'theory');
    expect((await page.locator('body').innerText()).trim().length).toBeGreaterThan(100);

    await page.getByTestId('tab-exercises').click();
    const exIds = await getDynamicIds(page, 'exercise-card-');
    expect(exIds.length).toBeGreaterThanOrEqual(1);

    await page.getByTestId('tab-quiz').click();
    const quizIds = await getDynamicIds(page, 'quiz-card-');
    expect(quizIds.length).toBeGreaterThanOrEqual(1);

    trap.assertNoErrors();
  });

  test('T1-F2-04: Bundled KaTeX renders math elements with zero .katex-error', async ({ page }) => {
    const trap = await gotoApp(page);
    let totalKatex = 0;

    for (const ch of CHAPTER_IDS) {
      await navigateTo(page, ch, 'theory');
      totalKatex += await assertKatexValid(page, false);
    }
    expect(totalKatex, 'Expected rendered .katex formulas across chapters').toBeGreaterThan(0);
    trap.assertNoErrors();
  });

  test('T1-F2-05: theme-toggle flips document.documentElement.dataset.theme between light and dark', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    const initial = await getTheme(page);
    const expectedFlipped = initial === 'light' ? 'dark' : 'light';

    await page.getByTestId('theme-toggle').click();
    expect(await getTheme(page)).toBe(expectedFlipped);

    await page.getByTestId('theme-toggle').click();
    expect(await getTheme(page)).toBe(initial);

    trap.assertNoErrors();
  });

  // =========================================================================
  // F3: R3 Auto-Saved Progress Persistence (onthi_tsl_state_v1)
  // =========================================================================

  test('T1-F3-01: Initial localStorage state and overall-progress initialize cleanly', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);

    await expectOverallProgressCount(page, 0);
    await navigateTo(page, 'ch1', 'theory');

    const state = await readPersistedState(page);
    expect(state).not.toBeNull();
    expect(state?.version).toBe(1);
    expect(state?.theme === 'light' || state?.theme === 'dark').toBe(true);
    expect(state?.activeChapterId).toBe('ch1');
    expect(state?.activeTab).toBe('theory');
    expect(typeof state?.completedExercises).toBe('object');
    expect(typeof state?.quizAnswers).toBe('object');
    expect(typeof state?.quizSubmitted).toBe('object');

    trap.assertNoErrors();
  });

  test('T1-F3-02: toggle-complete-<id> updates overall-progress and persists across reload', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);

    await navigateTo(page, 'ch1', 'exercises');
    const exIds = await getDynamicIds(page, 'exercise-card-');
    expect(exIds.length).toBeGreaterThanOrEqual(1);
    const firstId = exIds[0];

    await page.getByTestId(`toggle-complete-${firstId}`).click();
    await expectOverallProgressCount(page, 1);

    const stateBefore = await readPersistedState(page);
    expect(stateBefore?.completedExercises?.[firstId]).toBe(true);

    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });
    await expectOverallProgressCount(page, 1);

    const stateAfter = await readPersistedState(page);
    expect(stateAfter?.completedExercises?.[firstId]).toBe(true);

    trap.assertNoErrors();
  });

  test('T1-F3-03: toggle-solution-<id> reveals solution and persists across reload', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);

    await navigateTo(page, 'ch1', 'exercises');
    const exIds = await getDynamicIds(page, 'exercise-card-');
    expect(exIds.length).toBeGreaterThanOrEqual(1);
    const firstId = exIds[0];
    const card = page.getByTestId(`exercise-card-${firstId}`);
    const collapsedLen = (await card.innerText()).length;

    await page.getByTestId(`toggle-solution-${firstId}`).click();
    const expandedText = await card.innerText();
    expect(expandedText.length).toBeGreaterThan(collapsedLen);

    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });
    await navigateTo(page, 'ch1', 'exercises');
    const postReloadText = await page.getByTestId(`exercise-card-${firstId}`).innerText();
    expect(postReloadText.length).toBeGreaterThan(collapsedLen);

    trap.assertNoErrors();
  });

  test('T1-F3-04: Quiz selection/input and submission persist with quiz-score-summary across reload', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);

    await navigateTo(page, 'ch1', 'quiz');
    const quizIds = await getDynamicIds(page, 'quiz-card-');
    expect(quizIds.length).toBeGreaterThanOrEqual(1);
    const firstQ = quizIds[0];

    await answerQuizCard(page, firstQ);
    await submitQuiz(page, firstQ);

    await expect(page.getByTestId('quiz-score-summary')).toBeVisible();
    const summaryBefore = await page.getByTestId('quiz-score-summary').innerText();
    expect(summaryBefore.trim().length).toBeGreaterThan(0);

    const stateBefore = await readPersistedState(page);
    expect(stateBefore?.quizSubmitted?.[firstQ]).toBe(true);
    expect(stateBefore?.quizAnswers?.[firstQ]).not.toBeUndefined();

    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });
    await expect(page.getByTestId('quiz-score-summary')).toBeVisible();
    expect(await page.getByTestId('quiz-score-summary').innerText()).toBe(summaryBefore);

    trap.assertNoErrors();
  });

  test('T1-F3-05: activeChapterId, activeTab, and theme persist across reload', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);

    const startTheme = await getTheme(page);
    const targetTheme = startTheme === 'light' ? 'dark' : 'light';
    await page.getByTestId('theme-toggle').click();
    await navigateTo(page, 'ch2', 'quiz');

    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });

    expect(await getTheme(page)).toBe(targetTheme);
    const state = await readPersistedState(page);
    expect(state?.activeChapterId).toBe('ch2');
    expect(state?.activeTab).toBe('quiz');
    expect(state?.theme).toBe(targetTheme);
    expect(await page.locator('body').innerText()).toMatch(/Chương\s*2/i);

    trap.assertNoErrors();
  });

  // =========================================================================
  // F4: R2 Chương 1 Review Content (Nhập môn cơ sở LTTT)
  // =========================================================================

  test('T1-F4-01: Ch 1 title and overview render under nav-ch1', async ({ page }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch1', 'theory');
    const text = await page.locator('body').innerText();
    expect(text).toMatch(/Chương\s*1/i);
    expect(text).toMatch(/Nhập môn|truyền tin/i);
    trap.assertNoErrors();
  });

  test('T1-F4-02 @full-content: Ch 1 tab-theory covers sections 1.1-1.2 and HTTT diagram', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch1', 'theory');
    const { combined } = await getRenderedAndMathText(page);
    expect(combined).toMatch(/1\.1/);
    expect(combined).toMatch(/1\.2/);
    expect(combined).toMatch(/hệ thống truyền tin|nguồn tin|bộ mã hóa|kênh/i);
    const svgCount = await page.locator('svg').count();
    expect(svgCount).toBeGreaterThan(0);
    trap.assertNoErrors();
  });

  test('T1-F4-03 @full-content: Ch 1 tab-exercises renders >= 6 worked exercises', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch1', 'exercises');
    const ids = await getDynamicIds(page, 'exercise-card-');
    expect(ids.length).toBeGreaterThanOrEqual(6);
    trap.assertNoErrors();
  });

  test('T1-F4-04 @full-content: Ch 1 tab-quiz renders >= 18 quiz questions', async ({ page }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch1', 'quiz');
    const ids = await getDynamicIds(page, 'quiz-card-');
    expect(ids.length).toBeGreaterThanOrEqual(18);
    trap.assertNoErrors();
  });

  test('T1-F4-05: Ch 1 quiz submission shows quiz-score-summary and explanation feedback', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);
    await navigateTo(page, 'ch1', 'quiz');
    const ids = await getDynamicIds(page, 'quiz-card-');
    expect(ids.length).toBeGreaterThanOrEqual(1);
    const firstQ = ids[0];
    const card = page.getByTestId(`quiz-card-${firstQ}`);
    const beforeCardLen = (await card.innerText()).length;

    await answerQuizCard(page, firstQ);
    await submitQuiz(page, firstQ);

    await expect(page.getByTestId('quiz-score-summary')).toBeVisible();
    await expect(card.locator('.quiz-explanation')).toBeVisible();
    const afterCardText = await card.innerText();
    expect(afterCardText.length).toBeGreaterThan(beforeCardLen);
    expect(afterCardText).toMatch(/Giải thích/i);
    trap.assertNoErrors();
  });

  // =========================================================================
  // F5: R2 Chương 2 Review Content (Lý thuyết thông tin thống kê)
  // =========================================================================

  test('T1-F5-01: Ch 2 title and overview render under nav-ch2', async ({ page }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch2', 'theory');
    const text = await page.locator('body').innerText();
    expect(text).toMatch(/Chương\s*2/i);
    expect(text).toMatch(/thông tin thống kê/i);
    trap.assertNoErrors();
  });

  test('T1-F5-02 @full-content: Ch 2 tab-theory covers sections 2.1-2.6 and formulas', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch2', 'theory');
    await assertKatexValid(page, true);
    const { combined } = await getRenderedAndMathText(page);
    expect(combined).toMatch(/2\.1/);
    expect(combined).toMatch(/2\.6|kênh/i);
    expect(combined).toMatch(/entropi|entropy/i);
    trap.assertNoErrors();
  });

  test('T1-F5-03 @full-content: Ch 2 tab-exercises renders >= 10 worked exercises', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch2', 'exercises');
    const ids = await getDynamicIds(page, 'exercise-card-');
    expect(ids.length).toBeGreaterThanOrEqual(10);
    trap.assertNoErrors();
  });

  test('T1-F5-04 @full-content: Ch 2 tab-quiz renders >= 25 quiz questions', async ({ page }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch2', 'quiz');
    const ids = await getDynamicIds(page, 'quiz-card-');
    expect(ids.length).toBeGreaterThanOrEqual(25);
    trap.assertNoErrors();
  });

  test('T1-F5-05 @full-content: Ch 2 exercises cover Bayes, redundancy, BSC and Gaussian channel', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch2', 'exercises');
    await expandAllExercisesInCurrentTab(page);
    const exText = await getRenderedAndMathText(page);
    await navigateTo(page, 'ch2', 'theory');
    const thText = await getRenderedAndMathText(page);
    const all = `${thText.combined} ${exText.combined}`;

    expect(all).toMatch(/Bayes/i);
    expect(all).toMatch(/\\mu|hệ số nén|độ dư/i);
    expect(all).toMatch(/BSC|đối xứng/i);
    expect(all).toMatch(/Gauss|Gausse/i);
    trap.assertNoErrors();
  });

  // =========================================================================
  // F6: R2 Chương 3 Review Content (Lý thuyết mã)
  // =========================================================================

  test('T1-F6-01: Ch 3 title and overview render under nav-ch3', async ({ page }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch3', 'theory');
    const text = await page.locator('body').innerText();
    expect(text).toMatch(/Chương\s*3/i);
    expect(text).toMatch(/lý thuyết mã/i);
    trap.assertNoErrors();
  });

  test('T1-F6-02 @full-content: Ch 3 tab-theory covers sections 3.1-3.4 and formulas', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch3', 'theory');
    await assertKatexValid(page, true);
    const { combined } = await getRenderedAndMathText(page);
    expect(combined).toMatch(/3\.1/);
    expect(combined).toMatch(/3\.4|Cyclic/i);
    trap.assertNoErrors();
  });

  test('T1-F6-03 @full-content: Ch 3 tab-exercises renders >= 10 worked exercises', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch3', 'exercises');
    const ids = await getDynamicIds(page, 'exercise-card-');
    expect(ids.length).toBeGreaterThanOrEqual(10);
    trap.assertNoErrors();
  });

  test('T1-F6-04 @full-content: Ch 3 tab-quiz renders >= 25 quiz questions', async ({ page }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch3', 'quiz');
    const ids = await getDynamicIds(page, 'quiz-card-');
    expect(ids.length).toBeGreaterThanOrEqual(25);
    trap.assertNoErrors();
  });

  test('T1-F6-05 @full-content: Ch 3 covers Prefix, Hamming d0, Huffman and Cyclic codes', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch3', 'theory');
    const thText = await getRenderedAndMathText(page);
    await navigateTo(page, 'ch3', 'exercises');
    await expandAllExercisesInCurrentTab(page);
    const exText = await getRenderedAndMathText(page);
    const all = `${thText.combined} ${exText.combined}`;

    expect(all).toMatch(/Prefix|tiền tố/i);
    expect(all).toMatch(/Hamming|d_0/i);
    expect(all).toMatch(/Huffman/i);
    expect(all).toMatch(/Cyclic/i);
    trap.assertNoErrors();
  });

  // =========================================================================
  // F7: R2 Chương 4 Review Content (Lý thuyết tín hiệu)
  // =========================================================================

  test('T1-F7-01: Ch 4 title and overview render under nav-ch4', async ({ page }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch4', 'theory');
    const text = await page.locator('body').innerText();
    expect(text).toMatch(/Chương\s*4/i);
    expect(text).toMatch(/tín hiệu/i);
    trap.assertNoErrors();
  });

  test('T1-F7-02 @full-content: Ch 4 tab-theory covers sections 4.1-4.3 with beginner explanations', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch4', 'theory');
    await assertKatexValid(page, true);
    const { visibleText, combined } = await getRenderedAndMathText(page);
    expect(visibleText.length).toBeGreaterThanOrEqual(800);
    expect(combined).toMatch(/4\.1/);
    expect(combined).toMatch(/4\.2/);
    expect(combined).toMatch(/4\.3/);
    trap.assertNoErrors();
  });

  test('T1-F7-03 @full-content: Ch 4 tab-exercises renders >= 10 worked exercises', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch4', 'exercises');
    const ids = await getDynamicIds(page, 'exercise-card-');
    expect(ids.length).toBeGreaterThanOrEqual(10);
    trap.assertNoErrors();
  });

  test('T1-F7-04 @full-content: Ch 4 tab-quiz renders >= 22 quiz questions', async ({ page }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch4', 'quiz');
    const ids = await getDynamicIds(page, 'quiz-card-');
    expect(ids.length).toBeGreaterThanOrEqual(22);
    trap.assertNoErrors();
  });

  test('T1-F7-05 @full-content: Ch 4 covers Fourier, Wiener-Khinchin, Hilbert and Kachennhicov', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch4', 'theory');
    const thText = await getRenderedAndMathText(page);
    await navigateTo(page, 'ch4', 'exercises');
    await expandAllExercisesInCurrentTab(page);
    const exText = await getRenderedAndMathText(page);
    const all = `${thText.combined} ${exText.combined}`;

    expect(all).toMatch(/Fourier/i);
    expect(all).toMatch(/Wiener|Winner|Khinchin/i);
    expect(all).toMatch(/Hilbert|tín hiệu giải tích/i);
    expect(all).toMatch(/Kachennhicov|Kotelnikov/i);
    trap.assertNoErrors();
  });
});
