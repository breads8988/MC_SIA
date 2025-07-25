const reporter = require("multiple-cucumber-html-reporter");

reporter.generate({
    jsonDir: "report",
    reportPath: "report/html",
    reportName: "Playwright-Cucumber Report",
    pageTitle: "Test Execution Report",
    metadata: {
        browser: {
            name: process.env.BROWSER || "unknown",
            version: "latest",
        },
        device: "Local or CI",
        platform: {
            name: process.platform,
            version: process.version,
        },
    },
    displayDuration: true,
    openReportInBrowser: false,
});
