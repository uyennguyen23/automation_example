import LoadFilePage from '../pages/loadFile.page';
import ReportContainerPage from '../pages/reportContainer.page';

const loadFilePage = new LoadFilePage();
const reportContainerPage = new ReportContainerPage();

describe('Test 150: Context menu', () => {
  beforeEach(() => {
    cy.visit('/#data=eJxtUtuO0zAQ%2FRXLLwGpTdilWqG%2BIbUSIBaq7iIeEEKuPUmstT1hbLeEqv%2FOuBfY1fKUzPGZyzkze7lDeoiD0vDh7vMnOd9La%2BRcGmhVdklOZFAeGLgdxdcLk1FNoBISP3BgIGqyQ7IY3t3ffryArQ22YKWoQa%2Fs8S9m7xWNPwgGpBTl%2FNv3QtZogI7RgUOV1B1m0lCQvWytg%2FMcm9anVzem1nHLTTI5xvqUhjhvGlK7urOpz5scgTSGBCHVGn3j7M9suerYOFRh6mALblq6NF7FBNQQRDv1PFCnOmii8oOD5mmv%2Fw4wEA5AyZZBWZv9zZTr69nV65s3E0m4Y3g2m12xJm5sgK1NlGEigdi7kJ07FPVknVvgLpz0M%2FlkzuKvhZfdPDVVo8s%2BnCxK41Cm05hDkqVoUht3tg9bfll9Wa%2FK4tB7doVx%2Bb4VqbdRHJlVFFvlMkShCETZhhEvoO5qUa0q0SLxlxfSqwjVS65DtuvTVDurH4QKRugeMYKo3hojIGRfUrxKlUjI1cKWTeIsDvrseQN8Pqa0PdIkj3uiF1Ulu3xXPPTi32UJbEURsHwOLxleP4fX8vBIr7xH0UEAUgmEEs7GVEilW8E4JxYhDWMah3E6lMPg6ZuW0IvlLw1uIh6rtiFaw4wezlrro%2B7zRYzycOBVHv4AvvYpDA%3D%3D');
    loadFilePage
      .interceptExampleCsvRequest()
      .checkAgree()
      .clickNextButtonToLoad()
      .verifyElementNotExist(reportContainerPage.progressModal)
      .clickElement(reportContainerPage.showEditorBtn);
  });

  it('shows context menu when right click in .tables[N].format.enum', () => {
    const enumPosition = {
      x: 220,
      y: 350
    };
    reportContainerPage
      .rightClickOnSpecificEnum(enumPosition.x, enumPosition.y)
      .verifyMenuContextVisible();
  });

  it('copy as tab delim and paste from task delim', () => {
    const enumPosition = {
      x: 250,
      y: 370
    };
    reportContainerPage
      .rightClickOnSpecificEnum(enumPosition.x, enumPosition.y)
      .verifyMenuContextVisible()
      .clickOnItemInMenuContext(reportContainerPage.copyExcelItem)
      .pasteFromTabDelimitedText(enumPosition.x, enumPosition.y)
  });
});
