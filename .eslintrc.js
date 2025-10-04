module.exports = {
  extends: ["eslint:recommended", "prettier"],
  parser: "@typescript-eslint/parser",
  plugins: ["@typescript-eslint"],
  env: {
    node: true,
    es2020: true,
  },
  rules: {
    "prefer-const": "error",
    "no-var": "error",
    "no-unused-vars": "warn",
  },
  ignorePatterns: [
    "node_modules/",
    "dist/",
    "build/",
    ".next/",
    "*.config.js",
    "packages/*/dist/",
  ],
};
