import LoadFilePage from '../pages/loadFile.page';
import ReportContainerPage from '../pages/reportContainer.page';
import ReportOptionPage from '../pages/reportOptions.page';

const loadFilePage = new LoadFilePage();
const reportContainerPage = new ReportContainerPage();
const reportOptionPage = new ReportOptionPage();

describe('Test 371: verify that strat table: support specific list of buckets vs uniform-bucket-sized ranges', () => {
  const sheetName = 'Aggregate';

  it('Verify that xlsx match with report', () => {
    cy.visit('/');
    loadFilePage
      .uploadLocalFileByDragAndDrop(loadFilePage.inputExampleCsvFile)
      .clickNextButtonToLoad();
    reportOptionPage.handleReportOptions('none');
    cy.fixture('pbal.json').then((data) => {
      reportContainerPage.setNewReportGeneration(data)
    })

    cy.readXl({ file: 'cypress/fixtures/bfmt06d-end.xlsx', sheet: sheetName })
      .then((rows: any) => {
        expect(rows.length).to.equal(50)
        const principalBalance = rows[0][`/data/bfmt06d.csv: ${sheetName}`];
        expect(principalBalance).to.equal('Original Principal Balances ($)')
      })
  })
})
