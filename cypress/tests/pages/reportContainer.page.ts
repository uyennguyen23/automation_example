/* eslint-disable @typescript-eslint/no-explicit-any */
import BasePage from './base.page';
import { workspaceData } from '../../support/constants/workspace';
import DataHelper from '../../support/constants/dataHelper.';
import ReportOptionPage from './reportOptions.page';

export default class ReportContainerPage extends BasePage {
  readonly aiAttachment: string;
  readonly aiReport: string;
  readonly apiKeyInput: string;
  readonly bucketRow: string;
  readonly columnWidget: string;
  readonly csvTitle: string;
  readonly copyUrlSuccess: string;
  readonly countTotalCell: string;
  readonly copyExcelItem: string;
  readonly chartLocator: string;
  readonly chartContainer: string;
  readonly chartSlices: string;
  readonly chartBars: string;
  readonly chartTypeSelection: string;
  readonly downloadXlsxBtn: string;
  readonly downloadJsonSchemaBtn: string;
  readonly drillDownCell: string;
  readonly drillDownLocator: string;
  readonly editorWidget: string;
  readonly errorAtInput: string;
  readonly generatedUrl: string;
  readonly gridButton: string;
  readonly lineCollapse: string;
  readonly monacoInput: string;
  readonly modalTable: string;
  readonly monacoViewLines: string;
  readonly monacoViewLine: string;
  readonly notificationModalContent: string;
  readonly pasteItem: string;
  readonly homeBreadcrumb: string;
  readonly hideEditorBtn: string;
  readonly shareButton: string;
  readonly senderNameInput: string;
  readonly shareUrlCopyButton: string;
  readonly stratTable: string;
  readonly showEditorBtn: string;
  readonly shadowRoot: string;
  readonly tableSortHeader: string;
  readonly tableWidget: string;
  readonly validationReport: string;
  readonly validationDownloadFilePath: string;
  readonly validationDrillDown: string;

  reportOptionPage = new ReportOptionPage();
  constructor() {
    super();
    this.aiAttachment = 'input[type="file"]';
    this.aiReport = '[title="Use AI Assistant to build a report"]';
    this.apiKeyInput = '#api-key-input';
    this.bucketRow = '.bucket';
    this.csvTitle = '.app-title-text';
    this.columnWidget = '.app-title.columns';
    this.copyUrlSuccess = '.copy-success-message';
    this.countTotalCell = 'tr.total td[data-column="1"]';
    this.copyExcelItem = 'span[aria-label="Copy as tab-delimited text"]';
    this.chartLocator = '[title="Show chart"]';
    this.chartContainer = '.chartCreatorContainer';
    this.chartSlices = '.slices';
    this.chartBars = '.legendSvg';
    this.chartTypeSelection = '.renderToDiv.chartEle';
    this.downloadXlsxBtn = '.xlsx-download';
    this.downloadJsonSchemaBtn = '.app-title.jsonschema';
    this.drillDownCell = '.drilldown-cell';
    this.drillDownLocator = '.portion.drilldown-cell';
    this.errorAtInput = 'input-error';
    this.editorWidget = '.monaco-editor';
    this.homeBreadcrumb = '.breadcrumb-home.breadcrumb';
    this.hideEditorBtn = '[title="Hide editor"]';
    this.generatedUrl = '.generated-url-display';
    this.gridButton = 'button.grid';
    this.lineCollapse = '[title="Click to collapse the range."]';
    this.monacoInput = '.monaco-editor textarea.monaco-mouse-cursor-text';
    this.modalTable = '.modal-overlay .hot-container.handsontable';
    this.monacoViewLines = '.view-lines';
    this.monacoViewLine = '.view-lines .view-line';
    this.notificationModalContent = '.notification-modal-content';
    this.pasteItem = 'span[aria-label="Paste"]';
    this.shareButton = '.app-title.share';
    this.senderNameInput = 'input#share-sender';
    this.shareUrlCopyButton = '.share-url-copy-button';
    this.stratTable = '.strat-table-container';
    this.showEditorBtn = '[title="Show editor"]';
    this.shadowRoot = '.shadow-root-host';
    this.tableSortHeader = '.tablesorter-header-inner';
    this.tableWidget = '.app-title.tables';
    this.validationReport = '.validation-report-output';
    this.validationDownloadFilePath = 'cypress/downloads/validation.xlsx';
    this.validationDrillDown = '.validation-rule-drill-down';
  }

  attachFile(file: string) {
    cy.get(this.aiAttachment).selectFile(`cypress/fixtures/${file}`, {force: true})
    return this;
  }

  applySortingToStateTable(sortParam: string | any) {
    cy.getEditorValue().then((json) => {
      const state = json.tables.find((item: any) => item.of === 'STATE');
      state.sort = sortParam;
      cy.setEditorValue(json);
    });

    return this
      .clickElementOnText(this.generalBtn, "Apply Changes")
      .waitForLoading();
  }

  getTitleText() {
    cy.get(this.csvTitle)
      .invoke('text')
      .then((title) => {
        const baseName = title.replace(/\.csv$/, '');
        const xlsxFile = `cypress/downloads/${baseName}.xlsx`;
        cy.wrap(xlsxFile).as('downloadedFilePath');
      })
    return this;
  }

  getTitleJsonDownload(reportType: string) {
    cy.get(this.csvTitle)
      .invoke('text')
      .then((title) => {
        const baseName = title.replace(/\.csv$/, '');
        const jsonFile = `cypress/downloads/LiquidatyLive_${reportType}_${baseName}.schema.json`;
        cy.wrap(jsonFile).as('downloadedJsonFilePath');
      })
    return this;
  }

  getValueFromSpecificColumn() {
     cy.getEditorValue().then((json) => {
      const state = json.tables.find((item: any) => item.of === 'Primary Borrower Wage Income (Salary)');
      expect(state).to.not.be.empty;
    });
  }

  clickRowWithCountLessThan1kThenVerify() {
    cy.get(this.stratTable).eq(1).find("tbody>tr").each(($row) => {
      const countText = $row.find('td').eq(1).text();
      const count = this.parseCount(countText);

      if (count < 1000) {
        cy.wrap($row).find('td').first().click();
        cy.get(this.gridButton).click();
        this.verifyElementNotExist(this.progressModal);
        // Verify the detail table row count matches the saved count
        this.verifyDetailTableRowCountMatchesSaved(count)
        return false; // Exit loop after clicking the first row with count < 1k
      }
    });
    return this;
  }

  clickRowWithCountLessThanNumThenVerify(num: number = 4441) {
    cy.get(this.stratTable).eq(1).find("tbody>tr").each(($row) => {
      const countText = $row.find('td').eq(1).text()
      cy.wrap(countText).as('totalNumber');;
      const count = this.parseCount(countText);

      if (count < num) {
        cy.wrap($row).find('td').first().click();
        this.verifyElementNotExist(this.progressModal);
        // Verify the detail table row count matches the saved count
        this.verifyAllCountTotal(true)
        return false; // Exit loop after clicking the first row with count < 4441
      }
    });
    return this;
  }

  clickFirstDrillDownLink() {
    cy.get('#output-div').scrollTo('right');
    cy.get(this.tableSortHeader).contains("% MIFLAG").scrollIntoView();
    cy.get(this.drillDownLocator)
      .first()
      .invoke("text")
      .as("firstDrillDownValue");
    cy.get(this.drillDownLocator).first().should("be.visible")
    cy.get(this.drillDownLocator).first()
      .should("not.be.disabled")
    cy.get(this.drillDownLocator).first().click();
    return this;
  }

  clickDrillDownCellIndex(index: number, isForce = false) {
    cy.get(this.stratTable)
      .first()
      .find(`${this.bucketRow} ${this.drillDownCell}`)
      .eq(index)
      .click({ force: isForce })
    return this;
  }

  clickOnItemInMenuContext(locator: string) {
    cy.get(this.shadowRoot)
      .shadow()
      .find(locator)
      .click();
    return this;
  }

  clickOnSpecificPosition(x: number, y: number) {
    cy.get(this.monacoViewLines).click(x, y);
    return this;
  }

  clickTypeLineInMonaco(from = 2, index = 9, text = "type") {
    const expandSelector = '[title="Click to collapse the range."]';

    // Click the `from`-th expand icon `index` times
    for (let i = 0; i < index; i++) {
      cy.get(expandSelector)
        .eq(from)
        .click({ force: true })
        .wait(100); // Wait for the expansion to complete
    }

    // After expanding, click the first occurrence of the specified text
    cy.get('.mtk20') // Monaco token class, often used for keywords
      .contains(text)
      .first()
      .parent()
      .find('.mtk5')
      .click({ force: true });

    return this;
  }

  clickLineCollapse(index: number) {
    cy.get(this.lineCollapse)
      .eq(index)
      .should('be.visible')
      .click({ force: true });
    return this;
  }

  clickValidationDrillDown() {
    cy.get(`${this.validationDrillDown} td`).eq(1).invoke('text').as('validationRow')
    this.clickElement(this.validationDrillDown)
      .verifyElementContainsText(this.modalContent, 'Asset-level drill-down')
    cy.get('@validationRow').then((rowNumber) => {
      cy.get('.confirm-modal-body strong')
        .invoke('text')
        .then((result) => {
          expect(result).to.equal(rowNumber);
        });
    })
    return this
  }

  clickOnRowAtTableReport() {
    cy.get(this.panelContent).then(() => {
      cy.get('table tbody tr').last().invoke('text').as('columnValue');
      cy.get('table tbody tr').last().scrollIntoView().click();
    })
    cy.get('@columnValue').then((value: any) => {
      const output = value.split(':')[0]
      cy.get('.view-line').find('.mtk5').contains(output).should('be.visible')
    })
    return this;
  }

  downloadFile() {
    return this.getTitleText()
      .clickElement(this.downloadXlsxBtn)
      .verifyDownloadedXlsx({ minSize: 50000, maxSize: 60000 });
  }

  downloadValidationFile(){
    return this.clickElement(this.downloadXlsxBtn)
      .verifyFileDownload(this.validationDownloadFilePath, { minSize: 600000, maxSize: 700000 });
  }

  pasteToMonaco(text: string) {
    cy.copy(text)
      .get(this.monacoInput)
      .paste();
    return this;
  }

  pasteFromTabDelimitedText(x: number, y: number) {
    const enumText = {
      comma: ',',
      p: '          "P": "Description of P"',
      e: '          "E": "Description of E"',
      r: '          "R": "Description of R"'
    }
    return this
      .rightClickOnSpecificEnum(x, y)
      .clickOnItemInMenuContext(this.pasteItem)
      .clickOnSpecificPosition(x, y)
      .pasteToMonaco(`${enumText.comma}${enumText.p}${enumText.comma}${enumText.e}${enumText.comma}${enumText.r}`)
      .verifyAmountOfFoundElement(this.monacoViewLine, 'Description');
  }

  verifyAmountOfFoundElement(element: string, text: string) {
    cy.get(element).find(`span:contains(${text})`).then(($items) => {
      expect($items.length).to.be.at.least(6)
    })
    return this;
  }

  verifyDetailTableRowCountMatchesSaved(savedCount: number = 0) {
    const rowSelector = `${this.modalTable} .ht_master .htCore tr`;

    cy.get(rowSelector).then($rows => {
      const currentVisibleRows = $rows.length;
      const scrollTimes = Math.ceil(savedCount / currentVisibleRows);

      for (let i = 0; i < scrollTimes; i++) {
        cy.get(rowSelector).last().scrollIntoView();
        cy.wait(100);
      }
      cy.get(`${rowSelector}:last th span.rowHeader`)
        .invoke('text')
        .then((text) => {
          expect(text.trim()).to.eq(savedCount.toString());
        });
    });

    return this;
  }

  verifyAlphabeticallySortedColumn(columnHeader: string, order = 'desc') {
    cy.get('[id^="_lqt_"]')
      .filter((_, table) => {
        const firstHeader = Cypress.$(table).find('th:first').text().trim();
        return firstHeader === 'STATE';
      })
      .first()
      .should('exist')
      .within(() => {
        cy.get(`thead th:contains(${columnHeader})`)
          .invoke('index')
          .then((index) => {
            cy.get(`tbody tr td:nth-child(${index + 1})`)
              .then(($cells) => {
                const actualValues = [...$cells].map(cell => cell.innerText.trim());
                const compareOptions: object = {
                  numeric: true,
                  sensitivity: 'base'
                };

                const sortedValues = [...actualValues].sort((a, b) => {
                  if (order === 'asc') {
                    return a.localeCompare(b, undefined, compareOptions);
                  } else {
                    return b.localeCompare(a, undefined, compareOptions);
                  }
                });
                expect(actualValues).to.be.deep.equal(sortedValues);
              });
          });
      });
    return this;
  }

  verifyNumericallySortedColumn(columnHeader: string, order: string = 'desc') {
    cy.get('[id^="_lqt_"]')
      .filter((_, table) => {
        const firstHeader = Cypress.$(table).find('th:first').text().trim();
        return firstHeader === 'STATE';
      })
      .first()
      .should('exist')
      .within(() => {
        cy.get(`thead th:contains(${columnHeader})`)
          .invoke('index')
          .then((index) => {
            cy.get(`tbody tr td:nth-child(${index + 1})`)
              .then(($cells) => {
                const values = Cypress._.map($cells, (el) => {
                  const text = el.innerText.trim();
                  return (text === 'N/A' || text === '') ? 0 : parseFloat(text.replace(/,/g, ''));
                });

                const isCorrectlySorted = values.every((value, i, arr) =>
                  i === 0 || (order === 'asc' ? arr[i - 1] <= value : arr[i - 1] >= value)
                );
                expect(isCorrectlySorted, `'${columnHeader}' should be sorted by '${order}' order`).to.be.true;
              });
          });
      });
    return this;
  }

  shareReportAndVisitCopiedUrl() {
    return this
      .clickElement(this.shareButton)
      .inputTextField(this.senderNameInput, DataHelper.getRandomSentence())
      .clickElementOnText(this.shareUrlCopyButton, workspaceData.boardSpace.copyToClipboard)
      .verifyElementContainsText(this.copyUrlSuccess, workspaceData.boardSpace.copiedToClipboard)
      .visitCopiedUrl();
  }

  switchChartType() {
    cy.get(this.chartContainer).then(($ele) => {
      if($ele.find(this.chartSlices).length === 0) {
        this.selectDropdown(this.chartTypeSelection, 'Pie')
            .verifyElementVisible(this.chartSlices)
      } else {
        this.selectDropdown(this.chartTypeSelection, 'Line/Bar')
            .verifyElementVisible(this.chartBars)
      }
    });
  }

  setNewReportGeneration (newValue: JSON | any) {
    cy.getEditorValue().then((json) => {
      json = ''
      json = newValue
      cy.setEditorValue(json);
    });
    return this.clickElementOnText(this.generalBtn, 'Apply Changes')
      .verifyElementNotExist(this.progressModal);
  }

  rightClickOnSpecificEnum(x: number, y: number) {
    cy.get(this.monacoViewLines).rightclick(x, y);
    return this;
  }

  visitCopiedUrl() {
    cy.get(this.generatedUrl)
      .invoke('text')
      .then((copiedUrl) => {
        cy.clearCookies();
        cy.clearLocalStorage();
        cy.window().then((win) => {
          win.sessionStorage.clear();
        });
        cy.visit(copiedUrl);
        cy.reload();
      });
    return this;
  }

  verifyDownloadedXlsx(p: { minSize: number, maxSize: number }) {
    cy.get('@downloadedFilePath').then((filePath: unknown) => {
      this.verifyFileDownload(filePath as string, p);
    });
    return this;
  }

  verifyDownloadedJson() {
    cy.get('@downloadedJsonFilePath').then((filePath: unknown) => {
      cy.readFile(filePath as string).should('exist');
    });
    return this;
  }

  verifyDrillDownColumnOnlyShow100Percent() {
    cy.get(this.tableSortHeader).contains("% MIFLAG").scrollIntoView();
    cy.get(this.drillDownLocator).first().should("be.visible");
    cy.get(this.drillDownLocator).each(($el) => {
      cy.wrap($el).should("have.text", "100.00");
    });
    return this;
  }

  verifyFirstDrillDownColumnValueIsBack() {
    this.verifyElementNotExist(this.homeBreadcrumb)
    cy.get(this.tableSortHeader).contains("% MIFLAG").scrollIntoView();
    cy.get(this.drillDownLocator).first().should("be.visible");
    cy.get("@firstDrillDownValue").then((val) => {
      cy.get(this.drillDownLocator).first().should("have.text", val);
    });
    return this;
  }

  verifyBucketDrillContentIndex(index: number) {
    cy.get(this.stratTable)
      .first()
      .find(`${this.bucketRow} ${this.drillDownCell}`)
      .eq(index)
      .invoke('text')
      .then((text) => {
        cy.wrap(text).as('saveBucketDrillContent');
      });
    return this;
  }

  verifyTotalCountVisible(index: number) {
    cy.get(this.stratTable)
      .first()
      .find(`${this.bucketRow} td`)
      .eq(index)
      .invoke('text')
      .then((text) => {
        const actualTotal = parseFloat(text.replace(/,/g, ''));
        cy.wrap(actualTotal).as('actualTotal');
      });
    return this;
  }

  verifyTotalDrillCellVisible(index: number) {
    cy.get('@actualTotal').then((actualTotal) => {
      cy.get(this.stratTable)
        .first()
        .find('.total td')
        .eq(index)
        .should('be.visible')
        .invoke('text')
        .then((totalDrillCell) => {
          const drillCellValue = parseFloat(totalDrillCell.replace(/,/g, ''));
          expect(drillCellValue).to.equal(actualTotal);
        })
    })
    return this;
  }

  verifyAllCellsEqual(selector: string, expectedValue: unknown, isParse: boolean) {
    cy.get(selector).each(($el) => {
      let cellValue = $el.text()
      if (isParse) {
        cellValue = parseFloat(cellValue.replace(/,/g, '').trim()).toString() || "0";
      }
      expect(cellValue.toString()).to.equal(String(expectedValue));
    });
    return this;
  }

  verifyAllCountTotal(isParse: boolean = true) {
    cy.get('@totalNumber').then((totalNumber?) => {
      this.verifyAllCellsEqual(this.countTotalCell, totalNumber, isParse);
    });
    return this;
  }

  verifyMenuContextVisible() {
    cy.get(this.shadowRoot)
      .shadow()
      .find(this.copyExcelItem)
      .should('be.visible');
    return this;
  }

  verifyColumnRemapVisible(selector: string) {
    cy.get(`[aria-label="${selector}: No sort applied, activate to apply an ascending sort"]`)
      .should('exist')
      .scrollIntoView();
    return this;
  }

  verifyColumnHighlightedByName() {
    const expectedStyle = {
      backgroundColor: 'rgba(0, 0, 0, 0)',
      outline: 'rgb(51, 51, 51) none 0px',
    };

    const cleanAndCapitalize = (str: string) => {
      const cleaned = str.replace(/^"|"$/g, '').trim();
      return cleaned.charAt(0).toUpperCase() + cleaned.slice(1).toLowerCase();
    };

    cy.get('.mtk5').then(($els) => {
      const secondRaw = $els.eq(1).text();
      const secondText = secondRaw.replace(/^"|"$/g, '').trim();

      const targetText = `${cleanAndCapitalize(secondText)}`;
      this.log(`Target column header: "${targetText}"`);

      cy.get(this.tableSortHeader).contains(targetText).each(($el) => {
        const headerText = $el.text().trim();
        this.log(`Checking header: "${headerText}"`);
        const el = $el[0];
        const style = getComputedStyle(el);

        expect(style.backgroundColor).to.eq(expectedStyle.backgroundColor);
        expect(style.outline).to.eq(expectedStyle.outline);
      });
    });

    return this;
  }

  verifyTableHighlighted() {
    cy.get(`${this.stratTable} .strat-focused`).should('exist').scrollIntoView();
    return this;
  }

  verifyFileProcessed() {
    return this.verifyElementNotExist(this.notificationModalContent)
      .verifyElementContainsText(this.reportOptionPage.reportOptionsTitle, workspaceData.modal.reportOption);
  }

  verifyReportLoaded() {
    return this.verifyElementNotExist(this.notificationModalContent)
      .verifyElementNotExist(this.progressMessage)
      .verifyElementVisible(this.validationReport);
  }

  waitForDrillDownVisible() {
    return this.verifyElementNotExist(this.progressModal)
      .verifyElementNotExist(this.notificationModalContent)
      .verifyElementNotExist(this.progressModal);
  }

  verifyApiKey(error = false) {
    if(error){
      cy.get(this.apiKeyInput).should('have.class', this.errorAtInput);
    } else {
      cy.get(this.apiKeyInput).should('not.have.class', this.errorAtInput);
    }
    return this;
  }

  verifyHighlightValidationReport() {
    cy.get('.validation-focused').first().should('exist').scrollIntoView();
    return this;
  }

  verifyFileContentSame() {
    cy.fixture('raw.html').then(fileContent => {
    const downloadsFolder = Cypress.config("downloadsFolder")
    const downloadPath = `${downloadsFolder}/raw.html`

    cy.readFile(downloadPath).then(downloadedFileContent => {
      expect(downloadedFileContent).equals(fileContent)
      // or may need deep
      // expect(downloadedFileContent).to.deep.eq(fileContent)
    })
  })
  }
}
