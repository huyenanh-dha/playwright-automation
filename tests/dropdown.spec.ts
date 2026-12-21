import { test, expect } from '../fixtures/base.fixture';

test('TC04: Dropdown - Select single option', async ({ dropdownPage }) => {
  // Step 1: Open browser and navigate to /dropdown
  // Step 2: Select "Option 1"
  // Step 3: Verify "Option 1" is selected

  await dropdownPage.goto();
  await dropdownPage.dropdown.selectOption({ label: 'Option 1' });
  await expect(dropdownPage.dropdown).toHaveValue('1');
});

test('TC05: Dropdown - Select multiple options', async ({ dropdownPage }) => {
  // Step 1: Open browser and navigate to https://output.jsbin.com/osebed/2
  //         (dựng lại HTML vì trang jsbin bị Cloudflare chặn bot)
  // Step 2: Select "apple" and "banana" from #fruits
  // Step 3: Verify both "Apple" and "Banana" are selected

  await dropdownPage.gotoMultiple();
  await dropdownPage.fruits.selectOption(['apple', 'banana']);
  await expect(dropdownPage.fruits).toHaveValues(['banana', 'apple']);
});
