import { test, expect } from '../fixtures/test-fixtures';

test('TC04: Dropdown - Select single option', async ({ dropdownPage }) => {
  await dropdownPage.goto();
  await dropdownPage.dropdown.selectOption({ label: 'Option 1' });
  await expect(dropdownPage.dropdown).toHaveValue('1');
});

test('TC05: Dropdown - Select multiple options', async ({ dropdownPage }) => {
  await dropdownPage.gotoMultiple();
  await dropdownPage.fruits.selectOption(['apple', 'banana']);
  await expect(dropdownPage.fruits).toHaveValues(['banana', 'apple']);
});
