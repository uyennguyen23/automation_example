import BasePage from './base.page';
import { workspaceData } from '../../support/constants/workspace';
import WeightColumPage from './weightColumn.page';

export default class ReportOptionPage extends BasePage {
  readonly defaultWeight: string;
  readonly manualConfigToggle: string;
  readonly panelTitle: string;
  readonly handsonTable: string;
  readonly inputProceedWeightColumn: string;
  readonly reportOptionsTitle: string;
  readonly reportSuggestion: string;

  weighColumnPage = new WeightColumPage();
  constructor() {
    super();
    this.defaultWeight = 'PBAL';
    this.manualConfigToggle = '.manual-config-toggle';
    this.panelTitle = '.app-title-text';
    this.handsonTable = '.handsontable';
    this.inputProceedWeightColumn = 'input[placeholder="-- Choose a weight column for averages --"]';
    this.reportOptionsTitle = '.modal-overlay.modal-8.report-options .modal-header div';
    this.reportSuggestion = '.report-suggestion-item';
  }

   handleReportOptions(weightOption: string, isValidation = false) {
    this.verifyElementNotExist(this.loader)
      .verifyElementContainsText(this.reportOptionsTitle, workspaceData.modal.reportOption)
      .handleConfigManually();

    if (weightOption === 'auto') {
      this.weighColumnPage.selectWeightColumn(this.defaultWeight)
      if (isValidation) {
        this.clickElementOnText(this.generalBtn, `${workspaceData.modal.continueWith} "${this.defaultWeight}" as row (asset) id`);
      } else {
        this.weighColumnPage.clickContinueWithWeight(this.defaultWeight);
      }
    } else if (weightOption === 'none') {
      const continueBtnText = isValidation
        ? workspaceData.modal.continueWithoutWeightValidation
        : workspaceData.modal.continueWithoutWeight;

      this.clickElementOnText(this.button, continueBtnText)
        .waitForLoading()
        .verifyElementVisible(this.panelTitle);
    }
    return this;
  }

  handleConfigManually() {
    cy.get('body').then(($configManually) => {
      if ($configManually.find(this.manualConfigToggle).length > 0) {
        this.clickElement(this.manualConfigToggle);
      }
    });
    return this;
  }
}
