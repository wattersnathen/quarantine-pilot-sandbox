import { defineConfig, devices } from '@playwright/test';
import { withQuarantineSkip } from '@quarantine/playwright-reporter';

export default defineConfig(
  withQuarantineSkip(
    {
      testDir: './tests',
      fullyParallel: true,
      retries: 0,
      use: {
        trace: 'retain-on-failure',
        screenshot: 'only-on-failure',
      },
      reporter: [
        [
          '@quarantine/playwright-reporter',
          {
            apiUrl: process.env.QUARANTINE_API_URL,
            apiKey: process.env.QUARANTINE_API_KEY,
            repoId: process.env.QUARANTINE_REPO_ID,
            suite: 'web-e2e',
          },
        ],
        ['list'],
      ],
      projects: [
        {
          name: 'chromium',
          use: { ...devices['Desktop Chrome'] },
        },
      ],
    },
    {
      suite: 'web-e2e',
    },
  ),
);
