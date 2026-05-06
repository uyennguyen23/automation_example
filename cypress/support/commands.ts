declare global {
  namespace Cypress {
    interface Window {
      _editor: {
        getValue: () => string;
        setValue: (value: string) => void;
      }
    }

    interface Chainable {
      /**
       * Get the value from the editor
       * @example cy.getEditorValue().should('deep.equal', expectedValue)
       */
      getEditorValue(): Chainable<any>;

      /**
       * Set the value in the editor
       * @param value - The value to set in the editor
       * @example cy.setEditorValue({"key": "value"})
       */
      setEditorValue(value: JSON): Chainable<void>;

      /**
       * Copy text to clipboard
       * @param text - The text to copy
       * @example cy.copy('Hello World')
       */
      copy(text: string): Chainable<void>;

      /**
       * Paste from clipboard to element
       * @example cy.get('.input').paste()
       */
      paste(): Chainable<void>;

      /**
      * Delete file
      * @param filePath - The path of file
      * @example cy.deleteFile('cypress/downloads/file.csv')
      */
      deleteFile(filePath: string): Chainable<void>;

      /**
      * Read xlsx
      * @example cy.readXl({ file: 'my-excel.xlsx', sheet: 'Sheet1' })
      */
      readXl({file, sheet}: any): Chainable<void>;
    }
  }
}

Cypress.Commands.add('copy', (text: string) => {
  cy.task('copyToClipboard', text);
});

Cypress.Commands.add('paste', { prevSubject: true }, (subject) => {
  cy.task('pasteFromClipboard').then((text) => {
    cy.get(subject).type(text as string);
  });
});

Cypress.Commands.add('deleteFile', (filePath: string) => {
  cy.task('deleteFile', filePath);
});

Cypress.Commands.add('getEditorValue', () => {
  return cy.window().then((win) => {
    return JSON.parse(win._editor.getValue());
  });
});

Cypress.Commands.add('setEditorValue', (value: JSON) => {
  cy.window().then((win) => {
    win._editor.setValue(JSON.stringify(value, null, 2));
  });
});

Cypress.Commands.add('readXl', ({file, sheet}) => {
  cy.task('readXl', {file, sheet});
});
