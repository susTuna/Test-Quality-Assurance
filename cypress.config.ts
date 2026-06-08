import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'https://globalsqa.com/angularJs-protractor/BankingProject',
    supportFile: false,
    experimentalRunAllSpecs: true,
    setupNodeEvents(on, config) {
    },
  },
});
