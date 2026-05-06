import LoadFilePage from '../pages/loadFile.page';
import ReportOptionPage from '../pages/reportOptions.page';
import ReportContainerPage from '../pages/reportContainer.page';

const loadFilePage = new LoadFilePage();
const reportOptionPage = new ReportOptionPage();
const reportContainerPage = new ReportContainerPage();

describe('Test 317: show and hide editor widget', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('test 1: "show/hide" editor widget', () => {
    loadFilePage.loadFromExampleUrl({weight: 'none'});
    reportContainerPage
      .verifyElementVisible(reportContainerPage.editorWidget)
      .log('*** Click on hiding editor button')
      .clickElement(reportContainerPage.hideEditorBtn)
      .verifyElementNotExist(reportContainerPage.editorWidget)
      .log('*** Click on showing editor button')
      .clickElement(reportContainerPage.showEditorBtn)
      .verifyElementVisible(reportContainerPage.editorWidget);
  });

  it('test 2: "show/hide" editor widget when opening a shared link', () => {
    loadFilePage.loadFromExampleUrl({weight: 'none'});
    reportContainerPage.shareReportAndVisitCopiedUrl();
    loadFilePage.clickNextButtonToLoad();
    reportContainerPage
      .verifyElementNotExist(reportContainerPage.editorWidget)
      .clickElement(reportContainerPage.showEditorBtn)
      .verifyElementVisible(reportContainerPage.editorWidget);
  });

  it('test 3: "show/hide" editor widget when using a suggested report', () => {
    loadFilePage
      .loadFromPublicUrl(true)
      .verifyElementVisible(reportOptionPage.reportOptionsTitle)
      .clickElement(reportOptionPage.reportSuggestion);

    reportContainerPage
      .verifyElementNotExist(reportContainerPage.progressMessage)
      .verifyElementNotExist(reportContainerPage.editorWidget)
      .clickElement(reportContainerPage.showEditorBtn)
      .verifyElementVisible(reportContainerPage.editorWidget);
    });
})
