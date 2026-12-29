import js from '@eslint/js'
import tsParser from '@typescript-eslint/parser'
import tsPlugin from '@typescript-eslint/eslint-plugin'
import reactPlugin from 'eslint-plugin-react'
import reactHooksPlugin from 'eslint-plugin-react-hooks'
import jsxA11y from 'eslint-plugin-jsx-a11y'

export default [
  { ignores: ['node_modules', '.next', '*.config.*', 'tailwind.config.ts'] },
  {
    files: ['src/**/*.{ts,tsx}', 'app/**/*.{ts,tsx}', 'proxy.ts'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: { browser: true, es2022: true, React: 'writable', JSX: 'writable' },
      parser: tsParser,
      parserOptions: { ecmaVersion: 'latest', sourceType: 'module', ecmaFeatures: { jsx: true }, project: './tsconfig.json' },
    },
    settings: { react: { version: '19.2' } },
    plugins: {
      '@typescript-eslint': tsPlugin,
      react: reactPlugin,
      'react-hooks': reactHooksPlugin,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...tsPlugin.configs.recommended.rules,
      ...reactPlugin.configs.recommended.rules,
      ...reactHooksPlugin.configs.recommended.rules,
      'react/jsx-no-target-blank': 'off',
      'react/react-in-jsx-scope': 'off',
      'react/jsx-no-comment-textnodes': 'off',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'no-undef': 'off',
    },
  },
  {
    // R3F usa props do Three.js (position, intensity, args...) que não são DOM.
    files: ['src/three/**/*.tsx'],
    rules: { 'react/no-unknown-property': 'off' },
  },
  {
    // STE-DEV §4.5 escopado à fatia P4 de ícones (evita quebrar legado com --max-warnings 0).
    files: ['src/common/icons/**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      complexity: ['error', { max: 15 }],
      'max-lines-per-function': ['warn', { max: 100, skipBlankLines: true, skipComments: true }],
      'max-lines': ['error', { max: 100, skipBlankLines: true, skipComments: true }],
      'no-console': ['warn', { allow: ['warn', 'error', 'info'] }],
      'no-alert': 'error',
      'id-denylist': ['error', 'data', 'info', 'item', 'thing', 'temp', 'tmp', 'doAction', 'handleData', 'processData', 'manageData', 'helper', 'helpers', 'utils'],
      'id-length': ['error', { min: 2, exceptions: ['x', 'y', 'z', '_'] }],
    },
  },
  {
    files: ['src/common/icons/navigationIcons.ts'],
    rules: {
      // 'info' é chave oficial do catálogo Material Symbols migrado (não é variável vaga).
      'id-denylist': ['error', 'data', 'item', 'thing', 'temp', 'tmp', 'doAction', 'handleData', 'processData', 'manageData', 'helper', 'helpers', 'utils'],
    },
  },
  {
    files: ['src/common/icons/index.ts'],
    rules: { 'max-lines': ['error', { max: 15, skipBlankLines: true, skipComments: true }] },
  },
  {
    files: ['src/common/icons/**/*.test.{ts,tsx}'],
    rules: {
      complexity: ['error', { max: 6 }],
      'max-lines': ['error', { max: 120, skipBlankLines: true, skipComments: true }],
      'no-restricted-syntax': [
        'error',
        { selector: 'IfStatement', message: 'R-15: teste linear, sem if.' },
        { selector: 'SwitchStatement', message: 'R-15: teste linear, sem switch.' },
        { selector: 'ForStatement', message: 'R-15: teste linear, sem for.' },
        { selector: 'ForOfStatement', message: 'R-15: teste linear, sem for...of.' },
        { selector: 'ForInStatement', message: 'R-15: teste linear, sem for...in.' },
        { selector: 'WhileStatement', message: 'R-15: teste linear, sem while.' },
        { selector: 'DoWhileStatement', message: 'R-15: teste linear, sem do/while.' },
        { selector: 'TryStatement', message: 'R-15: teste linear, sem try/catch.' },
        { selector: 'ConditionalExpression', message: 'R-15: teste linear, sem operador ternário.' },
      ],
    },
  },
  {
    ...jsxA11y.flatConfigs.recommended,
    files: ['src/common/icons/**/*.tsx'],
  },
  {
    // Limites R-03 e segurança aplicados aos arquivos tocados e novos da spec de tema global.
    files: [
      'app/**/*.{ts,tsx}',
      'proxy.ts',
      'src/common/*.{ts,tsx}',
      'src/home/**/*.{ts,tsx}',
      'src/omni-saude/**/*.{ts,tsx}',
      'src/hooks/**/*.{ts,tsx}',
      'src/lib/**/*.{ts,tsx}',
      'src/mdx/**/*.{ts,tsx}',
      'src/themeColors.ts',
      'src/data/metodologiaPage.ts',
      'src/data/privacySections.ts',
      'src/data/codeComparisonData.ts',
    ],
    ignores: ['**/*.test.{ts,tsx}', 'src/omni-saude/lib/omniSaudeLeadRepository.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      complexity: ['error', { max: 15 }],
      'max-lines': ['error', { max: 100, skipBlankLines: true, skipComments: true }],
      'no-alert': 'error',
    },
  },
  {
    // STE-DEV §4.5 completo nos arquivos novos da spec de tema global.
    files: [
      'src/lib/themeInitScript.ts',
      'src/hooks/useThemeMode.ts',
      'src/common/ThemeToggle.tsx',
      'src/common/footerStyles.ts',
      'src/themeColors.ts',
      'src/data/metodologiaPage.ts',
      'src/common/ArticleIndexCard.tsx',
      'src/mdx/ArticlePageHeader.tsx',
      'src/common/CompanyRegistrySidebar.tsx',
      'src/common/ContactChannelsCards.tsx',
      'src/data/privacySections.ts',
      'src/omni-saude/components/FeatureMedia.tsx',
      'src/omni-saude/hooks/useDemoLeadForm.ts',
      'src/omni-saude/sections/DemoField.tsx',
      'src/data/codeComparisonData.ts',
      'src/common/MetodologiaHeroVideo.tsx',
      'src/hooks/useIsDarkTheme.ts',
      'src/omni-saude/components/EditorialPhotoFrame.tsx',
      'src/omni-saude/sections/EditorialHighlightSection.tsx',
      'src/omni-saude/sections/DemoNextSteps.tsx',
      'src/omni-saude/sections/ProductScreenSwitcher.tsx',
      'src/omni-saude/sections/LabsIntegrationShowcase.tsx',
      'src/omni-saude/sections/AppScreensCarousel.tsx',
      'src/omni-saude/data/product-screens.ts',
      'src/omni-saude/data/editorial-photos.ts',
    ],
    rules: {
      'max-lines-per-function': ['warn', { max: 100, skipBlankLines: true, skipComments: true }],
      'no-console': ['warn', { allow: ['warn', 'error', 'info'] }],
      'id-denylist': ['error', 'data', 'info', 'item', 'thing', 'temp', 'tmp', 'doAction', 'handleData', 'processData', 'manageData', 'helper', 'helpers', 'utils'],
      'id-length': ['error', { min: 2, exceptions: ['x', 'y', 'z', '_'] }],
    },
  },
  {
    files: [
      'src/hooks/useThemeMode.test.tsx',
      'src/common/ThemeToggle.test.tsx',
      'src/omni-saude/sections/ProductScreenSwitcher.test.tsx',
      'src/omni-saude/sections/LabsIntegrationShowcase.test.tsx',
      'src/omni-saude/sections/AppScreensCarousel.test.tsx',
    ],
    rules: {
      complexity: ['error', { max: 6 }],
      'max-lines': ['error', { max: 120, skipBlankLines: true, skipComments: true }],
      'no-restricted-syntax': [
        'error',
        { selector: 'IfStatement', message: 'R-15: teste linear, sem if.' },
        { selector: 'SwitchStatement', message: 'R-15: teste linear, sem switch.' },
        { selector: 'ForStatement', message: 'R-15: teste linear, sem for.' },
        { selector: 'ForOfStatement', message: 'R-15: teste linear, sem for...of.' },
        { selector: 'ForInStatement', message: 'R-15: teste linear, sem for...in.' },
        { selector: 'WhileStatement', message: 'R-15: teste linear, sem while.' },
        { selector: 'DoWhileStatement', message: 'R-15: teste linear, sem do/while.' },
        { selector: 'TryStatement', message: 'R-15: teste linear, sem try/catch.' },
        { selector: 'ConditionalExpression', message: 'R-15: teste linear, sem operador ternário.' },
      ],
    },
  },
  {
    ...jsxA11y.flatConfigs.recommended,
    files: [
      'src/common/ThemeToggle.tsx',
      'src/common/ArticleIndexCard.tsx',
      'src/mdx/ArticlePageHeader.tsx',
      'src/common/CompanyRegistrySidebar.tsx',
      'src/common/ContactChannelsCards.tsx',
      'src/omni-saude/components/FeatureMedia.tsx',
      'src/omni-saude/sections/DemoField.tsx',
      'src/common/MetodologiaHeroVideo.tsx',
      'src/omni-saude/components/EditorialPhotoFrame.tsx',
      'src/omni-saude/sections/EditorialHighlightSection.tsx',
      'src/omni-saude/sections/DemoNextSteps.tsx',
      'src/omni-saude/sections/ProductScreenSwitcher.tsx',
      'src/omni-saude/sections/LabsIntegrationShowcase.tsx',
      'src/omni-saude/sections/AppScreensCarousel.tsx',
    ],
  },
]
