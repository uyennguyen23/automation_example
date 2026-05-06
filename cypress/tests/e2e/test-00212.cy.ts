import LoadFilePage from '../pages/loadFile.page';
import ReportOptionPage from '../pages/reportOptions.page';
import { workspaceData } from '../../support/constants/workspace';
import DataHelper from '../../support/constants/dataHelper.';

const loadFilePage = new LoadFilePage();
const reportOptionPage = new ReportOptionPage();

describe('Test 212: feature feedback', () => {
  const feedbackStratsUrl = '/feedback/strats';
  beforeEach(() => {
    cy.visit('/');
    loadFilePage
      .verifyElementNotContainsText(loadFilePage.navLocator, workspaceData.navigation.feedback)
      .loadFromExampleUrl({weight: 'none'});

    reportOptionPage
      .verifyElementContainsText(loadFilePage.navLocator, workspaceData.navigation.feedback)
      .clickElementOnText(loadFilePage.navLocator, workspaceData.navigation.feedback)
      .verifyElementVisible(loadFilePage.modalFeedback);
  });

  it('choose only one option', () => {
    reportOptionPage
      .clickElementByIndex(loadFilePage.feedbackCheckbox, 0)
      .interceptApi('POST', feedbackStratsUrl)
      .clickElement(loadFilePage.submitButton)
      .verifyResponse(204)
      .verifyElementNotExist(loadFilePage.modalFeedback)
      .verifyNginxRecordCorrectly('MULTILINE')
  });

  it('choose all options', () => {
    reportOptionPage
      .clickAllFeedbackOptions()
      .interceptApi('POST', feedbackStratsUrl)
      .clickElement(loadFilePage.submitButton)
      .verifyResponse(204)
      .verifyElementNotExist(loadFilePage.modalFeedback)
      .verifyNginxRecordCorrectly('MULTILINE MULTILEVEL FUNCTION FOOTNOTE COMMUNALREPORT COLUMNMAPPING TRANSFORMATION');
  });

  it('choose other option', () => {
    const other = DataHelper.getRandomSentence()
    reportOptionPage
      .inputTextField(loadFilePage.otherFeedbackField, other)
      .interceptApi('POST', feedbackStratsUrl)
      .clickElement(loadFilePage.submitButton)
      .verifyResponse(204)
      .verifyElementNotExist(loadFilePage.modalFeedback)
      .verifyNginxRecordCorrectly(`OTHER:${other}`);
  });
})
