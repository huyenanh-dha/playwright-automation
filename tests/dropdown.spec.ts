import { test, expect } from '../fixtures/base.fixture';

test('TC04: Dropdown - Select single option', async ({ dropdownPage }) => {
  // Step 1: Open browser and navigate to /dropdown
  await dropdownPage.goto();

  // Step 2: Select "Option 1"
  await dropdownPage.dropdown.selectOption({ label: 'Option 1' });

  // Step 3: Verify "Option 1" is selected
  await expect(dropdownPage.dropdown).toHaveValue('1');
});

test('TC05: Dropdown - Select multiple options', async ({ dropdownPage }) => {
  // Step 1: Open browser and navigate to https://output.jsbin.com/osebed/2
  //         (HTML is rebuilt locally because jsbin is blocked by Cloudflare bot protection)
  await dropdownPage.gotoMultiple();

  // Step 2: Select "apple" and "banana" from #fruits
  await dropdownPage.fruits.selectOption(['apple', 'banana']);

  // Step 3: Verify both "Apple" and "Banana" are selected
  await expect(dropdownPage.fruits).toHaveValues(['banana', 'apple']);
});
