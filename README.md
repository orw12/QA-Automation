# QA Automation Framework

A structured and maintainable test automation framework built with Playwright and TypeScript, covering UI and API testing, reusable test architecture, automated quality validation, and continuous integration.

The framework demonstrates practical software quality engineering principles, combining functional test coverage, type-safe implementation, reusable components, and AI-assisted engineering workflows.

## Key Features

- Automated UI and API testing.
- Page Object Model (POM) architecture.
- Reusable custom fixtures and fixture dependencies.
- Data-driven testing with strongly typed test data.
- Positive and negative functional test scenarios.
- Reusable validation and assertion helpers.
- Strict TypeScript configuration.
- Environment-based application configuration.
- Automated regression testing and on-demand stability testing.
- Continuous integration with GitHub Actions.
- AI-assisted code review, refactoring, and quality improvement.

## Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | UI and API test automation |
| TypeScript | Type-safe development |
| Node.js 24 | JavaScript runtime |
| Chromium | Browser-based test execution |
| GitHub Actions | Continuous integration |
| Git & GitHub | Version control and development workflow |
| npm | Dependency and script management |
| Codex | AI-assisted engineering and code review |

## Test Coverage

The framework separates professional automated tests from dedicated programming and automation practice exercises.

| Test Suite | Test Cases |
|---|---:|
| UI Automation | 41 |
| API Automation | 15 |
| Main Regression Suite | 56 |
| Separate Practice Suite | 22 |

### UI Automation

The UI test suite covers:

- **Dropdowns:** Default state, available options, selection by value and label, and repeated state transitions.
- **Authentication:** Successful login, invalid credentials, empty input fields, and authentication feedback.
- **Checkboxes:** Initial states, independent selection, state transitions, and repeated interactions.
- **Dynamic Loading:** Asynchronous content, loading indicators, and dynamically rendered elements.
- **Data Tables:** Table structure, row content, alphabetical and numerical sorting, and data integrity.

### API Automation

The API test suite covers:

- HTTP GET and POST requests.
- HTTP status code validation.
- JSON response validation.
- Required field and data type verification.
- Collection size validation.
- Unique identifier validation.
- Query parameter filtering.
- Verification that filtered posts match the requested `userId`.
- Negative testing for non-existent resources.
- Request and response data consistency.
- Resource creation response validation.

## Framework Architecture

The framework follows a separation-of-concerns approach to improve maintainability, readability, and scalability.

### Page Object Model

Page Objects encapsulate UI locators and page-specific interactions, reducing duplication and keeping test scenarios focused on functional requirements.

### Custom Fixtures

Custom fixtures manage test setup, Page Object initialization, API requests, and reusable test dependencies.

### Test Data Management

Dedicated data files provide centralized, strongly typed, and readonly test data.

This approach supports reusable test scenarios and reduces hardcoded values within test implementations.

### Test Specifications

Test specifications focus on functional behavior, expected results, and meaningful assertions.

### Type Safety

Strict TypeScript configuration, explicit data models, readonly structures, and runtime response validation improve reliability and reduce unsafe assumptions.

## Project Structure

```text
QA-Automation/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── data/
│   ├── api/
│   │   └── posts.data.ts
│   ├── dataTables.data.ts
│   ├── dropdown.data.ts
│   ├── dynamicLoading.data.ts
│   └── login.data.ts
├── fixtures/
│   └── api/
│       └── posts.fixture.ts
├── pages/
│   ├── CheckboxesPage.fixture.ts
│   ├── CheckboxesPage.pom.ts
│   ├── DataTablesPage.fixture.ts
│   ├── DataTablesPage.pom.ts
│   ├── DropdownPage.fixture.ts
│   ├── DropdownPage.pom.ts
│   ├── DynamicLoadingPage.fixture.ts
│   ├── DynamicLoadingPage.pom.ts
│   ├── LoginPage.fixture.ts
│   └── LoginPage.pom.ts
├── tests/
│   ├── api/
│   │   └── posts.spec.ts
│   └── specs/
│       ├── checkboxes.spec.ts
│       ├── dataTables.spec.ts
│       ├── dropdownDDT.spec.ts
│       ├── dropdownSelection.spec.ts
│       ├── dynamicLoading.spec.ts
│       ├── invalidLogin.spec.ts
│       └── login.spec.ts
├── practice/
│   ├── arraysAndLoops.spec.ts
│   └── dropdownPractice.spec.ts
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
├── playwright.practice.config.ts
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 24.x
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/orw12/QA-Automation.git
cd QA-Automation
```

Install project dependencies:

```bash
npm ci
```

Install the Playwright-managed Chromium browser:

```bash
npx playwright install chromium
```

## Environment Configuration

The framework supports configurable application endpoints through environment variables.

| Variable | Default Endpoint |
|---|---|
| `APP_BASE_URL` | https://the-internet.herokuapp.com |
| `API_BASE_URL` | https://jsonplaceholder.typicode.com |

Default endpoints allow the framework to run against publicly available demonstration applications without additional configuration.

## Running Tests

| Command | Description |
|---|---|
| `npm test` | Run the main UI and API regression suite |
| `npm run test:ui` | Run UI tests |
| `npm run test:api` | Run API tests |
| `npm run test:headed` | Run browser tests in headed mode |
| `npm run test:practice` | Run the separate practice suite |
| `npm run typecheck` | Validate TypeScript |
| `npm run report` | Open the main HTML test report |

### Additional TypeScript Validation

```bash
npm run typecheck -- --noUnusedLocals --noUnusedParameters
```

### Stability Testing

Execute the main regression suite five times:

```bash
npm test -- --repeat-each=5
```

## Test Reports

Playwright generates HTML reports containing test execution results, failure information, and available diagnostic artifacts.

Open the main test report:

```bash
npm run report
```

Open the practice test report:

```bash
npx playwright show-report playwright-report-practice
```

## Continuous Integration

The framework integrates with GitHub Actions to automate quality validation.

The CI workflow includes:

1. Repository checkout.
2. Node.js 24 environment setup.
3. Dependency installation using `npm ci`.
4. TypeScript validation.
5. Chromium browser installation.
6. Automated test execution.
7. HTML report artifact upload when the report exists and the workflow has not been cancelled.

The workflow explicitly declares minimum repository content permissions.

## AI-Assisted Engineering Workflow

AI-assisted development is integrated into the engineering process to improve code quality, maintainability, and development efficiency.

Practical applications include:

- Framework architecture analysis and implementation planning.
- Code review and identification of potential defects.
- Detection of duplicated and overlapping test scenarios.
- Refactoring while preserving functional test coverage.
- TypeScript type-safety improvements.
- Repository security and publication-readiness assessments.
- Test architecture and maintainability improvements.
- Structured analysis of implementation changes.

AI-generated recommendations and code changes are evaluated through human review, TypeScript validation, automated regression testing, and stability testing.

This workflow emphasizes engineering judgment and verified results rather than relying solely on generated code.

## Quality and Reliability

The framework applies several engineering practices to improve test reliability:

- Strict TypeScript configuration.
- Indexed access safety through `noUncheckedIndexedAccess`.
- Reusable test components and fixtures.
- Independent functional test scenarios.
- Centralized test data.
- Meaningful assertions.
- Condition-based synchronization.
- Reduced test duplication.
- Automated regression and repeated execution testing.

### Recorded Local Validation Results

| Validation | Result |
|---|---|
| TypeScript validation | Passed |
| Unused local and parameter checks | Passed |
| Main regression suite | 56/56 passed |
| Practice suite | 22/22 passed |
| Recorded main-suite stability baseline | 280/280 passed |

## Engineering Design Decisions

### Separation of UI and API Testing

UI and API tests are organized into separate Playwright projects, enabling independent execution and targeted validation.

### Separation of Professional and Practice Tests

Programming exercises are maintained in a separate practice suite to preserve educational value without introducing redundant scenarios into the main regression suite.

### Functional Coverage over Test Quantity

Test scenarios are reviewed for meaningful functional coverage rather than maximizing the number of individual tests.

Overlapping scenarios are consolidated where appropriate while preserving their intended functional requirements.

### Centralized Configuration

Application endpoints, browser configuration, and execution settings are managed centrally to improve portability and maintainability.

### Repository Security

Local IDE settings, generated files, logs, and other environment-specific artifacts are excluded from version control where appropriate.

## Known Limitations

- The framework uses publicly available demonstration applications and therefore depends on external service availability.
- JSONPlaceholder simulates resource creation without permanently persisting submitted data.
- Browser-based automation currently targets Chromium.
- The framework is designed for functional automation and does not represent a dedicated performance or penetration testing solution.

## Author

**Oren Wohl**

QA Automation | Solutions Delivery | AI-Assisted Engineering

[LinkedIn Profile](https://www.linkedin.com/in/oren-wohl12)
