import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: 12000,
    video: false,
    specPattern: 'cypress/e2e/**/*.cy.ts',
    setupNodeEvents(_on, _config) {
    },
  },
});
