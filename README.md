# Playwright Automation Tests

End-to-end UI test suite built with [Playwright](https://playwright.dev) and TypeScript, using the Page Object Model (POM). The tests run against [The Internet](https://the-internet.herokuapp.com), a public practice site for web automation.

## Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Running Tests](#running-tests)
- [Test Cases](#test-cases)
- [Conventions](#conventions)
- [Known Limitations](#known-limitations)

## Tech Stack

| Tool | Purpose |
|---|---|
| [Playwright Test](https://playwright.dev/docs/intro) | Test runner, assertions, browser automation |
| TypeScript | Language |
| Page Object Model | Test design pattern (Page, fixture, test) |

## Project Structure

```
.
├── fixtures/
│   └── base.fixture.ts            # Extends Playwright's test with page objects
├── pages/                         # Page objects: locators and actions (no assertions)
│   ├── CheckboxesPage.ts
│   ├── DropdownPage.ts
│   ├── FileUploadPage.ts
│   ├── FormAuthenticationPage.ts
│   └── StatusCodesPage.ts
├── test-data/
│   └── uploadFile.txt             # File used by the upload test
├── tests/                         # Test specs, one file per feature
│   ├── checkboxes.spec.ts
│   ├── dropdown.spec.ts
│   ├── fileUpload.spec.ts
│   ├── formAuthentication.spec.ts
│   └── statusCodes.spec.ts
└── playwright.config.ts           # Base URL, browsers, reporter
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) (LTS version)
- npm (included with Node.js)

### Installation

```bash
git clone https://github.com/huyenanh-dha/playwright-automation.git
cd playwright-automation
npm install
npx playwright install
```

## Running Tests

```bash
# Run all tests on all configured browsers
npx playwright test

# Run on a single browser
npx playwright test --project=chromium

# Run a single spec file
npx playwright test tests/formAuthentication.spec.ts

# Run in headed mode (watch the browser)
npx playwright test --headed

# Run in UI mode (step through and debug)
npx playwright test --ui

# Open the HTML report of the last run
npx playwright show-report
```

## Test Cases

| ID | Feature | Scenario | Spec |
|---|---|---|---|
| TC01 | Form Authentication | Login successful with valid credentials | `formAuthentication.spec.ts` |
| TC02 | Form Authentication | Login fails with invalid credentials | `formAuthentication.spec.ts` |
| TC03 | Checkboxes | Check a box | `checkboxes.spec.ts` |
| TC04 | Dropdown | Select a single option | `dropdown.spec.ts` |
| TC05 | Dropdown | Select multiple options | `dropdown.spec.ts` |
| TC06 | Hyperlink | Status codes navigation | `statusCodes.spec.ts` |
| TC07 | File Upload | Upload a file | `fileUpload.spec.ts` |

## Conventions

**Naming**
- Files in `pages/` use PascalCase and match the class name (`FileUploadPage.ts`).
- Files in `tests/` and data files use camelCase (`fileUpload.spec.ts`, `uploadFile.txt`).
- Folders are lowercase; multi-word folders use hyphens (`test-data`).
- Each page object has a spec with the same feature name.

**Locators**
- Prefer user-facing locators: `getByRole`, `getByLabel`, `getByText`.
- Use CSS selectors only when nothing else works, and add a comment explaining why.

**Test style**
- Page objects hold locators and actions only; assertions live in the specs.
- Each action is one step, written as a `// Step N: ...` comment directly above its code.
- All code, comments and test names are written in English.

## Known Limitations

- **TC05** targets `https://output.jsbin.com/osebed/2`, which is protected by Cloudflare and blocks automated browsers. The test rebuilds the same `<select multiple id="fruits">` markup locally with `page.setContent()` so it stays stable.
- The Firefox and WebKit projects are enabled in `playwright.config.ts`; run `npx playwright install` to download them before running on all browsers.
