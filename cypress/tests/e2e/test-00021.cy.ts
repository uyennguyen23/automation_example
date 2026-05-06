import LoadFilePage from '../pages/loadFile.page';
import ReportContainerPage from '../pages/reportContainer.page';

const loadFilePage = new LoadFilePage();
const reportContainerPage = new ReportContainerPage();

describe('Test 21: Drill down', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('test 21.1: Drill down table shows the correct number of rows (row with count < 1k)', () => {
    loadFilePage.loadFromExampleUrl({weight: 'none'});
    reportContainerPage
      .verifyElementNotExist(reportContainerPage.progressMessage)
      .verifyElementVisible(reportContainerPage.stratTable)
      .verifyElementVisible(reportContainerPage.gridButton)
      .clickRowWithCountLessThan1kThenVerify()
  });

  it('test 21.2: Drill down links should work (show 100%)', () => {
    loadFilePage.loadFromExampleUrl({weight: 'none'});
    reportContainerPage
      .waitForDrillDownVisible()
      .log('2. Drill-Down Action')
      .clickFirstDrillDownLink()
      .waitForDrillDownVisible()
      .log('3. Post-Drill Validation')
      .verifyDrillDownColumnOnlyShow100Percent()
      .clickElement(reportContainerPage.homeBreadcrumb)
      .waitForDrillDownVisible()
      .verifyElementNotExist(reportContainerPage.notificationModalContent)
      .verifyFirstDrillDownColumnValueIsBack();
  });

  it('test 21.3: Drill down validation table shows the correct number of rows', () => {
    loadFilePage
      .navigateToValidationTab()
      .loadFromExampleUrl({ weight: 'none', isValidation: true });
    reportContainerPage
      .verifyReportLoaded()
      .clickValidationDrillDown()
  })
});
