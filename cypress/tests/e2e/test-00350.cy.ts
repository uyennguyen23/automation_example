import LoadFilePage from '../pages/loadFile.page';
import ReportContainerPage from '../pages/reportContainer.page';

const loadFilePage = new LoadFilePage();
const reportContainerPage = new ReportContainerPage();

describe('Test 350: highlight the right hand report', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('350.1: highlight strat table and column when click line of column', () => {
    loadFilePage.loadFromExampleUrl({weight: 'none'});
    reportContainerPage
      .verifyElementNotExist(reportContainerPage.progressModal)
      .clickTypeLineInMonaco(2, 5)
      .verifyColumnHighlightedByName()

      .clickLineCollapse(1)
      .clickTypeLineInMonaco(2, 9, "of")
      .verifyTableHighlighted();
  });

  it('350.2: highlight validation report at specific result when click line of column', () => {
    loadFilePage
      .navigateToValidationTab()
      .loadFromExampleUrl({ weight: 'none', isValidation: true });
    reportContainerPage
      .verifyReportLoaded()
      .clickTypeLineInMonaco(2, 9, "of")
      .verifyHighlightValidationReport();
  });

  it('350.3: highlight editor when click on table report', () =>{
    loadFilePage
      .navigateToValidationTab()
      .loadFromExampleUrl({ weight: 'none', isValidation: true });
    reportContainerPage
      .verifyReportLoaded()
      .clickOnRowAtTableReport()
  })
})
