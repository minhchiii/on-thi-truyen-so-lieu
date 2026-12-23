import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, type Dialog, type Page } from '@playwright/test';

export type ChapterId = 'ch1' | 'ch2' | 'ch3' | 'ch4';
export type TabId = 'theory' | 'exercises' | 'quiz';
export type ThemeMode = 'light' | 'dark';

export const CHAPTER_IDS: readonly ChapterId[] = ['ch1', 'ch2', 'ch3', 'ch4'];
export const TAB_IDS: readonly TabId[] = ['theory', 'exercises', 'quiz'];
export const STORAGE_KEY = 'onthi_tsl_state_v1';
const cwd = (globalThis as { process?: { cwd?: () => string } }).process?.cwd?.() ?? '.';
export const DESIGN_DOC_PATH = resolve(cwd, 'PHUONG_AN_THIET_KE.md');

/**
 * Targeted anti-stub regex: catches genuine placeholder/stub markers without banning
 * legitimate Vietnamese words like "Ví dụ".
 */
export const ANTI_STUB_REGEX =
  /\b(TODO|TBD|FIXME|lorem ipsum|coming soon|placeholder)\b|đang cập nhật|chưa có nội dung|nội dung giữ chỗ/i;

/**
 * Unrelated ĐỀ-1.docx graph-theory leakage check (applied to rendered chapter tabs,
 * NOT PHUONG_AN_THIET_KE.md which explicitly documents excluding ĐỀ-1.docx).
 */
export const STRAY_DE1_REGEX = /hai đỉnh bậc lẻ/i;

export interface PersistedState {
  version?: number;
  theme?: ThemeMode | string;
  activeChapterId?: ChapterId | string;
  activeTab?: TabId | string;
  completedExercises?: Record<string, boolean>;
  exerciseInputs?: Record<string, string>;
  exerciseUserInputs?: Record<string, string>;
  revealedSolutions?: Record<string, boolean>;
  quizAnswers?: Record<string, number | string>;
  quizSubmitted?: Record<string, boolean>;
  quizScores?: unknown;
  [key: string]: unknown;
}

export interface ErrorTrap {
  consoleErrors: string[];
  pageErrors: string[];
  clear: () => void;
  assertNoErrors: () => void;
}

export interface ColorMetrics {
  selector: string;
  color: string;
  backgroundColor: string;
  fgLuminance: number;
  bgLuminance: number;
  contrastRatio: number;
}

export interface ParsedProgress {
  completed: number | null;
  total: number | null;
  percent: number | null;
  exercisesCompleted: number | null;
  exercisesTotal: number | null;
  quizzesSubmitted: number | null;
  quizzesTotal: number | null;
  raw: string;
}

export function attachErrorListeners(page: Page): ErrorTrap {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const loc = msg.location();
      const locSuffix = loc?.url ? ` [${loc.url}:${loc.lineNumber ?? 0}:${loc.columnNumber ?? 0}]` : '';
      consoleErrors.push(`${msg.text()}${locSuffix}`);
    }
  });

  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });

  return {
    consoleErrors,
    pageErrors,
    clear: () => {
      consoleErrors.length = 0;
      pageErrors.length = 0;
    },
    assertNoErrors: () => {
      expect(pageErrors, `Unexpected page errors: ${pageErrors.join(' | ')}`).toEqual([]);
      expect(consoleErrors, `Unexpected console errors: ${consoleErrors.join(' | ')}`).toEqual([]);
    },
  };
}

export async function gotoApp(page: Page, attachTrap = true): Promise<ErrorTrap> {
  const trap = attachTrap
    ? attachErrorListeners(page)
    : {
        consoleErrors: [],
        pageErrors: [],
        clear: () => {},
        assertNoErrors: () => {},
      };
  await page.goto('/');
  await page.getByTestId('overall-progress').waitFor({ state: 'visible' });
  return trap;
}

export async function clearStorageAndReload(page: Page): Promise<void> {
  await page.evaluate(() => {
    localStorage.clear();
  });
  await page.reload();
  await page.getByTestId('overall-progress').waitFor({ state: 'visible' });
}

export async function navigateTo(page: Page, chapter: ChapterId, tab?: TabId): Promise<void> {
  await page.getByTestId(`nav-${chapter}`).click();
  if (tab) {
    await page.getByTestId(`tab-${tab}`).click();
  }
}

export async function getDynamicIds(page: Page, prefix: string): Promise<string[]> {
  const testIds = await page.locator(`[data-testid^="${prefix}"]`).evaluateAll((els) =>
    els
      .map((el) => el.getAttribute('data-testid') ?? '')
      .filter((id) => id.length > 0),
  );
  return testIds.map((id) => id.slice(prefix.length)).filter((id) => id.length > 0);
}

export async function submitQuiz(page: Page, quizId: string): Promise<void> {
  const explanation = page.getByTestId(`quiz-card-${quizId}`).locator('.quiz-explanation');
  if ((await explanation.count()) > 0 && (await explanation.first().isVisible())) {
    return;
  }

  const perQuestionBtn = page.getByTestId(`quiz-submit-${quizId}`);
  if ((await perQuestionBtn.count()) > 0 && (await perQuestionBtn.first().isVisible())) {
    if (await perQuestionBtn.first().isEnabled()) {
      await perQuestionBtn.first().click();
    }
    return;
  }

  const submitAllBtn = page.getByTestId('quiz-submit-all');
  expect(
    (await submitAllBtn.count()) > 0 && (await submitAllBtn.first().isVisible()),
    `Neither quiz-submit-${quizId} nor quiz-submit-all is visible`,
  ).toBe(true);
  if (await submitAllBtn.first().isEnabled()) {
    await submitAllBtn.first().click();
  }
}

export async function submitQuizIds(page: Page, quizIds: string[]): Promise<void> {
  let clickedOrAlreadySubmitted = false;
  for (const id of quizIds) {
    const explanation = page.getByTestId(`quiz-card-${id}`).locator('.quiz-explanation');
    if ((await explanation.count()) > 0 && (await explanation.first().isVisible())) {
      clickedOrAlreadySubmitted = true;
      continue;
    }
    const perQuestionBtn = page.getByTestId(`quiz-submit-${id}`);
    if ((await perQuestionBtn.count()) > 0 && (await perQuestionBtn.first().isVisible())) {
      if (await perQuestionBtn.first().isEnabled()) {
        await perQuestionBtn.first().click();
      }
      clickedOrAlreadySubmitted = true;
    }
  }
  if (!clickedOrAlreadySubmitted) {
    const submitAllBtn = page.getByTestId('quiz-submit-all');
    expect(
      (await submitAllBtn.count()) > 0 && (await submitAllBtn.first().isVisible()),
      'Expected quiz-submit-<id> or quiz-submit-all to be visible',
    ).toBe(true);
    if (await submitAllBtn.first().isEnabled()) {
      await submitAllBtn.first().click();
    }
  }
}

export async function answerQuizCard(
  page: Page,
  quizId: string,
  shortAnswerFallback = '1001011',
): Promise<'mcq' | 'short-answer'> {
  const option0 = page.getByTestId(`quiz-option-${quizId}-0`);
  if ((await option0.count()) > 0 && (await option0.first().isVisible())) {
    await option0.first().click();
    return 'mcq';
  }
  const input = page.getByTestId(`quiz-input-${quizId}`);
  expect(
    (await input.count()) > 0 && (await input.first().isVisible()),
    `Quiz ${quizId} has neither quiz-option-${quizId}-0 nor quiz-input-${quizId}`,
  ).toBe(true);
  await input.first().fill(shortAnswerFallback);
  return 'short-answer';
}

export async function resetAllProgress(page: Page): Promise<void> {
  const dialogHandler = (dialog: Dialog): void => {
    void dialog.accept();
  };
  page.once('dialog', dialogHandler);
  try {
    await page.getByTestId('reset-progress-btn').click();
    const confirmBtn = page.getByTestId('reset-confirm-btn');
    try {
      await confirmBtn.waitFor({ state: 'visible', timeout: 700 });
      await confirmBtn.click();
    } catch {
      // Single-click reset or native window.confirm handled cleanly
    }
  } finally {
    page.off('dialog', dialogHandler);
  }
}

export async function readPersistedState(page: Page): Promise<PersistedState | null> {
  return page.evaluate((key) => {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as PersistedState;
    } catch {
      return null;
    }
  }, STORAGE_KEY);
}

export function getExerciseInputsMap(state: PersistedState | null): Record<string, string> {
  if (!state) return {};
  const map = state.exerciseInputs ?? state.exerciseUserInputs;
  if (!map || typeof map !== 'object' || Array.isArray(map)) return {};
  return map;
}

export function parseOverallProgress(text: string): ParsedProgress {
  const normalized = text.replace(/\s+/g, ' ').trim();
  const btMatch = normalized.match(/BT\s*:\s*(\d+)\s*\/\s*(\d+)/i);
  const ktMatch = normalized.match(/KT\s*:\s*(\d+)\s*\/\s*(\d+)/i);
  const fractionMatch = normalized.match(/(\d+)\s*\/\s*(\d+)/);
  const percentMatch = normalized.match(/(\d+(?:\.\d+)?)\s*%/);

  let completed: number | null = fractionMatch ? Number(fractionMatch[1]) : null;
  const total: number | null = fractionMatch ? Number(fractionMatch[2]) : null;
  const percent: number | null = percentMatch ? Number(percentMatch[1]) : null;

  if (completed === null && percent === 0) {
    completed = 0;
  }

  return {
    completed,
    total,
    percent,
    exercisesCompleted: btMatch ? Number(btMatch[1]) : null,
    exercisesTotal: btMatch ? Number(btMatch[2]) : null,
    quizzesSubmitted: ktMatch ? Number(ktMatch[1]) : null,
    quizzesTotal: ktMatch ? Number(ktMatch[2]) : null,
    raw: normalized,
  };
}

export async function expectOverallProgressCount(
  page: Page,
  expectedExercisesCompleted: number,
  expectedExercisesTotal?: number,
  expectedQuizzesSubmitted?: number,
): Promise<void> {
  const raw = await page.getByTestId('overall-progress').innerText();
  const parsed = parseOverallProgress(raw);

  if (parsed.exercisesCompleted !== null) {
    expect(
      parsed.exercisesCompleted,
      `BT completed in "${parsed.raw}"`,
    ).toBe(expectedExercisesCompleted);
    if (expectedExercisesTotal !== undefined) {
      expect(parsed.exercisesTotal, `BT total in "${parsed.raw}"`).toBe(expectedExercisesTotal);
    }
    if (expectedQuizzesSubmitted !== undefined) {
      expect(parsed.quizzesSubmitted, `KT submitted in "${parsed.raw}"`).toBe(
        expectedQuizzesSubmitted,
      );
    }
    return;
  }

  const expectedCombined = expectedExercisesCompleted + (expectedQuizzesSubmitted ?? 0);
  if (parsed.completed !== null) {
    expect(parsed.completed, `Progress text "${parsed.raw}"`).toBe(expectedCombined);
    if (expectedExercisesTotal !== undefined) {
      expect(parsed.total, `Progress total in "${parsed.raw}"`).toBeGreaterThanOrEqual(
        expectedExercisesTotal,
      );
    }
  } else {
    expect(parsed.percent, `Progress text "${parsed.raw}" lacks X/Y or Z%`).not.toBeNull();
    const pct = parsed.percent ?? -1;
    if (expectedCombined === 0) {
      expect(pct).toBe(0);
    } else if (expectedExercisesTotal && expectedExercisesTotal > 0) {
      const expectedPct = (expectedExercisesCompleted / expectedExercisesTotal) * 100;
      expect(Math.abs(pct - expectedPct)).toBeLessThanOrEqual(2);
    } else {
      expect(pct).toBeGreaterThan(0);
    }
  }
}

export async function discoverAllExerciseIds(
  page: Page,
): Promise<{ totalExercises: number; byChapter: Record<ChapterId, string[]> }> {
  const byChapter: Record<ChapterId, string[]> = {
    ch1: [],
    ch2: [],
    ch3: [],
    ch4: [],
  };
  let totalExercises = 0;
  for (const ch of CHAPTER_IDS) {
    await navigateTo(page, ch, 'exercises');
    const ids = await getDynamicIds(page, 'exercise-card-');
    byChapter[ch] = ids;
    totalExercises += ids.length;
  }
  return { totalExercises, byChapter };
}

export async function getTheme(page: Page): Promise<ThemeMode> {
  const theme = await page.evaluate(() => document.documentElement.dataset.theme);
  expect(theme === 'light' || theme === 'dark', `Invalid dataset.theme: ${String(theme)}`).toBe(true);
  return theme as ThemeMode;
}

export async function setTheme(page: Page, target: ThemeMode): Promise<void> {
  const current = await getTheme(page);
  if (current !== target) {
    await page.getByTestId('theme-toggle').click();
    await expect.poll(() => getTheme(page)).toBe(target);
  }
}

export async function getEffectiveColorMetrics(
  page: Page,
  selector: string,
): Promise<ColorMetrics | null> {
  return page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;

    const parseRgba = (cssColor: string): [number, number, number, number] | null => {
      const m = cssColor.match(
        /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)/i,
      );
      if (!m) return null;
      let alpha = 1;
      if (m[4] !== undefined) {
        alpha = m[4].endsWith('%') ? Number(m[4].slice(0, -1)) / 100 : Number(m[4]);
      }
      return [Number(m[1]), Number(m[2]), Number(m[3]), Math.min(1, Math.max(0, alpha))];
    };

    const compositeOver = (
      fg: [number, number, number, number],
      bg: [number, number, number],
    ): [number, number, number] => {
      const a = fg[3];
      return [
        a * fg[0] + (1 - a) * bg[0],
        a * fg[1] + (1 - a) * bg[1],
        a * fg[2] + (1 - a) * bg[2],
      ];
    };

    const relativeLuminance = (r: number, g: number, b: number): number => {
      const toLinear = (c: number): number => {
        const s = c / 255;
        return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
      };
      return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
    };

    const bgLayers: [number, number, number, number][] = [];
    let cur: Element | null = el;
    while (cur) {
      const parsed = parseRgba(getComputedStyle(cur).backgroundColor);
      if (parsed && parsed[3] > 0) {
        bgLayers.push(parsed);
        if (parsed[3] >= 0.999) {
          break;
        }
      }
      cur = cur.parentElement;
    }

    let effectiveBg: [number, number, number] = [255, 255, 255];
    for (let i = bgLayers.length - 1; i >= 0; i--) {
      effectiveBg = compositeOver(bgLayers[i], effectiveBg);
    }

    const fgRaw = getComputedStyle(el).color;
    const fgParsed = parseRgba(fgRaw) ?? [0, 0, 0, 1];
    const effectiveFg = compositeOver(fgParsed, effectiveBg);

    const fgLum = relativeLuminance(effectiveFg[0], effectiveFg[1], effectiveFg[2]);
    const bgLum = relativeLuminance(effectiveBg[0], effectiveBg[1], effectiveBg[2]);
    const lighter = Math.max(fgLum, bgLum);
    const darker = Math.min(fgLum, bgLum);
    const contrastRatio = (lighter + 0.05) / (darker + 0.05);
    const bgCss = `rgb(${Math.round(effectiveBg[0])}, ${Math.round(effectiveBg[1])}, ${Math.round(effectiveBg[2])})`;

    return {
      selector: sel,
      color: fgRaw,
      backgroundColor: bgCss,
      fgLuminance: fgLum,
      bgLuminance: bgLum,
      contrastRatio,
    };
  }, selector);
}

export async function assertThemeContrast(page: Page, mode: ThemeMode): Promise<void> {
  expect(await getTheme(page)).toBe(mode);
  const surfaceSelectors = [
    'body',
    '.app-header',
    '.chapter-nav',
    '[data-testid="overall-progress"]',
  ];
  const controlSelectors = [
    'h1, h2',
    '[data-testid="nav-ch1"]',
    '[data-testid="tab-theory"]',
  ];

  let surfaceCount = 0;
  for (const sel of surfaceSelectors) {
    const metrics = await getEffectiveColorMetrics(page, sel);
    if (!metrics) continue;
    surfaceCount += 1;
    if (mode === 'light') {
      expect(
        metrics.bgLuminance,
        `Light mode bg luminance too dark for ${sel}: ${metrics.backgroundColor}`,
      ).toBeGreaterThan(0.5);
    } else {
      expect(
        metrics.bgLuminance,
        `Dark mode bg luminance too bright for ${sel}: ${metrics.backgroundColor}`,
      ).toBeLessThan(0.25);
    }
    expect(
      metrics.contrastRatio,
      `WCAG AA contrast (<4.5) failed in ${mode} mode for ${sel} (fg=${metrics.color}, bg=${metrics.backgroundColor})`,
    ).toBeGreaterThanOrEqual(4.5);
  }
  expect(surfaceCount).toBeGreaterThanOrEqual(3);

  let controlCount = 0;
  for (const sel of controlSelectors) {
    const metrics = await getEffectiveColorMetrics(page, sel);
    if (!metrics) continue;
    controlCount += 1;
    expect(
      metrics.contrastRatio,
      `WCAG AA contrast (<4.5) failed in ${mode} mode for ${sel} (fg=${metrics.color}, bg=${metrics.backgroundColor})`,
    ).toBeGreaterThanOrEqual(4.5);
  }
  expect(controlCount).toBeGreaterThanOrEqual(2);
}

export async function assertNoHorizontalOverflow(page: Page, contextLabel = ''): Promise<void> {
  const metrics = await page.evaluate(() => {
    const innerWidth = window.innerWidth;
    const scrollWidth = document.documentElement.scrollWidth;
    const offenders: Array<{ tag: string; id: string; left: number; right: number }> = [];

    for (const el of Array.from(document.body.querySelectorAll('*'))) {
      if (el.closest('.katex-mathml')) continue;
      const scrollContainer = el.closest('.math-block, .katex-display, .diagram-wrap');
      if (scrollContainer && scrollContainer !== el) continue;
      if (el instanceof SVGElement && el.tagName.toLowerCase() !== 'svg') continue;

      const style = getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') {
        continue;
      }

      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) continue;

      if (rect.right > innerWidth + 1 || rect.left < -1) {
        offenders.push({
          tag: el.tagName.toLowerCase(),
          id: el.getAttribute('data-testid') ?? el.getAttribute('class') ?? '',
          left: Math.round(rect.left * 10) / 10,
          right: Math.round(rect.right * 10) / 10,
        });
        if (offenders.length >= 5) break;
      }
    }

    return { scrollWidth, innerWidth, offenders };
  });

  const ctx = contextLabel ? ` (${contextLabel})` : '';
  expect(
    metrics.scrollWidth,
    `Horizontal overflow detected${ctx}: scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth}`,
  ).toBeLessThanOrEqual(metrics.innerWidth);
  expect(
    metrics.offenders,
    `Visible element(s) clipped/overflowing viewport${ctx} (innerWidth=${metrics.innerWidth}): ${JSON.stringify(metrics.offenders)}`,
  ).toEqual([]);
}

export async function assertKatexValid(page: Page, requireAtLeastOne = true): Promise<number> {
  const errorCount = await page.locator('.katex-error').count();
  expect(errorCount, 'Found .katex-error element(s)').toBe(0);

  const katexCount = await page.locator('.katex').count();
  if (requireAtLeastOne) {
    expect(katexCount, 'Expected at least one rendered .katex element').toBeGreaterThan(0);
    const firstBox = await page.locator('.katex').first().boundingBox();
    expect(firstBox).not.toBeNull();
    if (firstBox) {
      expect(firstBox.width).toBeGreaterThan(0);
      expect(firstBox.height).toBeGreaterThan(0);
    }
  }
  return katexCount;
}

export async function getRenderedAndMathText(page: Page): Promise<{
  visibleText: string;
  latexSource: string;
  combined: string;
}> {
  return page.evaluate(() => {
    const visibleText = (document.body.innerText ?? '').replace(/\s+/g, ' ').trim();
    const annotations = Array.from(
      document.querySelectorAll('.katex-mathml annotation, annotation[encoding="application/x-tex"]'),
    )
      .map((el) => el.textContent ?? '')
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
    return {
      visibleText,
      latexSource: annotations,
      combined: `${visibleText} ${annotations}`.replace(/\s+/g, ' ').trim(),
    };
  });
}

export async function expandAllExercisesInCurrentTab(page: Page): Promise<string[]> {
  const ids = await getDynamicIds(page, 'exercise-card-');
  for (const id of ids) {
    const toggleBtn = page.getByTestId(`toggle-solution-${id}`);
    if ((await toggleBtn.count()) > 0) {
      const text = (await page.getByTestId(`exercise-card-${id}`).innerText()).length;
      await toggleBtn.first().click();
      // If clicking once collapsed an already-revealed solution, click again to keep it expanded
      const afterText = (await page.getByTestId(`exercise-card-${id}`).innerText()).length;
      if (afterText < text) {
        await toggleBtn.first().click();
      }
    }
  }
  return ids;
}

export function assertNoStubText(text: string, contextLabel: string): void {
  const match = text.match(ANTI_STUB_REGEX);
  expect(
    match,
    `Stub/placeholder text found in ${contextLabel}: ${match ? match[0] : ''}`,
  ).toBeNull();
}

export function assertNoStrayExamContent(text: string, contextLabel: string): void {
  assertNoStubText(text, contextLabel);
  const stray = text.match(STRAY_DE1_REGEX);
  expect(
    stray,
    `Stray unrelated ĐỀ-1.docx text found in ${contextLabel}: ${stray ? stray[0] : ''}`,
  ).toBeNull();
}

export function readDesignDoc(): string {
  expect(existsSync(DESIGN_DOC_PATH), `Missing design doc at ${DESIGN_DOC_PATH}`).toBe(true);
  return readFileSync(DESIGN_DOC_PATH, 'utf8');
}
