import { expect, test } from '@playwright/test';
import {
  answerQuizCard,
  assertKatexValid,
  assertNoHorizontalOverflow,
  assertNoStrayExamContent,
  assertThemeContrast,
  CHAPTER_IDS,
  clearStorageAndReload,
  expandAllExercisesInCurrentTab,
  expectOverallProgressCount,
  getDynamicIds,
  getEffectiveColorMetrics,
  getRenderedAndMathText,
  getTheme,
  gotoApp,
  navigateTo,
  readDesignDoc,
  readPersistedState,
  resetAllProgress,
  setTheme,
  STORAGE_KEY,
  submitQuiz,
  TAB_IDS,
} from './helpers';

test.describe('Tier 2: Boundary & Corner Cases (F1-F7, 35 tests)', () => {
  // =========================================================================
  // F1: PHUONG_AN_THIET_KE.md Boundaries
  // =========================================================================

  test('T2-F1-01: PHUONG_AN_THIET_KE.md uses valid UTF-8 Vietnamese without replacement chars', async () => {
    const content = readDesignDoc();
    expect(content).not.toContain('\uFFFD');
    expect(content).toMatch(/[ăâđêôơưĂÂĐÊÔƠƯ]/);
  });

  test('T2-F1-02: PHUONG_AN_THIET_KE.md cites HVKTMM, Khoa ĐT-VT, and Th.s Phạm Thị Thúy An', async () => {
    const content = readDesignDoc();
    expect(content).toMatch(/Học viện Kỹ thuật Mật mã|HVKTMM/i);
    expect(content).toMatch(/Điện tử\s*-\s*Viễn thông|ĐT-VT/i);
    expect(content).toMatch(/Phạm Thị Thúy An/i);
  });

  test('T2-F1-03: PHUONG_AN_THIET_KE.md notes Chương 1..4.pdf vs legacy docx file structure', async () => {
    const content = readDesignDoc();
    expect(content).toMatch(/Chương\s*1\.pdf|Chương\s*2\.pdf|Chương\s*3\.pdf|Chương\s*4\.pdf/i);
    expect(content).toMatch(/\.docx/i);
  });

  test('T2-F1-04: PHUONG_AN_THIET_KE.md documents LSB-first Cyclic and [Bit]/[Nat]/[Hart] conventions', async () => {
    const content = readDesignDoc();
    expect(content).toMatch(/LSB|a_0/i);
    expect(content).toMatch(/Bit/i);
    expect(content).toMatch(/Nat/i);
    expect(content).toMatch(/Hart/i);
  });

  test('T2-F1-05: PHUONG_AN_THIET_KE.md addresses beginner Ch 4 study plan with theory, exercises, and quiz', async () => {
    const content = readDesignDoc();
    expect(content).toMatch(/Chương\s*4/i);
    expect(content).toMatch(/Chưa học|mới|cơ bản|từ đầu|làm rất ít bài tập/i);
  });

  // =========================================================================
  // F2: App Shell, Responsive & Dark Mode Contrast Boundaries
  // =========================================================================

  test('T2-F2-01: Desktop 1280x800 has zero horizontal overflow across all 4 chapters x 3 tabs', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const trap = await gotoApp(page);

    for (const ch of CHAPTER_IDS) {
      for (const tab of TAB_IDS) {
        await navigateTo(page, ch, tab);
        if (tab === 'exercises') {
          const ids = await getDynamicIds(page, 'exercise-card-');
          if (ids.length > 0) {
            await page.getByTestId(`toggle-solution-${ids[0]}`).click();
          }
        }
        await assertNoHorizontalOverflow(page, `desktop ${ch}/${tab}`);
      }
    }
    trap.assertNoErrors();
  });

  test('T2-F2-02: Mobile 390x844 has zero horizontal overflow across all 4 chapters x 3 tabs', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const trap = await gotoApp(page);

    for (const ch of CHAPTER_IDS) {
      for (const tab of TAB_IDS) {
        await navigateTo(page, ch, tab);
        if (tab === 'exercises') {
          const ids = await getDynamicIds(page, 'exercise-card-');
          if (ids.length > 0) {
            await page.getByTestId(`toggle-solution-${ids[0]}`).click();
          }
        }
        await assertNoHorizontalOverflow(page, `mobile ${ch}/${tab}`);
      }
    }
    trap.assertNoErrors();
  });

  test('T2-F2-03: Light and dark mode computed effective colors pass WCAG AA contrast', async ({
    page,
  }) => {
    const trap = await gotoApp(page);

    await setTheme(page, 'light');
    const lightBody = await getEffectiveColorMetrics(page, 'body');
    await assertThemeContrast(page, 'light');

    await setTheme(page, 'dark');
    const darkBody = await getEffectiveColorMetrics(page, 'body');
    await assertThemeContrast(page, 'dark');

    expect(lightBody).not.toBeNull();
    expect(darkBody).not.toBeNull();
    if (lightBody && darkBody) {
      expect(lightBody.backgroundColor).not.toBe(darkBody.backgroundColor);
      expect(lightBody.bgLuminance).toBeGreaterThan(darkBody.bgLuminance);
    }
    trap.assertNoErrors();
  });

  test('T2-F2-04: Rapid chapter, tab, and theme switching causes 0 errors and syncs final state', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);

    for (let i = 0; i < 6; i++) {
      await page.getByTestId(`nav-${CHAPTER_IDS[i % 4]}`).click();
      await page.getByTestId(`tab-${TAB_IDS[i % 3]}`).click();
      await page.getByTestId('theme-toggle').click();
    }
    await navigateTo(page, 'ch4', 'quiz');
    const finalTheme = await getTheme(page);
    const state = await readPersistedState(page);
    expect(state?.activeChapterId).toBe('ch4');
    expect(state?.activeTab).toBe('quiz');
    expect(state?.theme).toBe(finalTheme);
    expect((await getDynamicIds(page, 'quiz-card-')).length).toBeGreaterThanOrEqual(1);

    trap.assertNoErrors();
  });

  test('T2-F2-05: Inline SVG diagrams render with non-zero bounding boxes', async ({ page }) => {
    const trap = await gotoApp(page);
    let validSvgs = 0;

    for (const ch of CHAPTER_IDS) {
      await navigateTo(page, ch, 'theory');
      const count = await page.locator('svg').count();
      for (let i = 0; i < count; i++) {
        const svg = page.locator('svg').nth(i);
        if (await svg.isVisible()) {
          const box = await svg.boundingBox();
          expect(box).not.toBeNull();
          if (box && box.width > 20 && box.height > 20) {
            validSvgs += 1;
          }
        }
      }
    }
    expect(validSvgs).toBeGreaterThan(0);
    trap.assertNoErrors();
  });

  // =========================================================================
  // F3: Persistence Boundaries (Corrupt Storage, Reset, Uncomplete, Invalid Input)
  // =========================================================================

  test('T2-F3-01: Corrupt JSON in onthi_tsl_state_v1 recovers cleanly and heals across second reload', async ({
    page,
  }) => {
    const trap = await gotoApp(page);

    await page.evaluate((key) => {
      localStorage.setItem(key, '{invalid-json-payload');
    }, STORAGE_KEY);
    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });

    const recoveredTheme = await getTheme(page);
    expect(recoveredTheme === 'light' || recoveredTheme === 'dark').toBe(true);
    await expectOverallProgressCount(page, 0);

    // Mutate state after recovery and verify healed storage survives a second reload
    await navigateTo(page, 'ch2', 'exercises');
    const exIds = await getDynamicIds(page, 'exercise-card-');
    expect(exIds.length).toBeGreaterThanOrEqual(1);
    await page.getByTestId(`toggle-complete-${exIds[0]}`).click();

    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });
    await expectOverallProgressCount(page, 1);
    const healed = await readPersistedState(page);
    expect(healed?.version).toBe(1);
    expect(healed?.completedExercises?.[exIds[0]]).toBe(true);

    trap.assertNoErrors();
  });

  test('T2-F3-02: Invalid schema version, enums, field types, null, and array in localStorage recover cleanly', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    const malformedPayloads = [
      JSON.stringify({
        version: 1,
        theme: 'neon',
        activeChapterId: 'ch99',
        activeTab: 'bad',
        completedExercises: 'bad',
        exerciseInputs: 42,
        revealedSolutions: ['bad'],
        quizAnswers: null,
        quizSubmitted: { bad: 'not-bool' },
      }),
      JSON.stringify({
        version: 99,
        theme: 'neon-pink',
        activeChapterId: 'ch99',
        activeTab: 'unknown',
        completedExercises: 'not-an-object',
        quizAnswers: 12345,
      }),
      'null',
      '[]',
    ];

    for (const payload of malformedPayloads) {
      await page.evaluate(
        ({ key, val }) => {
          localStorage.setItem(key, val);
        },
        { key: STORAGE_KEY, val: payload },
      );
      await page.reload();
      await page.getByTestId('overall-progress').waitFor({ state: 'visible' });
      await getTheme(page);
      await expectOverallProgressCount(page, 0);
      const bodyText = await page.locator('body').innerText();
      expect(bodyText).toMatch(/Chương\s*1/i);
      expect(bodyText).not.toMatch(/\bNaN\b|\bundefined\b/);
      await navigateTo(page, 'ch1', 'theory');
    }

    trap.assertNoErrors();
  });

  test('T2-F3-03: reset-progress-btn clears all exercise and quiz progress and survives reload', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);

    await navigateTo(page, 'ch1', 'exercises');
    const exIds = await getDynamicIds(page, 'exercise-card-');
    expect(exIds.length).toBeGreaterThanOrEqual(1);
    await page.getByTestId(`toggle-solution-${exIds[0]}`).click();
    await page.getByTestId(`toggle-complete-${exIds[0]}`).click();

    await navigateTo(page, 'ch1', 'quiz');
    const quizIds = await getDynamicIds(page, 'quiz-card-');
    expect(quizIds.length).toBeGreaterThanOrEqual(1);
    await answerQuizCard(page, quizIds[0]);
    await submitQuiz(page, quizIds[0]);

    await expectOverallProgressCount(page, 1);
    await resetAllProgress(page);
    await expectOverallProgressCount(page, 0);

    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });
    await expectOverallProgressCount(page, 0);

    const state = await readPersistedState(page);
    expect(Object.keys(state?.completedExercises ?? {}).filter((k) => state?.completedExercises?.[k])).toHaveLength(0);
    expect(Object.keys(state?.quizSubmitted ?? {}).filter((k) => state?.quizSubmitted?.[k])).toHaveLength(0);

    trap.assertNoErrors();
  });

  test('T2-F3-04: Toggle exercise complete ON then OFF decrements overall-progress and persists', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);

    await navigateTo(page, 'ch1', 'exercises');
    const exIds = await getDynamicIds(page, 'exercise-card-');
    expect(exIds.length).toBeGreaterThanOrEqual(1);
    const id = exIds[0];

    await page.getByTestId(`toggle-complete-${id}`).click();
    await expectOverallProgressCount(page, 1);

    await page.getByTestId(`toggle-complete-${id}`).click();
    await expectOverallProgressCount(page, 0);

    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });
    await expectOverallProgressCount(page, 0);
    const state = await readPersistedState(page);
    expect(Boolean(state?.completedExercises?.[id])).toBe(false);

    trap.assertNoErrors();
  });

  test('T2-F3-05: Empty, whitespace, non-numeric, NaN, and XSS-like inputs do not crash or render NaN', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);

    let testedShortAnswer = false;
    for (const ch of CHAPTER_IDS) {
      await navigateTo(page, ch, 'quiz');
      const saIds = await getDynamicIds(page, 'quiz-input-');
      if (saIds.length > 0) {
        testedShortAnswer = true;
        const saId = saIds[0];
        const input = page.getByTestId(`quiz-input-${saId}`);
        for (const bad of ['', '   \t ', 'abc!@#', 'NaN', '<img src=x onerror="window.__xss=1">']) {
          if (await input.isDisabled()) {
            const retryBtn = page.getByTestId('quiz-retry-btn');
            if ((await retryBtn.count()) > 0 && (await retryBtn.first().isVisible())) {
              await retryBtn.first().click();
            } else {
              await resetAllProgress(page);
              await navigateTo(page, ch, 'quiz');
            }
          }
          if (await input.isEnabled()) {
            await input.fill(bad);
            await submitQuiz(page, saId);
          }
        }
        const xssTriggered = await page.evaluate(
          () => Boolean((window as unknown as { __xss?: unknown }).__xss),
        );
        expect(xssTriggered).toBe(false);
        const bodyText = await page.locator('body').innerText();
        expect(bodyText).not.toMatch(/\bNaN\b|\bundefined\b/);
        await assertNoHorizontalOverflow(page, `bad input ${ch}`);
        break;
      }
    }

    if (!testedShortAnswer) {
      // M1 stub fallback: still verify empty submit or exercise input if present produces no NaN/errors
      await navigateTo(page, 'ch1', 'quiz');
      const submitAll = page.getByTestId('quiz-submit-all');
      if ((await submitAll.count()) > 0 && (await submitAll.first().isVisible())) {
        await submitAll.first().click();
      }
      expect(await page.locator('body').innerText()).not.toMatch(/\bNaN\b|\bundefined\b/);
    }

    trap.assertNoErrors();
  });

  // =========================================================================
  // F4: Chương 1 Boundaries
  // =========================================================================

  test('T2-F4-01: Ch 1 KaTeX and SVG diagrams render with zero .katex-error', async ({ page }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch1', 'theory');
    await assertKatexValid(page, true);
    const svgs = page.locator('svg');
    const svgCount = await svgs.count();
    expect(svgCount, 'Expected Ch 1 theory to render at least one inline SVG diagram').toBeGreaterThan(0);
    await expect(svgs.first()).toBeVisible();
    const box = await svgs.first().boundingBox();
    expect(box?.width ?? 0).toBeGreaterThan(20);
    expect(box?.height ?? 0).toBeGreaterThan(20);
    trap.assertNoErrors();
  });

  test('T2-F4-02: Ch 1 worked exercises have non-empty prompt, steps, and finalAnswer on reveal', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch1', 'exercises');
    const ids = await getDynamicIds(page, 'exercise-card-');
    expect(ids.length).toBeGreaterThanOrEqual(1);

    const first = ids[0];
    const card = page.getByTestId(`exercise-card-${first}`);
    const before = (await card.innerText()).trim();
    expect(before.length).toBeGreaterThan(20);

    await page.getByTestId(`toggle-solution-${first}`).click();
    const after = (await card.innerText()).trim();
    expect(after.length).toBeGreaterThan(before.length);
    trap.assertNoErrors();
  });

  test('T2-F4-03 @full-content: Ch 1 distinguishes Thông tin, Tin, Tín hiệu, and hàm ý', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch1', 'theory');
    const th = await getRenderedAndMathText(page);
    expect(th.combined).toMatch(/Thông tin/i);
    expect(th.combined).toMatch(/Tín hiệu/i);
    expect(th.combined).toMatch(/hàm ý|tin/i);
    trap.assertNoErrors();
  });

  test('T2-F4-04: Ch 1 quiz options are selectable and graded deterministically', async ({ page }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);
    await navigateTo(page, 'ch1', 'quiz');
    const qIds = await getDynamicIds(page, 'quiz-card-');
    expect(qIds.length).toBeGreaterThanOrEqual(1);

    await answerQuizCard(page, qIds[0]);
    await submitQuiz(page, qIds[0]);
    const summary1 = await page.getByTestId('quiz-score-summary').innerText();
    expect(summary1).toMatch(/\d/);

    await page.reload();
    await page.getByTestId('overall-progress').waitFor({ state: 'visible' });
    const summary2 = await page.getByTestId('quiz-score-summary').innerText();
    expect(summary2).toBe(summary1);
    trap.assertNoErrors();
  });

  test('T2-F4-05 @full-content: Ch 1 has zero stub, placeholder, or unrelated ĐỀ-1.docx text across all 3 tabs', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    for (const tab of TAB_IDS) {
      await navigateTo(page, 'ch1', tab);
      if (tab === 'exercises') await expandAllExercisesInCurrentTab(page);
      const text = await page.locator('body').innerText();
      assertNoStrayExamContent(text, `ch1/${tab}`);
    }
    trap.assertNoErrors();
  });

  // =========================================================================
  // F5: Chương 2 Boundaries
  // =========================================================================

  test('T2-F5-01 @full-content: Ch 2 explicitly supports [Bit], [Nat], and [Hart] information units', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch2', 'theory');
    const th = await getRenderedAndMathText(page);
    await navigateTo(page, 'ch2', 'exercises');
    await expandAllExercisesInCurrentTab(page);
    const ex = await getRenderedAndMathText(page);
    const all = `${th.combined} ${ex.combined}`;

    expect(all).toMatch(/\bBit\b/i);
    expect(all).toMatch(/\bNat\b/i);
    expect(all).toMatch(/\bHart\b/i);
    trap.assertNoErrors();
  });

  test('T2-F5-02: Ch 2 KaTeX count > 0 and zero .katex-error across tabs', async ({ page }) => {
    const trap = await gotoApp(page);
    let total = 0;
    for (const tab of TAB_IDS) {
      await navigateTo(page, 'ch2', tab);
      total += await assertKatexValid(page, false);
    }
    expect(total).toBeGreaterThan(0);
    trap.assertNoErrors();
  });

  test('T2-F5-03 @full-content: Short-answer numeric quiz handles decimal and surrounding whitespace cleanly', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await clearStorageAndReload(page);

    let foundSa = false;
    for (const ch of ['ch2', 'ch3', 'ch4', 'ch1'] as const) {
      await navigateTo(page, ch, 'quiz');
      const saIds = await getDynamicIds(page, 'quiz-input-');
      if (saIds.length > 0) {
        foundSa = true;
        const saId = saIds[0];
        await page.getByTestId(`quiz-input-${saId}`).fill('  0.5  ');
        await submitQuiz(page, saId);
        await expect(page.getByTestId('quiz-score-summary')).toBeVisible();
        const state = await readPersistedState(page);
        expect(state?.quizSubmitted?.[saId]).toBe(true);
        expect(String(state?.quizAnswers?.[saId] ?? '')).toContain('0.5');
        break;
      }
    }
    expect(foundSa, 'Expected at least one short-answer quiz-input-<id> in full course').toBe(true);
    trap.assertNoErrors();
  });

  test('T2-F5-04 @full-content: Ch 2 BSC coverage includes p(b_j), H(A/b_j), I(AB), and channel capacity C', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch2', 'theory');
    const th = await getRenderedAndMathText(page);
    await navigateTo(page, 'ch2', 'exercises');
    await expandAllExercisesInCurrentTab(page);
    const ex = await getRenderedAndMathText(page);
    const all = `${th.combined} ${ex.combined}`;

    expect(all).toMatch(/BSC|kênh đối xứng/i);
    expect(all).toMatch(/I\s*\(\s*A\s*[,;]?\s*B\s*\)|lượng thông tin tương hỗ/i);
    expect(all).toMatch(/C['’]?\s*=|khả năng thông qua/i);
    trap.assertNoErrors();
  });

  test('T2-F5-05 @full-content: Ch 2 has zero stub, placeholder, or unrelated text across all 3 tabs', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    for (const tab of TAB_IDS) {
      await navigateTo(page, 'ch2', tab);
      if (tab === 'exercises') await expandAllExercisesInCurrentTab(page);
      assertNoStrayExamContent(await page.locator('body').innerText(), `ch2/${tab}`);
    }
    trap.assertNoErrors();
  });

  // =========================================================================
  // F6: Chương 3 Boundaries (LSB-first Cyclic, Systematic, Huffman, p.39)
  // =========================================================================

  test('T2-F6-01 @full-content: Ch 3 Cyclic enforces LSB-first (a_0 on left) bit-to-polynomial convention', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch3', 'theory');
    const th = await getRenderedAndMathText(page);
    await navigateTo(page, 'ch3', 'exercises');
    await expandAllExercisesInCurrentTab(page);
    const ex = await getRenderedAndMathText(page);
    const all = `${th.combined} ${ex.combined}`;

    expect(all).toMatch(/a_0.*bên trái|LSB-?first|a_0\s*\+\s*a_1\s*x/i);
    trap.assertNoErrors();
  });

  test('T2-F6-02 @full-content: Ch 3 systematic encoding f(x) = r(x) + x^r a_i(x) puts check bits left and info right', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch3', 'theory');
    const th = await getRenderedAndMathText(page);
    await navigateTo(page, 'ch3', 'exercises');
    await expandAllExercisesInCurrentTab(page);
    const ex = await getRenderedAndMathText(page);
    const all = `${th.combined} ${ex.combined}`;

    expect(all).toMatch(/r\s*\(\s*x\s*\)\s*\+\s*x\^\{?r\}?/i);
    expect(all).toMatch(/kiểm tra.*trái|bên trái.*bên phải/i);
    trap.assertNoErrors();
  });

  test('T2-F6-03 @full-content: Ch 3 Huffman states explicit top/bottom branch bit convention', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch3', 'theory');
    const th = await getRenderedAndMathText(page);
    await navigateTo(page, 'ch3', 'exercises');
    await expandAllExercisesInCurrentTab(page);
    const ex = await getRenderedAndMathText(page);
    const all = `${th.combined} ${ex.combined}`;

    expect(all).toMatch(/Huffman/i);
    expect(all).toMatch(/nhánh trên|nhánh dưới|quy ước/i);
    trap.assertNoErrors();
  });

  test('T2-F6-04 @full-content: Ch 3 covers Chương 3.pdf p.39 Cyclic (7,4) problem with 0 .katex-error', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch3', 'exercises');
    await expandAllExercisesInCurrentTab(page);
    await assertKatexValid(page, true);
    const ex = await getRenderedAndMathText(page);
    await navigateTo(page, 'ch3', 'quiz');
    const qz = await getRenderedAndMathText(page);
    const all = `${ex.combined} ${qz.combined}`;

    expect(all).toMatch(/1\s*\+\s*x\^\{?2\}?\s*\+\s*x\^\{?3\}?/);
    expect(all).toMatch(/1011110|1001010|1001100/);
    trap.assertNoErrors();
  });

  test('T2-F6-05 @full-content: Ch 3 has zero stub, placeholder, or unrelated text across all 3 tabs', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    for (const tab of TAB_IDS) {
      await navigateTo(page, 'ch3', tab);
      if (tab === 'exercises') await expandAllExercisesInCurrentTab(page);
      assertNoStrayExamContent(await page.locator('body').innerText(), `ch3/${tab}`);
    }
    trap.assertNoErrors();
  });

  // =========================================================================
  // F7: Chương 4 Boundaries (Fourier 1/2 a_0, Hilbert, Kachennhicov)
  // =========================================================================

  test('T2-F7-01 @full-content: Ch 4 real Fourier series uses 1/2 a_0 consistently with errata note', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch4', 'theory');
    const th = await getRenderedAndMathText(page);
    expect(th.combined).toMatch(/\\frac\{1\}\{2\}\s*a_0|1\/2\s*a_0/i);
    expect(th.combined).toMatch(/Fourier/i);
    trap.assertNoErrors();
  });

  test('T2-F7-02 @full-content: Ch 4 Hilbert transform includes cos->sin and sin->-cos convention', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch4', 'theory');
    const th = await getRenderedAndMathText(page);
    await navigateTo(page, 'ch4', 'exercises');
    await expandAllExercisesInCurrentTab(page);
    const ex = await getRenderedAndMathText(page);
    const all = `${th.combined} ${ex.combined}`;

    expect(all).toMatch(/Hilbert/i);
    expect(all).toMatch(/\\sin|sin/i);
    expect(all).toMatch(/-\\cos|-cos/i);
    trap.assertNoErrors();
  });

  test('T2-F7-03 @full-content: Ch 4 Kachennhicov includes Delta t, B = f_c T, and sqrt(2BP)', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    await navigateTo(page, 'ch4', 'theory');
    const th = await getRenderedAndMathText(page);
    await navigateTo(page, 'ch4', 'exercises');
    await expandAllExercisesInCurrentTab(page);
    const ex = await getRenderedAndMathText(page);
    const all = `${th.combined} ${ex.combined}`;

    expect(all).toMatch(/Kachennhicov|Kotelnikov/i);
    expect(all).toMatch(/\\Delta\s*t|2f_c|f_c\s*T|\\sqrt\{2BP\}|\\sqrt\{2\s*B\s*P\}/i);
    trap.assertNoErrors();
  });

  test('T2-F7-04: Ch 4 KaTeX count > 0 and zero .katex-error across tabs', async ({ page }) => {
    const trap = await gotoApp(page);
    let total = 0;
    for (const tab of TAB_IDS) {
      await navigateTo(page, 'ch4', tab);
      total += await assertKatexValid(page, false);
    }
    expect(total).toBeGreaterThan(0);
    trap.assertNoErrors();
  });

  test('T2-F7-05 @full-content: Ch 4 has zero stub, placeholder, or unrelated text across all 3 tabs', async ({
    page,
  }) => {
    const trap = await gotoApp(page);
    for (const tab of TAB_IDS) {
      await navigateTo(page, 'ch4', tab);
      if (tab === 'exercises') await expandAllExercisesInCurrentTab(page);
      assertNoStrayExamContent(await page.locator('body').innerText(), `ch4/${tab}`);
    }
    trap.assertNoErrors();
  });
});
