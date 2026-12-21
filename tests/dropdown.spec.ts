import { test, expect } from '../fixtures/base.fixture';

test('TC04: Dropdown - Select single option', async ({ dropdownPage }) => {
  // Open browser and navigate to https://the-internet.herokuapp.com/dropdown
  await dropdownPage.goto();

  // Select "Option 1"
  await dropdownPage.dropdown.selectOption({ label: 'Option 1' });

  // Verify "Option 1" is selected
  await expect(dropdownPage.dropdown).toHaveValue('1');
});

test('TC05: Dropdown - Select multiple options', async ({ dropdownPage }) => {
  // Open browser and navigate to https://output.jsbin.com/osebed/2
  // (dựng lại HTML vì trang jsbin bị Cloudflare chặn bot)
  await dropdownPage.gotoMultiple();

  // Select "apple" and "banana" from #fruits
  await dropdownPage.fruits.selectOption(['apple', 'banana']);

  // Verify both "Apple" and "Banana" are selected
  await expect(dropdownPage.fruits).toHaveValues(['banana', 'apple']);
});
