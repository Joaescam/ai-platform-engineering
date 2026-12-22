import type { Locator, Page, TestInfo } from "@playwright/test";

const OUTLINE = "outline: 3px solid red !important; outline-offset: 2px !important;";
const MARK_ATTR = "data-evidence-mark";

/** Save `evidence-<name>.png` into the test output folder, outlining `mark` in red. */
export async function shot(
  page: Page,
  testInfo: TestInfo,
  name: string,
  options: { mark?: Locator | string; fullPage?: boolean } = {},
) {
  const mark = typeof options.mark === "string" ? page.locator(options.mark) : options.mark;
  // Tag the marked elements so one CSS rule can outline any locator, not just CSS selectors.
  if (mark) await mark.evaluateAll((els, attr) => els.forEach((el) => el.setAttribute(attr, "")), MARK_ATTR);
  try {
    await page.screenshot({
      path: testInfo.outputPath(`evidence-${name}.png`),
      fullPage: options.fullPage ?? false,
      animations: "disabled",
      caret: "hide",
      style: mark ? `[${MARK_ATTR}] { ${OUTLINE} }` : undefined,
    });
  } finally {
    if (mark) await mark.evaluateAll((els, attr) => els.forEach((el) => el.removeAttribute(attr)), MARK_ATTR);
  }
}
