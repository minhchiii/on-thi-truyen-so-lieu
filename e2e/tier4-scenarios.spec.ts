import { expect, test } from '@playwright/test';
import {
  answerQuizCard,
  assertKatexValid,
  assertNoStrayExamContent,
  assertNoStubText,
  assertThemeContrast,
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
  setTheme,
  submitQuizIds,
  TAB_IDS,
} from './helpers';

test.describe('Tier 4: Real-World Student Workflows & Rubric Acceptance (8 tests)', () => {
  test('T4-01 @full-content: Student workflow — reviewing Ch 1-3 exercises and practice quizzes with reload', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);

    const completedIds: string[] = [];
    const submittedQuizIds: string[] = [];

    for (const ch of ['ch1', 'ch2', 'ch3'] as const) {
      await navigateTo(page, ch, 'exercises');
      const exIds = await getDynamicIds(page, 'exercise-card-');
      expect(exIds.length).toBeGreaterThanOrEqual(2);

      await page.getByTestId(`toggle-solution-${exIds[0]}`).click();
      await page.getByTestId(`toggle-complete-${exIds[0]}`).click();
      await page.getByTestId(`toggle-complete-${exIds[1]}`).click();
      completedIds.push(exIds[0], exIds[1]);

      await page.getByTestId('tab-quiz').click();
      const quizIds = await getDynamicIds(page, 'quiz-card-');
      expect(quizIds.length).toBeGreaterThanOrEqual(3);
      const take = quizIds.slice(0, 3);
      for (const qId of take) {
        await answerQuizCard(page, qId);
        submittedQuizIds.push(qId);
      }
      await submitQuizIds(page, take);
      await expect(page.getByTestId('quiz-score-summary')).toBeVisible();
    }

    await expectOverallProgressCount(page, completedIds.length, undefined, submittedQuizIds.length);

    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });
    await expectOverallProgressCount(page, completedIds.length, undefined, submittedQuizIds.length);

    const state = await readPersistedState(page);
    for (const id of completedIds) {
      expect(state?.completedExercises?.[id]).toBe(true);
    }
    for (const qId of submittedQuizIds) {
      expect(state?.quizSubmitted?.[qId]).toBe(true);
      expect(state?.quizAnswers?.[qId]).not.toBeUndefined();
    }

    trap.assertNoErrors();
  });

  test('T4-02 @full-content: Student workflow — learning Ch 4 Signal Theory, exercises, and quiz from scratch', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);

    // Step 1: Study Ch 4 Theory
    await navigateTo(page, 'ch4', 'theory');
    await assertKatexValid(page, true);
    const th = await getRenderedAndMathText(page);
    expect(th.visibleText.length).toBeGreaterThanOrEqual(800);
    expect(th.combined).toMatch(/4\.1/);
    expect(th.combined).toMatch(/4\.2/);
    expect(th.combined).toMatch(/4\.3/);
    expect(th.combined).toMatch(/Fourier/i);
    expect(th.combined).toMatch(/Hilbert/i);
    expect(th.combined).toMatch(/Kachennhicov|Kotelnikov/i);

    // Step 2: Practice 3 Ch 4 Exercises
    await page.getByTestId('tab-exercises').click();
    const exIds = await getDynamicIds(page, 'exercise-card-');
    expect(exIds.length).toBeGreaterThanOrEqual(3);
    for (const id of exIds.slice(0, 3)) {
      await page.getByTestId(`toggle-solution-${id}`).click();
      await page.getByTestId(`toggle-complete-${id}`).click();
    }
    await expectOverallProgressCount(page, 3, undefined, 0);

    // Step 3: Complete 5 Ch 4 Quiz questions
    await page.getByTestId('tab-quiz').click();
    const quizIds = await getDynamicIds(page, 'quiz-card-');
    expect(quizIds.length).toBeGreaterThanOrEqual(5);
    const takeQ = quizIds.slice(0, 5);
    for (const qId of takeQ) {
      await answerQuizCard(page, qId, '0.5');
    }
    await submitQuizIds(page, takeQ);
    await expect(page.getByTestId('quiz-score-summary')).toBeVisible();
    await expectOverallProgressCount(page, 3, undefined, takeQ.length);
    await expect(page.getByTestId(`quiz-card-${takeQ[0]}`)).toContainText(/Chính xác|Chưa đúng/);
    await expect(page.getByTestId(`quiz-card-${takeQ[0]}`)).toContainText(/Giải thích/);
    const scoreBefore = await page.getByTestId('quiz-score-summary').innerText();

    // Step 4: Reload and verify full Ch 4 state restored
    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });
    await expectOverallProgressCount(page, 3, undefined, takeQ.length);
    await expect(page.getByTestId('quiz-score-summary')).toBeVisible();
    expect(await page.getByTestId('quiz-score-summary').innerText()).toBe(scoreBefore);

    const state = await readPersistedState(page);
    expect(state?.activeChapterId).toBe('ch4');
    expect(state?.activeTab).toBe('quiz');
    for (const id of exIds.slice(0, 3)) {
      expect(state?.completedExercises?.[id]).toBe(true);
    }
    for (const qId of takeQ) {
      expect(state?.quizSubmitted?.[qId]).toBe(true);
      expect(state?.quizAnswers?.[qId]).not.toBeUndefined();
    }

    trap.assertNoErrors();
  });

  test('T4-03 @full-content: Independent rubric audit — course identity, 4-chapter minimums, and zero stub scan', async ({
    page,
  }) => {
    const trap = await gotoApp(page);

    const introText = await page.locator('body').innerText();
    expect(introText).toMatch(/Cơ sở lý thuyết truyền tin/i);
    expect(introText).toMatch(/Kỹ thuật truyền số liệu/i);

    const minimums: Record<
      (typeof CHAPTER_IDS)[number],
      { exercises: number; quizzes: number }
    > = {
      ch1: { exercises: 6, quizzes: 18 },
      ch2: { exercises: 10, quizzes: 25 },
      ch3: { exercises: 10, quizzes: 25 },
      ch4: { exercises: 10, quizzes: 22 },
    };

    for (const ch of CHAPTER_IDS) {
      await navigateTo(page, ch, 'theory');
      await assertKatexValid(page, ch !== 'ch1');
      const thText = await page.locator('body').innerText();
      expect(thText.length, `${ch}/theory too short`).toBeGreaterThanOrEqual(800);
      assertNoStrayExamContent(thText, `${ch}/theory`);
      if (ch === 'ch1') {
        expect(thText).toMatch(/đơn trị hai chiều/i);
        expect(thText).toMatch(/tính thống kê/i);
        expect(thText).toMatch(/tính hàm ý/i);
        expect(thText).toMatch(/tổn hao năng lượng/i);
        expect(thText).toMatch(/mất mát thông tin/i);
      }

      await page.getByTestId('tab-exercises').click();
      const exIds = await getDynamicIds(page, 'exercise-card-');
      expect(exIds.length, `${ch} exercise count`).toBeGreaterThanOrEqual(minimums[ch].exercises);

      // Verify first and last exercise solutions expand cleanly with substantial text
      for (const exId of [exIds[0], exIds[exIds.length - 1]]) {
        const card = page.getByTestId(`exercise-card-${exId}`);
        const collapsedLen = (await card.innerText()).length;
        await page.getByTestId(`toggle-solution-${exId}`).click();
        const expandedText = await card.innerText();
        expect(expandedText.length).toBeGreaterThan(collapsedLen);
      }
      assertNoStrayExamContent(await page.locator('body').innerText(), `${ch}/exercises`);

      await page.getByTestId('tab-quiz').click();
      const qIds = await getDynamicIds(page, 'quiz-card-');
      expect(qIds.length, `${ch} quiz count`).toBeGreaterThanOrEqual(minimums[ch].quizzes);
      assertNoStrayExamContent(await page.locator('body').innerText(), `${ch}/quiz`);
    }

    trap.assertNoErrors();
  });

  test('T4-04 @full-content: Independent rubric audit — Ch 3 LSB-first Cyclic, systematic f(x), p.39, Huffman, and Hamming d0', async ({
    page,
  }) => {
    const trap = await gotoApp(page);

    await navigateTo(page, 'ch3', 'theory');
    await assertKatexValid(page, true);
    const th = await getRenderedAndMathText(page);

    await navigateTo(page, 'ch3', 'exercises');
    await expandAllExercisesInCurrentTab(page);
    await assertKatexValid(page, true);
    const ex = await getRenderedAndMathText(page);

    await navigateTo(page, 'ch3', 'quiz');
    const qz = await getRenderedAndMathText(page);

    const all = `${th.combined} ${ex.combined} ${qz.combined}`.replace(/\s+/g, ' ');

    // Authoritative LSB-first (a_0 on left) and systematic f(x) = r(x) + x^r a_i(x)
    expect(all).toMatch(/a_0.*bên trái|LSB-?first|a_0\s*\+\s*a_1\s*x/i);
    expect(all).toMatch(/r\s*\(\s*x\s*\)\s*\+\s*x\^\{?(?:r|n\s*-\s*k)\}?/i);
    // Worked LSB-first Cyclic (7,4) results & Chương 3.pdf p.39
    expect(all).toMatch(/1\s*\+\s*x\^\{?2\}?\s*\+\s*x\^\{?3\}?/);
    expect(all).toMatch(/1011110|1001010|1001100/);
    // Prefix, Hamming d_0, Huffman branch rule
    expect(all).toMatch(/Prefix|tiền tố/i);
    expect(all).toMatch(/d_0|2t\s*\+\s*1|\\delta\s*\+\s*1/i);
    expect(all).toMatch(/Huffman/i);
    expect(all).toMatch(/nhánh trên|nhánh dưới/i);

    trap.assertNoErrors();
  });

  test('T4-05 @full-content: Independent rubric audit — Ch 2 [Bit]/[Nat]/[Hart], mu/Dn, full BSC, and Gaussian channel', async ({
    page,
  }) => {
    const trap = await gotoApp(page);

    await navigateTo(page, 'ch2', 'theory');
    await assertKatexValid(page, true);
    const th = await getRenderedAndMathText(page);

    await navigateTo(page, 'ch2', 'exercises');
    await expandAllExercisesInCurrentTab(page);
    await assertKatexValid(page, true);
    const ex = await getRenderedAndMathText(page);

    await navigateTo(page, 'ch2', 'quiz');
    const qz = await getRenderedAndMathText(page);

    const all = `${th.combined} ${ex.combined} ${qz.combined}`.replace(/\s+/g, ' ');
    expect(all).toMatch(/\bBit\b/i);
    expect(all).toMatch(/\bNat\b/i);
    expect(all).toMatch(/\bHart\b/i);
    expect(all).toMatch(/\\mu|hệ số nén/i);
    expect(all).toMatch(/D_n|độ dư/i);
    expect(all).toMatch(/BSC|kênh.*đối xứng/i);
    expect(all).toMatch(/I\s*\(\s*A\s*[,;]?\s*B\s*\)|lượng thông tin tương hỗ/i);
    expect(all).toMatch(/H_?1?\s*\(\s*A\s*\)|Entropie/i);
    expect(all).toMatch(/C['’]?\s*=|thông lượng|khả năng thông qua/i);
    expect(all).toMatch(/Gauss|Gausse/i);

    trap.assertNoErrors();
  });

  test('T4-06 @full-content: Independent rubric audit — Ch 4 Fourier 1/2 a_0, Parseval, Wiener-Khinchin, Hilbert, and Kachennhicov', async ({
    page,
  }) => {
    const trap = await gotoApp(page);

    await navigateTo(page, 'ch4', 'theory');
    await assertKatexValid(page, true);
    const th = await getRenderedAndMathText(page);

    await navigateTo(page, 'ch4', 'exercises');
    await expandAllExercisesInCurrentTab(page);
    await assertKatexValid(page, true);
    const ex = await getRenderedAndMathText(page);

    await navigateTo(page, 'ch4', 'quiz');
    const qz = await getRenderedAndMathText(page);

    const all = `${th.combined} ${ex.combined} ${qz.combined}`.replace(/\s+/g, ' ');
    expect(all).toMatch(
      /\\(?:[dt]?frac)\{\s*1\s*\}\{\s*2\s*\}\s*a_0|\\(?:[dt]?frac)\{\s*a_0\s*\}\{\s*2\s*\}|1\/2\s*a_0|0[.,]5\s*a_0/i,
    );
    expect(all).toMatch(/Parseval/i);
    expect(all).toMatch(/Wiener|Winner|Khinchin/i);
    expect(all).toMatch(/Hilbert|tín hiệu giải tích/i);
    expect(all).toMatch(/-\s*\\?cos/i);
    expect(all).toMatch(/Kachennhicov|Kotelnikov/i);
    expect(all).toMatch(/\\Delta\s*t|2\s*f_c/i);
    expect(all).toMatch(/B\s*=\s*f_c\s*(?:\\cdot\s*)?T|f_c\s*(?:\\cdot\s*)?T/i);
    expect(all).toMatch(/\\sqrt\{\s*2\s*B\s*(?:\\cdot\s*)?P\s*\}|√\s*\(?\s*2\s*B\s*P/i);

    trap.assertNoErrors();
  });

  test('T4-07 @full-content: Independent rubric audit — PHUONG_AN_THIET_KE.md complete compliance', async () => {
    const doc = readDesignDoc();
    expect(doc.length).toBeGreaterThanOrEqual(2500);
    expect(doc).not.toContain('\uFFFD');

    expect(doc).toMatch(/Cơ sở lý thuyết truyền tin/i);
    expect(doc).toMatch(/Kỹ thuật truyền số liệu/i);
    expect(doc).toMatch(/Học viện Kỹ thuật Mật mã|HVKTMM/i);
    expect(doc).toMatch(/Phạm Thị Thúy An/i);

    expect(doc).toMatch(/Nhập môn/i);
    expect(doc).toMatch(/thông tin thống kê/i);
    expect(doc).toMatch(/lý thuyết mã/i);
    expect(doc).toMatch(/lý thuyết tín hiệu/i);

    expect(doc).toMatch(/LSB|a_0/i);
    expect(doc).toMatch(/Bit/i);
    expect(doc).toMatch(/Fourier/i);
    expect(doc).toMatch(/Kachennhicov|Kotelnikov/i);
    assertNoStubText(doc, 'PHUONG_AN_THIET_KE.md');
  });

  test('T4-08 @full-content: End-to-end dark-mode exam simulation across two consecutive reloads', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);

    await setTheme(page, 'dark');
    await assertThemeContrast(page, 'dark');

    // Ch 4: complete 1 exercise
    await navigateTo(page, 'ch4', 'exercises');
    const ch4Ex = await getDynamicIds(page, 'exercise-card-');
    expect(ch4Ex.length).toBeGreaterThanOrEqual(1);
    await page.getByTestId(`toggle-complete-${ch4Ex[0]}`).click();

    // Ch 2: submit 5 quiz questions
    await navigateTo(page, 'ch2', 'quiz');
    const ch2Q = (await getDynamicIds(page, 'quiz-card-')).slice(0, 5);
    expect(ch2Q.length).toBe(5);
    for (const qId of ch2Q) {
      await answerQuizCard(page, qId, '0.5');
    }
    await submitQuizIds(page, ch2Q);

    // Ch 3: submit 5 quiz questions
    await navigateTo(page, 'ch3', 'quiz');
    const ch3Q = (await getDynamicIds(page, 'quiz-card-')).slice(0, 5);
    expect(ch3Q.length).toBe(5);
    for (const qId of ch3Q) {
      await answerQuizCard(page, qId, '1001011');
    }
    await submitQuizIds(page, ch3Q);

    // Reload #1
    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });
    expect(await getTheme(page)).toBe('dark');
    await expectOverallProgressCount(page, 1, undefined, ch2Q.length + ch3Q.length);

    // Ch 1: complete 1 more exercise
    await navigateTo(page, 'ch1', 'exercises');
    const ch1Ex = await getDynamicIds(page, 'exercise-card-');
    expect(ch1Ex.length).toBeGreaterThanOrEqual(1);
    await page.getByTestId(`toggle-complete-${ch1Ex[0]}`).click();

    // Reload #2
    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });
    expect(await getTheme(page)).toBe('dark');
    await expectOverallProgressCount(page, 2, undefined, ch2Q.length + ch3Q.length);

    const state = await readPersistedState(page);
    expect(state?.completedExercises?.[ch4Ex[0]]).toBe(true);
    expect(state?.completedExercises?.[ch1Ex[0]]).toBe(true);
    for (const qId of [...ch2Q, ...ch3Q]) {
      expect(state?.quizSubmitted?.[qId]).toBe(true);
      expect(state?.quizAnswers?.[qId]).not.toBeUndefined();
    }

    // Verify all 4 chapter navs remain accessible in dark mode with 0 errors
    for (const ch of CHAPTER_IDS) {
      await navigateTo(page, ch, TAB_IDS[0]);
    }
    trap.assertNoErrors();
  });
});
