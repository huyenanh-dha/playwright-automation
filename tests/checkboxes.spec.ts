import { test, expect } from '../fixtures/base.fixture';

test('TC03: Checkboxes - Check to a box', async ({ checkboxesPage }) => {
  // Step 1: Open browser and navigate to /checkboxes
  // Step 2: Check on checkbox 1
  // Step 3: Verify checkbox 1 is checked
  // Step 4: Check on checkbox 2
  // Step 5: Verify checkbox 2 is checked

  await checkboxesPage.goto();
  await checkboxesPage.checkbox1.check();
  await expect(checkboxesPage.checkbox1).toBeChecked();
  await checkboxesPage.checkbox2.check();
  await expect(checkboxesPage.checkbox2).toBeChecked();
});
