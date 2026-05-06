import LoadFilePage from '../pages/loadFile.page';
import ReportOptionPage from '../pages/reportOptions.page';
import ReportContainerPage from '../pages/reportContainer.page';

const loadFilePage = new LoadFilePage();
const reportOptionPage = new ReportOptionPage();
const reportContainerPage = new ReportContainerPage();

describe('Test 59: Workspace save/restore', () => {
  it('loads local CSV file via drag and drop', () => {
    cy.visit('/');
    loadFilePage
      .uploadLocalFileByDragAndDrop(loadFilePage.localInputFile)
      .clickNextButtonToLoad();
    reportOptionPage
      .handleConfigManually()
      .handleReportOptions('none');

    reportContainerPage
      .verifyBucketDrillContentIndex(0)
      .verifyTotalCountVisible(1)
      .clickDrillDownCellIndex(0)
      .verifyElementNotExist(reportContainerPage.progressModal)
      .verifyTotalDrillCellVisible(1)
      .shareReportAndVisitCopiedUrl();

    loadFilePage
      .uploadLocalFileByDragAndDrop(loadFilePage.localInputFile)
      .verifyElementContainsText(loadFilePage.sharedReportTitle, loadFilePage.localInputFile);
  });
});
