import * as moment from 'moment';

export default class CommonPage {
  // Navigation
  readonly termsLocator: string;
  readonly privacyLocator: string;

  readonly aboutModal: string;
  readonly button: string;
  readonly generalBtn: string;
  readonly loader: string;
  readonly modalContent: string;
  readonly modalFeedback: string;
  readonly navLocator: string;
  readonly otherFeedbackField: string;
  readonly feedbackCheckbox: string;
  readonly progressMessage: string;
  readonly progressModal: string;
  readonly primaryButton: string;
  readonly panelContent: string;
  readonly submitButton: string;

  constructor() {
    // Navigation
    this.termsLocator = '[href="/terms.html"]';
    this.privacyLocator = '[href="/privacy.html"]';

    this.aboutModal = '.modal-content.about';
    this.button = 'button[type="button"]';
    this.generalBtn = 'button';
    this.loader = '.loading-spinner';
    this.modalContent = '.modal-content';
    this.modalFeedback = `${this.modalContent}.feedback`;
    this.navLocator = '.top-nav-link';
    this.otherFeedbackField = '#other-feature';
    this.feedbackCheckbox = `${this.modalContent}.feedback table input[type="checkbox"]`;
    this.progressMessage = '.progress-message';
    this.progressModal = '.progress-modal';
    this.primaryButton = 'button.primary';
    this.panelContent = '.panel-content';
    this.submitButton = 'button[type="submit"]';
  }

  /**
   * Wait for loading monaco
   * @returns this
   */
  waitForLoading() {
    return this
      .verifyElementVisible(this.progressMessage)
      .verifyElementNotExist(this.progressMessage);
  }

   /**
   * Delete specific file
   * @param selector - the file
   * @returns this
   */
  deleteDownloadedFile(selector: string) {
    cy.get(selector).then((filePath: unknown) => {
      this.verifyDeletedFile(filePath)
    });
    return this;
  }

  verifyDeletedFile(filePath: unknown) {
    cy.deleteFile(filePath as string).then(() => {
        cy.readFile(filePath as string).should('not.exist');
      });
    return this;
  }

  interceptColumnMetaRequest() {
    cy.wrap(Date.now())
      .as('columnMetaTimestamp', { type: 'static' })
      .then(() => {
        cy.intercept('POST', '/columnmeta').as('columnmeta');
      });
    return this;
  }

  /**
  * Parse text from Count column to a numeric value.
  *
  * Supports formats like:
  * - "123"
  * - "999"
  * - "1.2k" → 1200
  * - "3,456" → 3456
  *
  * @param countText - The raw text from the Count cell
  * @returns The parsed number value
  */
  parseCount(countText: string): number {
    const normalized = countText.trim().toLowerCase();

    if (normalized.endsWith('k')) {
      return parseFloat(normalized.replace('k', '')) * 1000;
    }
    return parseInt(normalized.replace(/,/g, ''), 10);
  }

  /**
   * Intercepts a network request based on method and URL.
   * @param method - The HTTP method (e.g., 'GET', 'POST', 'PUT', 'DELETE').
   * @param url - The API URL or URL pattern
   * @returns this
   */
  interceptApi(method: string, url: string) {
    cy.wrap(new Date()).as('apiDate');
    cy.intercept({
      method: method,
      url: url,
    }).as('apiCheck');
    return this;
  }


  /**
   * Waits for a specific intercepted API request and verifies its response status code
   * @param statusCode - The expected HTTP status code of the response.
   * @returns this
   */
  verifyResponse(statusCode: number) {
    cy.wait('@apiCheck').then((interception) => {
      expect(interception?.response?.statusCode).to.equal(statusCode);
    });
    return this;
  }

  /**
   * Verify that column meta return status code correctly
   * @returns this
   */
  verifyColumnMetaResponse() {
    cy.wrap(new Date()).as('apiDate');
    cy.wait('@columnmeta').its('response.statusCode').should('eq', 204);
    return this;
  }

  /**
   * Extracts the last columns metadata log and verifies it.
   * Log file path: log/nginx/columns-{ENVIRONMENT}.log
   * @returns this
   */
  verifyExampleColumnMetaLog(data: string) {
    const logFilePath = `log/nginx/columns-${Cypress.env('ENVIRONMENT')}.log`;
    cy.readFile(logFilePath).then((content) => {
      // Get the second last line (last one is an empty newline)
      const lastLog = content.split('\n').at(-2);
      expect(lastLog).to.be.not.empty;

      const [ip, timestamp] = lastLog.split('\t', 2);
      expect(ip).to.be.eq('127.0.0.1');

      // The API intercepted date should be less than or equal to the log date.
      // In other words, the log should be generated after the API call.
      const tsdate = new Date(timestamp);
      // pretend we are 1 second in the future,
      // otherwise the lack of milliseconds in log will cause problems
      // Note that trying to changing nginx log to use ms fails on macos
      tsdate.setSeconds(tsdate.getSeconds() + 1);
      cy.get('@apiDate').should('be.lte', tsdate);
      expect(lastLog).contains(data);
    });
    return this;
  }

  verifyNginxRecordCorrectly(item: string) {
    const logFilePath = `log/nginx/feedback-strat-${Cypress.env('ENVIRONMENT')}.log`;
    const currentTime = (moment(new Date()).format()).split('T')[0]
    cy.log(currentTime)
    cy.readFile(logFilePath).then((data) => {
      const lastLine = data.split('127.0.0.1').pop();
      if (!lastLine) {
        throw new Error('Nginx log file is empty or malformed.');
      }
      expect(lastLine).to.include(currentTime);
      expect(lastLine).to.include(item);
    })
    return this;
  }


  /**
  * Input into the text field.
  *
  * @param selector - A designated element
  * @param text - The text that user wants to type
  * @returns this
  */
  inputTextField(selector: string, text: string, isForce = false, pressEnter = false) {
    cy.get(selector)
      .should('exist')
      .clear({ force: isForce });
    cy.get(selector).type(`${text}`, { force: isForce });
    if (pressEnter) {
      cy.get(selector).type('{enter}');
    }
    return this;
  }

  /**
   * Select an item in the selector dropdown.
   *
   * @param selector - A designated dropdown element
   * @param value - A value need to select
   * @param position - The position of element
   * @returns this
   */
  selectDropdown(selector: string, value: string, position = 0) {
    cy.get(selector)
      .eq(position)
      .should('exist')
      .select(value, { force: true });
    return this;
  }


  /**
   * custom log function to log text in Cypress.
   *
   * @param text - The text that user wants to log
   * @returns this
   */
  log(text: string) {
    cy.log(text);
    return this;
  }

  openNewTabOnTab(locator: string, index: number) {
    cy.get(locator).eq(index).invoke('removeAttr', 'target').click();
    return this;
  }

  /**
   * Verify that element is visible.
   *
   * @param selector -  A designated element
   * @param timeout - The timeout
   * @returns this
   */
  verifyElementVisible(selector: string, position = null) {
    if (position) {
      cy.get(selector).eq(position).should('be.visible');
    } else {
      cy.get(selector).should('be.visible');
    }
    return this;
  }

  /**
   * Verify Text is visible.
   *
   * @param text - The text
   * @returns this
   */
  verifyTextVisible(text: string) {
    cy.get('body').contains(text).should('be.visible');
    return this;
  }


  /**
   * Verify Element is not exist.
   *
   * @param selector - A designated element
   * @returns this
   */
  verifyElementNotExist(selector: string) {
    cy.get(selector).should('not.exist');
    return this;
  }

  /**
  * Verify that element not contains text.
  *
  * @param selector - A designated element
  * @param text - The text that user wants to verify
  * @param position - This is optional. The default is False. The position of the designated element
  * @returns this
  */
  verifyElementNotContainsText(selector: string, text: string, position = null) {
    if (position) {
      cy.get(selector).eq(position).contains(text).should("not.exist");
    } else {
      cy.get(selector).contains(text).should("not.exist");
    }
    return this;
  }

  /**
   * Verify the file download.
   *
   * @param file - the file name
   * @param isSuccess - true || false
   * @returns this
   */
  verifyFileDownload(filePath: string, p: { minSize: number, maxSize: number }) {
    cy.readFile(filePath).then((content) => {
      expect(content.length).to.be.within(p.minSize, p.maxSize);
    });
    return this;
  }

  /**
   * Verify Text doesn't exist.
   * Verify the current URL.
   *
   * @param url - The URL that user wants to verify
   * @returns this
   */
  verifyCurrentURL(url: string) {
    const encodeUrl = encodeURI(url)
    cy.url().should('contain', encodeUrl);

    return this;
  }

  /**
   * Click a designated element.
   *
   * @param selector - A designated element
   * @param isForce - This is optional. The default is False. Force the click even when element hasn't reached an actionable state
   * @returns this
   */
  clickElement(selector: string, isForce = false) {
    cy.get(selector).should('exist').click({ force: isForce });
    return this;
  }

  /**
   * Click a designated element with text.
   *
   * @param selector - A designated element
   * @param text - The text that element contains
   * @param isForce - This is optional. The default is False. Force the click even when element hasn't reached an actionable state
   * @returns this
   */
  clickElementOnText(selector: string, text: string, isForce = false) {
    cy.get(selector).contains(text).should('exist').click({ force: isForce });
    return this;
  }

  /**
   * Click a designated element by index.
   *
   * @param selector - A designated element
   * @param index - The index of the designated element
   * @param isForce - This is optional. The default is False. Force the click even when element hasn't reached an actionable state
   * @returns this
   */
  clickElementByIndex(selector: string, index: number, isForce = false) {
    cy.get(selector).eq(index).should("exist").click({ force: isForce });
    return this;
  }


  clickAllFeedbackOptions() {
    cy.get(this.feedbackCheckbox).each($item => {
      cy.wrap($item).click()
    })
    return this;
  }

  /**
   * Verify that element contains text.
   *
   * @param selector - A designated element
   * @param text - The text that user wants to verify
   * @param position - This is optional. The default is False. The position of the designated element
   * @returns this
   */
  verifyElementContainsText(selector: string, text: string, position?: number) {
    if (position) {
      cy.get(selector).eq(position).contains(text).should('be.visible');
    } else {
      cy.get(selector).contains(text).should('be.visible');
    }
    return this;
  }
}
