import { defineConfig } from '@playwright/test';
import professionalConfig from './playwright.config';

const chromiumProject = professionalConfig.projects?.find(
  (project) => project.name === 'chromium',
);

if (!chromiumProject?.use) {
  throw new Error('The professional Playwright configuration must define a project named "chromium" with browser settings.');
}

export default defineConfig({
  testDir: './practice',
  fullyParallel: professionalConfig.fullyParallel,
  forbidOnly: professionalConfig.forbidOnly,
  retries: professionalConfig.retries,
  workers: professionalConfig.workers,
  use: professionalConfig.use,
  outputDir: './test-results-practice',
  reporter: [['html', { outputFolder: './playwright-report-practice' }]],
  projects: [
    {
      name: 'dropdown-practice',
      testMatch: 'dropdownPractice.spec.ts',
      use: chromiumProject.use,
    },
    {
      name: 'arrays-and-loops-practice',
      testMatch: 'arraysAndLoops.spec.ts',
    },
  ],
});
