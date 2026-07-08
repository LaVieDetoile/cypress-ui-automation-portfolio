import { defineConfig } from 'cypress';
import mochawesome from 'cypress-mochawesome-reporter/plugin';

export default defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
    defaultCommandTimeout: 10000,
    retries: { runMode: 1, openMode: 0 },
    screenshotOnRunFailure: true,
    video: true,
    setupNodeEvents(on) {
      mochawesome(on);
    },
  },
  viewportWidth: 1440,
  viewportHeight: 900,
  screenshotsFolder: 'test-results/screenshots',
  videosFolder: 'test-results/videos',
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    charts: true,
    reportPageTitle: 'Cypress UI Automation Report',
    embeddedScreenshots: true,
    inlineAssets: true,
  },
});
