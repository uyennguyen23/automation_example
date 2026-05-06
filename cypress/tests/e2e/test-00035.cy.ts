import { workspaceData } from '../../support/constants/workspace';
import LoadFilePage from '../pages/loadFile.page';
import ReportContainerPage from '../pages/reportContainer.page';

const loadFilePage = new LoadFilePage();
const reportContainerPage = new ReportContainerPage();

describe('Test 35: Load CSV', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('loads via "Use an example URL"', () => {
     loadFilePage.loadFromExampleUrl();
     reportContainerPage.verifyFileProcessed();
  });

  it('loads via public URL entered by typing', () => {
    loadFilePage.loadFromPublicUrl();
    reportContainerPage.verifyFileProcessed();
  });

  it('loads file via drag and drop', () => {
    loadFilePage
      .uploadLocalFileByDragAndDrop(loadFilePage.localInputFile)
      .clickNextButtonToLoad()
      .verifyColumnMetaResponse();
    reportContainerPage.verifyFileProcessed();
  });

  it('loads file via copy/paste (clipboard)', () => {
    loadFilePage
      .copyAndPasteToLoadCSV()
      .clickNextButtonToLoad()
      .verifyColumnMetaResponse();
    reportContainerPage.verifyFileProcessed();
  });
});

describe('Test 35: Load CSV -  Validation', () => {
  beforeEach(() => {
    cy.visit('/');
    loadFilePage.navigateToValidationTab();
  });

  it('loads validation report via "Use an example URL"', () => {
    loadFilePage.loadFromExampleUrl({ weight: 'none', isValidation: true});
  });

  it('loads validation report via public URL entered by typing', () => {
    loadFilePage
      .loadValidationReportFromPublicUrl()
      .clickElementOnText(loadFilePage.button, workspaceData.modal.continueWithoutWeightValidation);
  });

  it('loads validation report via drag and drop', () => {
    loadFilePage
      .uploadLocalFileByDragAndDrop(loadFilePage.localInputFile)
      .clickNextButtonToLoadValidationReport()
      .clickElementOnText(loadFilePage.button, workspaceData.modal.continueWithoutWeightValidation);
  });

  it('loads file via copy/paste (clipboard)', () => {
    loadFilePage
      .copyAndPasteToLoadCSV()
      .clickNextButtonToLoadValidationReport()
      .clickElementOnText(loadFilePage.button, workspaceData.modal.continueWithoutWeightValidation);
  });

  afterEach(() => {
    reportContainerPage.verifyReportLoaded();
  });
})
