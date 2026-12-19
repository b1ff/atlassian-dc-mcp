// Published as ES modules only, so Jest has to compile them to CommonJS like our own sources.
const esmOnlyPackages = ['@inquirer', 'fast-string-width', 'fast-string-truncated-width', 'fast-wrap-ansi'];

export default {
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
    '^@atlassian-dc-mcp/common$': '<rootDir>/../common/src/index.ts',
  },
  transform: {
    '^.+\\.[jt]s$': ['@swc/jest', {
      jsc: {
        parser: { syntax: 'typescript' },
        target: 'es2022',
      },
      module: { type: 'commonjs' },
    }],
  },
  transformIgnorePatterns: [`/node_modules/(?!(${esmOnlyPackages.join('|')})/)`],
  testEnvironment: 'node',
  watchman: false,
  testMatch: ['**/__tests__/**/*.test.ts'],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts',
    '!src/**/index.ts',
  ],
};
