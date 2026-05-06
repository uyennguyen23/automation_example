import LoadFilePage from '../pages/loadFile.page';
import ReportOptionPage from '../pages/reportOptions.page';
import WeightColumPage from '../pages/weightColumn.page';
import ReportContainerPage from '../pages/reportContainer.page';

const loadFilePage = new LoadFilePage();
const reportOptionPage = new ReportOptionPage();
const weightColumnPage = new WeightColumPage();
const reportContainerPage = new ReportContainerPage();

describe('Test 34: Dropdown', () => {
  beforeEach(() => {
    cy.visit('/');
    loadFilePage.loadFromExampleUrl();
  });

  it(`test 34.1: shows an empty table on typing "pbalx"
does not close the dropdown when clicking outside the input and table`, () => {
    weightColumnPage
      .inputTextField(weightColumnPage.inputProceedWeightColumn, 'pbalx')
      .log('Verify that table is empty')
      .verifyElementNotExist(weightColumnPage.columnName)
      .log('Click on modal content')
      .clickElement(weightColumnPage.modalContent)
      .verifyElementNotExist(weightColumnPage.columnName)
  });

  it('test 34.2: does not close table when typing "pb" and clicking outside the input', () => {
    weightColumnPage
      .inputTextField(weightColumnPage.inputProceedWeightColumn, 'pb')
      .clickElement(reportOptionPage.reportOptionsTitle)
      .verifyElementContainsText(weightColumnPage.columnName, weightColumnPage.defaultWeightColumn);
  });

  it('test 34.3: shows dropdown on typing "pbal" and updates button text when clicking outside dropdown', () => {
    weightColumnPage
      .inputTextField(weightColumnPage.inputProceedWeightColumn, weightColumnPage.defaultWeightColumn.toLowerCase())
      .clickElement(reportOptionPage.reportOptionsTitle)
      .clickContinueWithWeight(weightColumnPage.defaultWeightColumn);
  });

  it('test 34.4: displays full panel content after "PBAL" is selected and confirmed as weight', () => {
    weightColumnPage
      .selectWeightColumn(weightColumnPage.defaultWeightColumn)
      .clickContinueWithWeight(weightColumnPage.defaultWeightColumn)
    reportContainerPage
      .verifyElementVisible(reportContainerPage.stratTable)
      .verifyElementContainsText(reportContainerPage.tableSortHeader, `Sum of ${weightColumnPage.defaultWeightColumn}`)
      .verifyElementContainsText(reportContainerPage.tableSortHeader, `${weightColumnPage.defaultWeightColumn} (%)`);
  });
});
