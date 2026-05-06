import "cypress-fail-fast";
import "./commands";

// This hook runs right after the browser creates the window object,
// but before any of the application's scripts execute.
Cypress.on('window:before:load', (win) => {
  const disableWorker = Cypress.env('DISABLE_EMBED_SDK_WORKER');
  (win as any)['DISABLE_EMBED_SDK_WORKER'] = !!disableWorker;
});

Cypress.on("uncaught:exception", (err: Error) => {
  console.error("Uncaught exception:", err.message);
  // returning false here prevents Cypress
  // from failing the test
  return false;
});

Cypress.Keyboard.defaults({
  keystrokeDelay: 0,
});
