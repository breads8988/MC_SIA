# Auto_Demo_Cucumber_TS
 
 "scripts": {
    "test": "cucumber-js --config cucumber.cjs --tags '@smoke00' --format json:report/cucumber-report.json",
    "generate-report": "node generate-html-report.js",
    "test:with-report": "npm run test && npm run generate-report"
  },