import BasePage from '../pages/base.page';
import { workspaceData } from '../../support/constants/workspace';

const basePage = new BasePage();

describe('Test 213: terms. privacy, about links', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('direct to terms via nav bar', () => {
    basePage
      .openNewTabOnTab(basePage.termsLocator, 0)
      .verifyCurrentURL(workspaceData.link.terms)
      .verifyTextVisible(workspaceData.document.terms)
  })

  it('direct to privacy via nav bar', () => {
    basePage
      .openNewTabOnTab(basePage.privacyLocator, 0)
      .verifyCurrentURL(workspaceData.link.privacy)
      .verifyTextVisible(workspaceData.document.privacy)
  })

  it('direct to terms via modal', () => {
    basePage
      .openNewTabOnTab(basePage.termsLocator, 1)
      .verifyCurrentURL(workspaceData.link.terms)
      .verifyTextVisible(workspaceData.document.terms)
  })

  it('direct to privacy via modal', () => {
    basePage
      .openNewTabOnTab(basePage.privacyLocator, 1)
      .verifyCurrentURL(workspaceData.link.privacy)
      .verifyTextVisible(workspaceData.document.privacy)
  })

  it('open about modal', () => {
    basePage
      .clickElementOnText(basePage.navLocator, workspaceData.navigation.about)
      .verifyElementVisible(basePage.aboutModal)
      .verifyTextVisible(workspaceData.modal.aboutText)
  })
})
