import typescript, { disableTypeCheckedRules } from './typescript.js';
import eslint from './eslint.js';
import mpl2 from './mpl2.js';
import node from './node.js';
import react from './react.js';
import stylistic from '@stylistic/eslint-plugin';
import testing from './testing.js';

export const configs = {
	recommended: [
		{ linterOptions: { reportUnusedDisableDirectives: true } },
		...eslint,
		...typescript,
		...testing,
	],
	node,
	react,
	license: {
		'MPL-2.0': mpl2,
	},
};

/**
 * Formatting rules powered by `@stylistic/eslint-plugin`.
 *
 * @param {object} [overrides]
 * @param {Parameters<typeof stylistic.configs.customize>[0]} [overrides.customize]
 *   Options merged over the defaults passed to `stylistic.configs.customize()`.
 * @param {Record<string, unknown>} [overrides.rules]
 *   Rule configurations merged over the preset's own rules (and therefore over anything set by `customize`).
 */
export const withStyles = ({ customize = {}, rules = {} } = {}) => [
	stylistic.configs['disable-legacy'],
	stylistic.configs.customize({
		indent: 'tab',
		quotes: 'single',
		semi: true,
		jsx: true,
		commaDangle: 'always-multiline',
		quoteProps: 'always',
		arrowParens: true,
		braceStyle: '1tbs',
		...customize,
	}),
	{
		rules: {
			'@stylistic/generator-star-spacing': ['error', 'after'],
			'@stylistic/linebreak-style': ['error', 'unix'],
			'@stylistic/max-len': ['error', {
				code: 120,
				ignoreComments: true,
				ignoreUrls: true,
				ignoreStrings: true,
				ignoreTemplateLiterals: true,
				ignoreRegExpLiterals: true,
			}],
			'@stylistic/quote-props': ['error', 'consistent-as-needed'],
			...rules,
		},
	},
];

export { disableTypeCheckedRules };

export default { configs, disableTypeCheckedRules, withStyles };
