import LoadFilePage from '../pages/loadFile.page';
import ReportOptionPage from '../pages/reportOptions.page';
import ReportContainerPage from '../pages/reportContainer.page';

const loadFilePage = new LoadFilePage();
const reportOptionPage = new ReportOptionPage();
const reportContainerPage = new ReportContainerPage();

describe('Test 53: Report flows', () => {
  it('loads CSV file via drag and drop', () => {
    cy.visit('/');
    loadFilePage
      .uploadLocalFileByDragAndDrop(loadFilePage.localInputFile)
      .clickNextButtonToLoad();
    reportOptionPage.handleReportOptions('none');

    reportContainerPage
      .verifyBucketDrillContentIndex(0)
      .verifyTotalCountVisible(1)
      .verifyElementNotExist(reportContainerPage.progressModal)
      .log('Drill down')
      .clickDrillDownCellIndex(0)
      .verifyElementNotExist(reportContainerPage.progressModal)
      .log('clickRowWithCountLessThanNumThenVerify')
      .clickRowWithCountLessThanNumThenVerify(4441)
      .verifyElementNotExist(reportContainerPage.progressModal)
      .shareReportAndVisitCopiedUrl();

    loadFilePage
      .uploadLocalFileByDragAndDrop(loadFilePage.localInputFile)
      .clickNextButtonToLoad();
    reportOptionPage
      .handleConfigManually()
      .waitForLoading()
      .verifyElementContainsText(reportOptionPage.panelTitle, loadFilePage.localInputFile);
  });
});
