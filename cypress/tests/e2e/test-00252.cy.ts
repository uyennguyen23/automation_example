import LoadFilePage from '../pages/loadFile.page';
import ReportContainerPage from '../pages/reportContainer.page';

const loadFilePage = new LoadFilePage();
const reportContainerPage = new ReportContainerPage();

describe('Test 252: sorting', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('test 1: default + weight', () => {
    loadFilePage.loadFromExampleUrl({weight: 'auto'});
    reportContainerPage
      .waitForLoading()
      .verifyNumericallySortedColumn('Sum of PBAL')
  });

  it('test 2: default + weight (sort = "none")', () => {
    loadFilePage.loadFromExampleUrl({weight: 'auto'});
    reportContainerPage
      .waitForLoading()
      .applySortingToStateTable('none')
      .verifyAlphabeticallySortedColumn('STATE', 'asc');
  });

  it('test 3: default + weight (sort by "Count")', () => {
    loadFilePage.loadFromExampleUrl({weight: 'auto'});
    reportContainerPage
      .waitForLoading()
      .applySortingToStateTable([{ by: 'Count', descending: true }])
      .verifyNumericallySortedColumn('Count');
  });

  it('test 4: default + no weight (sort by "Count")', () => {
    loadFilePage.loadFromExampleUrl({weight: 'none'});
    reportContainerPage.verifyNumericallySortedColumn('Count')
  });

  it('test 5: default + no weight (sort by "Sum of ZIP")', () => {
    loadFilePage.loadFromExampleUrl({weight: 'none'});
    reportContainerPage
      .applySortingToStateTable([{ by: '[Sum of ZIP]' }])
      .verifyNumericallySortedColumn('Sum of ZIP', 'asc')
  });
})
