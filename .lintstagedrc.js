module.exports = {
  // TypeScript and JavaScript files
  "*.{ts,tsx,js,jsx}": ["eslint --fix", "prettier --write"],

  // JSON files
  "*.json": ["prettier --write"],

  // Markdown files
  "*.md": ["prettier --write"],

  // CSS and other style files
  "*.{css,scss,sass,less}": ["prettier --write"],

  // YAML files
  "*.{yml,yaml}": ["prettier --write"],
};
