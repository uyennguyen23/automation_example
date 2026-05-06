import BasePage from './base.page';
import { workspaceData } from '../../support/constants/workspace';

export default class WeightColumPage extends BasePage {
  // column remap
  readonly currentLoanAmount: string;
  readonly primaryService: string;
  readonly brokerIndicator: string;

  readonly columnName: string;
  readonly columnRemapModal: string;
  readonly defaultWeightColumn: string;
  readonly handsontable: string;
  readonly inputProceedWeightColumn: string;
  readonly okeMappingButton: string;
  readonly weightColumnCheckbox: string;

  constructor() {
    super();
    // column remap
    this.currentLoanAmount = 'Current Loan Amount';
    this.primaryService = 'Primary Servicer';
    this.brokerIndicator = 'Broker Indicator';

    this.columnName = 'td.htDimmed';
    this.columnRemapModal = '.remap-columns .modal-content';
    this.defaultWeightColumn = 'PBAL';
    this.handsontable = '.handsontable';
    this.inputProceedWeightColumn = 'input[placeholder="-- Choose a weight column for averages --"]';
    this.okeMappingButton = '.ok-button';
    this.weightColumnCheckbox = 'input.htCheckboxRendererInput';
  }

  clickContinueWithWeight(weightColumn: string) {
    return this.clickElementOnText(this.generalBtn, `${workspaceData.modal.continueWith} "${weightColumn}" ${workspaceData.modal.weight}`);
  }

  selectWeightColumn(weightColumn: string) {
    return this.clickElement(this.inputProceedWeightColumn)
            .clickElementOnText(`${this.handsontable} td`, weightColumn, true);

  }

  selectHandsontableAutocomplete(rowText: string, chosenValue: string) {
    cy.window()
      .its('__hot__') // get Handsontable handle
      .should('exist')
      .then((hot) => {
        const row_ix = hot.getSourceData().findIndex((r: any) => JSON.stringify(r).indexOf(rowText) > -1);
        cy.log('row_ix', rowText, row_ix);
        if (row_ix > 5)
          cy.log('scrolling', hot.scrollViewportTo(row_ix));
        cy.wait(10);
      });

    cy.get(`${this.handsontable} td`).contains(rowText).closest('tr')
      .find('td.htAutocomplete .htAutocompleteArrow').eq(0)
      .click({ force: true });
    cy.get('td.listbox.htDimmed')
      .contains(chosenValue)
      .click({ force: true });
    return this;
  }


  verifyWeightColumnIsChecked() {
    cy.get(this.weightColumnCheckbox).first().should('be.visible').and('be.checked');
    return this;
  }

  verifyWeightColumnIsUnchecked() {
    cy.get(this.weightColumnCheckbox).eq(1).should('be.visible').and('not.to.be.checked');
    return this;
  }

  uncheckWeighColumn() {
    cy.get(this.weightColumnCheckbox).eq(0).should('be.visible').uncheck();
    return this;
  }
}
