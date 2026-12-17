import defaultConfig from "@neetohq/neeto-commons-frontend/configs/nanos/eslint/index.mjs";

export default [
  ...defaultConfig,
  {
    ignores: [
      "src/tests/*/syntax-errors/*.js",
      "src/tests/*/no-changes/*.js",
      "src/tests/*/transformations/**/*.js",
    ],
  },
  {
    rules: {
      "@neetohq/neeto/file-name-and-export-name-standards": "off",
    },
  },
];
