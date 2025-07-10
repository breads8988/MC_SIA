// cucumber.config.js
module.exports = {
  default: {
    require: [
      './src/**/*.ts',
    ],
    "requireModule": [
      "ts-node/register"
    ],
    format: [
      'json:report/cucumber-report.json',
      '@cucumber/pretty-formatter'
    ],
    "publishQuiet": false,
    paths: ['src/features/**/*.feature'],
    tags: '',
    parallel: 1,
    "publishQuiet": false,
  },
};