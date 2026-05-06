/* eslint-disable @typescript-eslint/no-explicit-any */
import 'cypress-file-upload';
import BasePage from './base.page';
import ReportOptionPage from './reportOptions.page';
import WeightColumPage from './weightColumn.page';

export default class loadFilePage extends BasePage {
  readonly agreeCheckbox: string;
  readonly askBeforeCollect: string;
  readonly allowCollectInfoBtn: string;
  readonly csvTextarea: string;
  readonly dropzone: string;
  readonly exampleCsvInput: string;
  readonly inputColumnDiffsPublicCsvUrl: string;
  readonly inputProdPublicCsvUrl: string;
  readonly inputExampleCsvUrl: string;
  readonly inputPublicCsvUrl: string;
  readonly inputPublicCsvFixture: string
  readonly inputExampleCsvFile: string;
  readonly inputProceedWeightColumn: string;
  readonly localInputFile: string;
  readonly modalContent: string;
  readonly modalMainContent: string;
  readonly modalProfileInfoCollection: string;
  readonly nextButton: string;
  readonly sharedReportTitle: string;
  readonly tabButton: string;
  readonly reportOptionsTitle: string;
  readonly useExampleCsvButton: string;
  readonly validationTab: string;
  isInputExampleCsvIntercepted: boolean;
  isInputPublicCsvIntercepted:boolean;

  reportOptionPage = new ReportOptionPage();
  weightColumnPage = new WeightColumPage();
  constructor() {
    super();
    this.agreeCheckbox = 'input[type=checkbox]#agree';
    this.askBeforeCollect = 'input[type="checkbox"]#askBeforeCollect';
    this.allowCollectInfoBtn = '#confirm-btn';
    this.csvTextarea = '#csv-textarea';
    this.dropzone = '.drop-zone';
    this.exampleCsvInput = 'input[placeholder="Enter URL (http:// or https://)"]';
    this.inputColumnDiffsPublicCsvUrl = 'https://raw.githubusercontent.com/liquidaty/loan-level-data/refs/heads/master/resi-mortgage/sample/semt2013-3-single-row-header.csv';
    this.inputProdPublicCsvUrl = 'https://raw.githubusercontent.com/liquidaty/loan-level-data/refs/heads/master/resi-mortgage/sample/semt2013-3-single-row-header.csv';
    this.inputExampleCsvUrl = 'https://raw.githubusercontent.com/liquidaty/loan-level-data/master/resi-mortgage/sample/bfmt06d.csv';
    this.inputPublicCsvUrl = 'https://raw.githubusercontent.com/liquidaty/loan-level-data/master/auto-loan/sample/fcaot2025a.csv';
    this.inputExampleCsvFile = 'bfmt06d.csv';
    this.inputPublicCsvFixture = 'fcaot2025a.csv';
    this.inputProceedWeightColumn = 'input[placeholder="-- Choose a weight column for averages --"]';
    this.localInputFile = 'data.csv';
    this.modalContent = '.modal-content';
    this.modalMainContent = '.modal-main-content';
    this.modalProfileInfoCollection = '.data-profile .modal-content';
    this.nextButton = 'button.primary';
    this.sharedReportTitle = '.sharedreport-properties-value';
    this.tabButton = '.tab-button';
    this.reportOptionsTitle = '.modal-overlay.modal-8.report-options .modal-header div';
    this.useExampleCsvButton = 'button';
    this.validationTab = '.nav-link';
    this.isInputExampleCsvIntercepted = false;
    this.isInputPublicCsvIntercepted = false;
  }

  checkCollectInfo() {
    cy.get(this.askBeforeCollect).check();
    return this;
  }

  interceptExampleCsvRequest() {
    cy.intercept('GET', this.inputExampleCsvUrl, { fixture: this.inputExampleCsvFile }).as('loadExampleCsv');
    this.isInputExampleCsvIntercepted = true;
    return this;
  }

  interceptAgreeRequest() {
    cy.intercept('POST', '/agree*').as('agree');
    return this;
  }

  interceptPublicCsvRequest() {
    cy.intercept('GET', this.inputPublicCsvUrl, { fixture: this.inputPublicCsvFixture }).as('loadPublicCsv');
    this.isInputPublicCsvIntercepted = true;
    return this;
  }

  verifyAgreeResponse() {
    cy.wait('@agree').its('response.statusCode').should('eq', 204);
    return this;
  }

  verifyExampleCsvResponse() {
    cy.wait('@loadExampleCsv').its('response.statusCode').should('eq', 200);
    return this.isInputExampleCsvIntercepted = false;
  }

  verifyPublicCsvResponse() {
    cy.wait('@loadPublicCsv').its('response.statusCode').should('eq', 200);
    return this.isInputPublicCsvIntercepted = false;
  }

  clickNextButtonToLoad() {
    this.checkAgree()
      .interceptAgreeRequest()
      .clickElement(this.nextButton)
      .verifyAgreeResponse();
    if (this.isInputExampleCsvIntercepted) {
      this.verifyExampleCsvResponse();
    } else if (this.isInputPublicCsvIntercepted) {
      this.verifyPublicCsvResponse();
    }
    return this;
  }

  clickNextButtonToLoadValidationReport() {
    return this.checkAgree()
      .clickElement(this.nextButton);
  }

  checkAgree() {
    cy.get(this.agreeCheckbox, { timeout: 1000 }).check();
    return this.interceptColumnMetaRequest();
  }

  copyAndPasteToLoadCSV() {
    this.clickElementOnText(this.tabButton, 'Clipboard');
    cy.fixture('data.csv').then((data) => {
      cy.copy(data)
        .get(this.csvTextarea)
        .paste()
        .should((textarea: any) => {
          // Normalize line endings for comparison since clipboard may convert line endings
          const normalizeLineEndings = (str: string) => str.replace(/\r?\n/g, '\n').replace(/\n+/g, '\n');
          const normalizedExpected = normalizeLineEndings(data);
          const normalizedActual = normalizeLineEndings(textarea.val());
          expect(normalizedActual).to.equal(normalizedExpected);
        });
    });
    return this;
  }

  loadFromExampleUrl(p?: { isApi?: boolean, weight?: string, isValidation?: boolean }) {
    this.interceptExampleCsvRequest()
        .clickElementOnText(this.useExampleCsvButton, 'Use an example URL');

    if (p?.isValidation) {
        this.clickNextButtonToLoadValidationReport();
    } else {
        this.clickNextButtonToLoad();
    }

    if (p?.isApi) {
      this.verifyColumnMetaResponse();
    }

    if (p?.weight) {
        // Pass the isValidation flag to the unified handleReportOptions method
        this.reportOptionPage.handleReportOptions(p.weight, p.isValidation);
    }
    return this;
  }

  loadFromPublicUrl(useProdUrl?: boolean) {
    if (useProdUrl) {
      this.inputTextField(this.exampleCsvInput, this.inputProdPublicCsvUrl, false, true);
    } else {
      this.interceptPublicCsvRequest()
      this.inputTextField(this.exampleCsvInput, this.inputPublicCsvUrl, false, true);
    }
    return this
      .clickNextButtonToLoad();
  }


  loadValidationReportFromPublicUrl(useProdUrl?: boolean) {
      if (useProdUrl) {
      this.inputTextField(this.exampleCsvInput, this.inputProdPublicCsvUrl, false, true);
    } else {
      this.interceptPublicCsvRequest()
      this.inputTextField(this.exampleCsvInput, this.inputPublicCsvUrl, false, true);
    }
    return this.clickNextButtonToLoadValidationReport();
  }

  navigateToValidationTab() {
    return this.clickElementOnText(this.validationTab, 'Validation')
      .verifyCurrentURL('validation');
  }

  uploadLocalFileByDragAndDrop(filename: string) {
    cy.get(this.dropzone).attachFile(filename, { subjectType: 'drag-n-drop' });
    return this;
  }
}
