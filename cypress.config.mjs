import { defineConfig } from "cypress";
import cypressFailFast from "cypress-fail-fast/plugin";
import clipboardy from "clipboardy";
import * as fs from 'fs';
import * as xlsx from 'xlsx';

export default defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      cypressFailFast(on, config);
      on('before:browser:launch', (browser, launchOptions) => {
        if (browser.name === 'chrome') {
          launchOptions.args.push('--enable-features=SharedArrayBuffer');
        }
        return launchOptions;
      });

      on('task', {
        copyToClipboard: (text) => {
          clipboardy.writeSync(text)
          return null;
        },
        pasteFromClipboard: () => {
          return clipboardy.readSync();
        },
        deleteFile(filePath) {
          if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
            return null; // return null to indicate successful deletion
          } else {
            throw new Error(`deleteFile: file not found [${filePath}]`);
          }
        },
        readXl({file, sheet}) {
          const buf = fs.readFileSync(file);
          console.log(buf)
          const workbook = xlsx.read(buf, {type:'buffer'})
          const rows = xlsx.utils.sheet_to_json(workbook.Sheets[sheet])
          return rows
        },
      });
    },
    baseUrl: "http://127.0.0.1:5173",
    specPattern: "cypress/tests/**/*.cy.{js,ts}",
    supportFile: "cypress/support/e2e.ts",
    defaultBrowser: "chrome",
    defaultCommandTimeout: 10000,
    execTimeout: 10000,
    taskTimeout: 10000,
    pageLoadTimeout: 10000,
    requestTimeout: 2000,
    responseTimeout: 5000,
    env: {
      DISABLE_EMBED_SDK_WORKER: false,
      CI: process.env.CI,
      ENVIRONMENT: process.env.PROD === '1' ? 'prod' : 'dev',
    },
  },
  experimentalMemoryManagement: true,
});
