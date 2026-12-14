import process from 'node:process';
import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4391';
const executablePath = process.env.MAPAI_BROWSER_PATH;

export default defineConfig({
  testDir: './tests/browser',
  use: {
    baseURL,
    browserName: 'chromium',
    launchOptions: executablePath ? { executablePath } : {},
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 4391 --strictPort',
    url: baseURL,
    env: {
      VITE_API_BASE_URL: `${baseURL}/api/v1`,
      VITE_GOOGLE_CLIENT_ID: '',
      VITE_MAPTILER_KEY: '',
    },
  },
});
