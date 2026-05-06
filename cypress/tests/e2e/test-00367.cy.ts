import LoadFilePage from '../pages/loadFile.page';
import ReportContainerPage from '../pages/reportContainer.page';

import { workspaceData } from '../../support/constants/workspace';

const loadFilePage = new LoadFilePage();
const reportContainerPage = new ReportContainerPage();

describe('Test 367: verify column/table count widget', () => {
  beforeEach(() => {
    cy.visit('/');
  })

  it('Verify column/table count for stratification report', () => {
    loadFilePage.loadFromExampleUrl({ weight: 'none'});
    reportContainerPage
      .verifyElementContainsText(reportContainerPage.columnWidget, workspaceData.workspace.columnWidget)
      .verifyElementContainsText(reportContainerPage.tableWidget, workspaceData.workspace.tablesWidget)
  })

  it('Verify column/table count for stratification report', () => {
    loadFilePage
      .navigateToValidationTab()
      .loadFromExampleUrl({ weight: 'none', isValidation: true});
    reportContainerPage
      .verifyElementContainsText(reportContainerPage.columnWidget, workspaceData.workspace.columnWidget)
      .verifyElementNotExist(reportContainerPage.tableWidget)
  })
})
