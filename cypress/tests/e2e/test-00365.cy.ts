import DataHelper from '../../support/constants/dataHelper.';
import { workspaceData } from '../../support/constants/workspace';
import LoadFilePage from '../pages/loadFile.page';
import ReportContainerPage from '../pages/reportContainer.page';

const loadFilePage = new LoadFilePage();
const reportContainerPage = new ReportContainerPage();

describe('Test 365: UI tests in AI modal', () => {
  const downloadFilePath = 'cypress/downloads/bloated.html'
  beforeEach(() => {
    cy.visit('/');
    loadFilePage
      .navigateToValidationTab()
      .loadFromExampleUrl({ weight: 'none', isValidation: true});
    reportContainerPage
      .verifyReportLoaded()
      .clickElement(reportContainerPage.aiReport)
      .verifyElementVisible(reportContainerPage.modalContent)
  });

  it('verify valid api key', () => {
    reportContainerPage
      .inputTextField(reportContainerPage.apiKeyInput, DataHelper.validAPIKeyEx())
      .verifyApiKey()
  });

  it('verify invalid api key with not 1latin character', () => {
    reportContainerPage
      .inputTextField(reportContainerPage.apiKeyInput, DataHelper.notLatin1APIKey())
      .verifyApiKey(true)
  });

  it('verify invalid api key not start withs "sk"', () => {
    reportContainerPage
      .inputTextField(reportContainerPage.apiKeyInput, DataHelper.getRandomNumber().toString())
      .verifyApiKey(true)
  });

  it('add download link when an attachment is pasted', () => {
    reportContainerPage
      .attachFile('bloated.html')
      .verifyElementContainsText('a', workspaceData.aiModal.download)
  })

  it('file downloaded without style', () => {
    reportContainerPage
      .attachFile('bloated.html')
      .clickElementOnText('a', workspaceData.aiModal.download)
      .verifyFileDownload(downloadFilePath, { minSize: 1000, maxSize: 5000 })
      .verifyDeletedFile(downloadFilePath)
  })

  it.only('uploads file html', () => {
    reportContainerPage
      .attachFile('raw.html')
      .clickElementOnText('a', workspaceData.aiModal.download)
      .verifyFileContentSame()
  })
})
