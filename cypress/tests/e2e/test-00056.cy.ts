import LoadFilePage from '../pages/loadFile.page';
import ReportContainerPage from '../pages/reportContainer.page';

const loadFilePage = new LoadFilePage();
const reportContainerPage = new ReportContainerPage();

describe('Test 56: Stratification - Download file', () => {
  beforeEach(() => {
    cy.visit('/');
    loadFilePage.loadFromExampleUrl({ weight: 'none' });
  });

  it('test 56.1: downloads xlsx file, verifies its size, and then deletes it', () => {
    reportContainerPage
      .getTitleText()
      .clickElement(reportContainerPage.downloadXlsxBtn)
      .verifyDownloadedXlsx({ minSize: 50000, maxSize: 60000 })
      .deleteDownloadedFile('@downloadedFilePath');
  });

  it('test 56.2: downloads JSON Schema', () => {
    reportContainerPage
      .getTitleJsonDownload('Strat')
      .clickElement(reportContainerPage.downloadJsonSchemaBtn)
      .verifyDownloadedJson()
      .deleteDownloadedFile('@downloadedJsonFilePath');
  });
});

describe('Test 56: Validation - Download file', () => {
  beforeEach(() => {
    cy.visit('/');
    loadFilePage
      .navigateToValidationTab()
      .loadFromExampleUrl({ weight: 'none', isValidation: true })
    reportContainerPage.verifyReportLoaded();
  });

  it('test 56.3: downloads xlsx file, verifies its size, and then deletes it', () => {
    reportContainerPage
      .downloadValidationFile()
      .verifyDeletedFile(reportContainerPage.validationDownloadFilePath);
  });

  it('test 56.4: downloads JSON Schema', () => {
    reportContainerPage
      .getTitleJsonDownload('Validation')
      .clickElement(reportContainerPage.downloadJsonSchemaBtn)
      .verifyDownloadedJson()
      .deleteDownloadedFile('@downloadedJsonFilePath');
  });
});
