const js = require("@eslint/js");
const globals = require("globals");
const reactHooks = require("eslint-plugin-react-hooks");

module.exports = [
	{
		ignores: ["dist/**", "build/**", ".next/**", "out/**"],
	},
	js.configs.recommended,
	{
		files: ["src/**/*.{js,jsx}"],
		plugins: {
			"react-hooks": reactHooks,
		},
		languageOptions: {
			ecmaVersion: "latest",
			sourceType: "module",
			parserOptions: {
				ecmaFeatures: {
					jsx: true,
				},
			},
			globals: {
				...globals.browser,
				...globals.node,
			},
		},
		rules: {
			"react-hooks/rules-of-hooks": "error",
			"react-hooks/exhaustive-deps": "warn",
			"eqeqeq": ["error", "smart"],
			"no-var": "error",
			"prefer-const": "warn",
			"no-unused-vars": [
				"warn",
				{ argsIgnorePattern: "^_", varsIgnorePattern: "^React$" },
			],
		},
	},
];
