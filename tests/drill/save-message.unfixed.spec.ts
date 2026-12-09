import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'url';
import * as path from 'path';

// Turn the local file path into a URL the browser can open
const DRILL_PAGE = pathToFileURL(path.join(__dirname, 'index.html')).href;

// The ORIGINAL flaky version, kept so the "before" result can be reproduced.
// It is skipped in normal runs (and in CI) so it can't make the suite fail at random.
// Run it on purpose with: RUN_UNFIXED=1 npx playwright test tests/drill --repeat-each=20
test.skip(!process.env.RUN_UNFIXED, 'Flaky on purpose: only runs when RUN_UNFIXED=1');

test('Drill (unfixed): Saved message appears after clicking Save', async ({ page }) => {
  await page.goto(DRILL_PAGE);
  await page.getByRole('button', { name: 'Save' }).click();

  // The bug: a fixed guess. "Saved" appears after a random 0 to 1 second delay,
  // so 500 ms is sometimes too short and the text is still empty.
  await page.waitForTimeout(500);
  const text = await page.getByRole('paragraph').textContent();
  expect(text).toBe('Saved');
});