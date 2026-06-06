# Playwright — Build Tests with MCP Agents

End-to-end test suite for the [Selenium Practise](https://rahulshettyacademy.com/seleniumPractise/#/) demo shopping site, built and maintained with Playwright's built-in MCP (Model Context Protocol) agent workflow.

## What is the Playwright MCP Server?

Playwright ships a built-in MCP server (`npx playwright run-test-mcp-server`) that exposes browser automation, test execution, and test authoring as MCP tools. AI agents (GitHub Copilot, Claude, etc.) connect to this server and use those tools to plan tests, generate code, run suites, and heal broken tests — all without leaving your editor.

The server is pre-configured for VS Code in `.vscode/mcp.json`:

```json
{
  "servers": {
    "playwright-test": {
      "type": "stdio",
      "command": "npx",
      "args": ["playwright", "run-test-mcp-server"]
    }
  }
}
```

---

## MCP Agents

Three agent definitions live in `.github/agents/`. Each agent is a markdown file that declares which MCP tools it may call and gives the AI a system-level role description.

### 1. `playwright-test-planner`

**File:** `.github/agents/playwright-test-planner.agent.md`

Navigates a live web application and produces a structured test plan as a markdown file.

**Workflow**

1. Calls `planner_setup_page` once to open a fresh browser session.
2. Uses `browser_*` tools to explore every route, form, and interactive element.
3. Maps primary user journeys, edge cases, and error scenarios.
4. Saves the finished plan with `planner_save_plan`.

**Available tools**

| Tool | Purpose |
|------|---------|
| `planner_setup_page` | Opens the browser and prepares the session for planning |
| `planner_save_plan` | Persists the finished plan as a markdown file |
| `browser_navigate` | Navigate to a URL |
| `browser_navigate_back` | Press the browser Back button |
| `browser_click` | Click an element |
| `browser_type` | Type text into a field |
| `browser_hover` | Hover over an element |
| `browser_press_key` | Send a keyboard key |
| `browser_drag` | Drag one element onto another |
| `browser_select_option` | Select a `<select>` option |
| `browser_file_upload` | Upload a file |
| `browser_handle_dialog` | Accept or dismiss a browser dialog |
| `browser_snapshot` | Capture an accessibility snapshot of the page |
| `browser_take_screenshot` | Capture a visual screenshot |
| `browser_evaluate` | Run arbitrary JavaScript in the page |
| `browser_run_code_unsafe` | Execute code without sandboxing |
| `browser_console_messages` | Read browser console output |
| `browser_network_request` | Inspect a specific network request |
| `browser_network_requests` | List all network requests |
| `browser_wait_for` | Wait for a condition or selector |
| `browser_close` | Close the browser |

---

### 2. `playwright-test-generator`

**File:** `.github/agents/playwright-test-generator.agent.md`

Takes a test plan scenario and writes a runnable `.spec.ts` file by replaying every step live in a real browser.

**Workflow**

1. Reads the test plan to understand the steps and expectations.
2. Calls `generator_setup_page` to start a fresh browser session with code-recording active.
3. Executes each step using the appropriate `browser_*` tool, using the step description as the intent.
4. Retrieves the recorded code via `generator_read_log`.
5. Writes the final spec file with `generator_write_test` — one test per file, placed inside a `test.describe` matching the top-level plan item.

**Available tools**

| Tool | Purpose |
|------|---------|
| `generator_setup_page` | Opens browser with test-code recording enabled |
| `generator_read_log` | Retrieves the recorded Playwright steps as source code |
| `generator_write_test` | Writes the generated source to a `.spec.ts` file |
| `browser_navigate` | Navigate to a URL |
| `browser_click` | Click an element |
| `browser_type` | Type text into a field |
| `browser_hover` | Hover over an element |
| `browser_press_key` | Send a keyboard key |
| `browser_drag` | Drag one element onto another |
| `browser_select_option` | Select a `<select>` option |
| `browser_file_upload` | Upload a file |
| `browser_handle_dialog` | Accept or dismiss a browser dialog |
| `browser_snapshot` | Capture an accessibility snapshot |
| `browser_evaluate` | Run arbitrary JavaScript in the page |
| `browser_verify_element_visible` | Assert an element is visible |
| `browser_verify_list_visible` | Assert a list of elements is visible |
| `browser_verify_text_visible` | Assert text appears on the page |
| `browser_verify_value` | Assert an input value |
| `browser_wait_for` | Wait for a condition or selector |

---

### 3. `playwright-test-healer`

**File:** `.github/agents/playwright-test-healer.agent.md`

Runs failing tests, diagnoses root causes, edits the test code, and reruns until all tests pass.

**Workflow**

1. Calls `test_run` to execute the full suite and surface failures.
2. Calls `test_debug` on each failing test — the test pauses on error so the agent can inspect live state.
3. Uses `browser_snapshot`, `browser_generate_locator`, and `browser_console_messages` to diagnose the failure.
4. Edits the test file to fix selectors, assertions, or timing issues.
5. Reruns the test to verify the fix, repeating until it passes.
6. If a test is definitively broken in the app (not the test), marks it `test.fixme()` with an explanatory comment.

**Available tools**

| Tool | Purpose |
|------|---------|
| `test_list` | List all tests in the project |
| `test_run` | Run tests (optionally filter by file or project) |
| `test_debug` | Run a single test in debug mode, pausing on failure |
| `browser_snapshot` | Capture accessibility snapshot to inspect page state |
| `browser_generate_locator` | Suggest a robust locator for an element |
| `browser_evaluate` | Run JavaScript to inspect runtime state |
| `browser_console_messages` | Read browser console for JS errors |
| `browser_network_request` | Inspect a specific network request |
| `browser_network_requests` | List all network requests |

---

## Project Structure

```
.
├── .github/
│   ├── agents/
│   │   ├── playwright-test-generator.agent.md   # Test generator agent definition
│   │   ├── playwright-test-healer.agent.md      # Test healer agent definition
│   │   └── playwright-test-planner.agent.md     # Test planner agent definition
│   └── workflows/
│       ├── playwright.yml                        # CI: run tests on push/PR
│       └── copilot-setup-steps.yml              # Copilot environment setup
├── .playwright-mcp/                              # MCP session logs and page snapshots
├── .vscode/
│   └── mcp.json                                 # MCP server config for VS Code
├── specs/
│   └── seleniumPractise.test.plan.md            # Test plan generated by planner agent
├── tests/
│   ├── seed.spec.ts                             # Seed/setup fixture (empty by default)
│   └── seleniumPractise.spec.ts                 # Main test file (generated by generator agent)
├── playwright.config.ts                          # Playwright configuration
└── package.json
```

---

## Setup

Install dependencies:

```bash
npm install
```

Install Playwright browsers (first time or after upgrading Playwright):

```bash
npx playwright install
```

---

## Running Tests

Run the full suite across all configured browsers (Chromium, Firefox, WebKit):

```bash
npx playwright test
```

Run only the Selenium Practise spec in headed Chromium:

```bash
npx playwright test tests/seleniumPractise.spec.ts --project=chromium --headed
```

Run a specific test by title:

```bash
npx playwright test --grep "Full scenario coverage"
```

---

## Test Report

After any test run Playwright generates an HTML report:

```bash
npx playwright show-report
```

Or open `playwright-report/index.html` directly in a browser:

```powershell
start playwright-report/index.html
```

---

## CI / GitHub Actions

Tests run automatically on every push and pull request targeting `main` or `master` via `.github/workflows/playwright.yml`. The HTML report is uploaded as a build artifact and retained for 30 days.

---

## Test Coverage

The current spec (`tests/seleniumPractise.spec.ts`) covers:

| Scenario | Description |
|----------|-------------|
| Page load | Title, URL, header links, and product grid visibility |
| Search filtering | Keyword match, clear, and no-match (empty results) |
| Quantity controls | Min-value enforcement, increment, decrement |
| Add to cart | Cart count update, cart summary (items + price) |
| Cart preview | Product name, quantity, and checkout action visibility |
| Top Deals navigation | Opens offers page in a new tab, verifies URL and content |
