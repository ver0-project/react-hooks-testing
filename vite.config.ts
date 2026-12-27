import javascript from '@ver0/oxlint-config/javascript.js';
import node from '@ver0/oxlint-config/node.js';
import react from '@ver0/oxlint-config/react.js';
import typescript from '@ver0/oxlint-config/typescript.js';
import vitest from '@ver0/oxlint-config/vitest.js';
import {defineConfig} from 'vite-plus';
import type {OxlintConfig} from 'vite-plus/lint';

// Composed via extends after the presets so these overrides apply last.
const repoOverrides: OxlintConfig = {
	rules: {
		// The parameters carry React types and the props of the tested hook, which
		// are mutable -- readonly wrappers would misdescribe the public API.
		'typescript/prefer-readonly-parameter-types': 'off',
		// `act` accepts only async callbacks, and a callback that renders or sets
		// state has nothing to await.
		'typescript/require-await': 'off',
	},
};

export default defineConfig({
	test: {
		dir: './src',
		setupFiles: ['./src/tests/setup/react-hooks.test.ts'],
		passWithNoTests: true,
		projects: [
			{
				extends: true,
				test: {
					name: 'DOM',
					include: ['**/*.dom.test.ts'],
					environment: 'jsdom',
				},
			},
			{
				extends: true,
				test: {
					name: 'SSR',
					include: ['**/*.ssr.test.ts'],
					environment: 'node',
				},
			},
		],
	},
	pack: {
		entry: 'src/index.ts',
		fixedExtension: false,
		dts: true,
	},
	lint: {
		options: {typeCheck: true},
		extends: [javascript, typescript, react, node, vitest, repoOverrides],
	},
	fmt: {
		useTabs: true,
		tabWidth: 2,
		printWidth: 120,
		endOfLine: 'lf',
		trailingComma: 'all',
		semi: true,
		singleQuote: true,
		jsxSingleQuote: true,
		bracketSameLine: true,
		bracketSpacing: false,
		arrowParens: 'always',
		proseWrap: 'always',
	},
});
