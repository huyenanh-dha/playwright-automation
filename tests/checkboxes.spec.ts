import { test, expect } from '../fixtures/base.fixture';

test('TC03: Checkboxes - Check to a box', async ({ checkboxesPage }) => {
  // Step 1: Open browser and navigate to /checkboxes
  await checkboxesPage.goto();

  // Step 2: Check on checkbox 1
  await checkboxesPage.checkbox1.check();

  // Step 3: Verify checkbox 1 is checked
  await expect(checkboxesPage.checkbox1).toBeChecked();

  // Step 4: Check on checkbox 2
  await checkboxesPage.checkbox2.check();

  // Step 5: Verify checkbox 2 is checked
  await expect(checkboxesPage.checkbox2).toBeChecked();
});
