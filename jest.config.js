module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/src/tests/**/*.test.js'],
  verbose: true,
  collectCoverage: true,
  coverageDirectory: 'output/coverage',
  coverageReporters: ['text', 'text-summary'],
};
