import LoadFilePage from '../pages/loadFile.page';
import ReportContainerPage from '../pages/reportContainer.page';

const loadFilePage = new LoadFilePage();
const reportContainerPage = new ReportContainerPage();

describe('Test 328: show charts', () => {
  beforeEach(() => {
    cy.visit('/');
    loadFilePage.loadFromExampleUrl({weight: 'none'});
  });

  it('verify charts work', () => {
    reportContainerPage
      .clickElementByIndex(reportContainerPage.chartLocator, 0)
      .verifyElementVisible(reportContainerPage.chartContainer);
  });

  it('verify switch chart type', () => {;
    reportContainerPage
      .clickElementByIndex(reportContainerPage.chartLocator, 0)
      .verifyElementVisible(reportContainerPage.chartContainer)
      .switchChartType();
  });
})
