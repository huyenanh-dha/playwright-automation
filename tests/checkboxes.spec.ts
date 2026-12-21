import { test, expect } from '../fixtures/base.fixture';

test('TC03: Checkboxes - Check to a box', async ({ checkboxesPage }) => {
  // Open browser and navigate to https://the-internet.herokuapp.com/checkboxes
  await checkboxesPage.goto();

  // Check on checkbox 1
  await checkboxesPage.checkbox1.check();

  // Verify checkbox 1 is checked
  await expect(checkboxesPage.checkbox1).toBeChecked();

  // Check on checkbox 2
  await checkboxesPage.checkbox2.check();

  // Verify checkbox 2 is checked
  await expect(checkboxesPage.checkbox2).toBeChecked();
});
