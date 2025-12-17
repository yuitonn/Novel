module.exports = {
  extends: [
    'next/core-web-vitals', 
    'plugin:@typescript-eslint/recommended', 
    'prettier'
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true,
    },
  },
  plugins: [
    '@typescript-eslint',
    'react',
    'react-hooks',
  ],
  rules: {
    // TypeScript rules (MANDATORY)
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    '@typescript-eslint/no-explicit-any': 'error',
    '@typescript-eslint/prefer-const': 'error',
    '@typescript-eslint/no-var-requires': 'error',
    
    // React rules (MANDATORY)
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
    'react/jsx-uses-react': 'off', // Not needed with new JSX transform
    'react/react-in-jsx-scope': 'off', // Not needed with new JSX transform
    'react/prop-types': 'off', // Using TypeScript instead
    'react/display-name': 'off',
    
    // General code quality (MANDATORY)
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    'no-debugger': 'error',
    'no-alert': 'error',
    'prefer-const': 'error',
    'no-var': 'error',
    
    // Import rules (MANDATORY)
    'no-restricted-imports': [
      'error',
      {
        patterns: [
          {
            group: ['../../../*'],
            message: 'Use absolute imports (@/) instead of deep relative imports'
          }
        ]
      }
    ],
    
    // Novel-specific rules
    'no-restricted-syntax': [
      'error',
      {
        selector: "JSXElement[openingElement.name.name='img']",
        message: 'Use Next.js Image component or ImageWithFallback instead of <img>'
      }
    ],
    
    // Performance rules
    'react/jsx-no-bind': [
      'warn',
      {
        allowArrowFunctions: true,
        allowBind: false,
        ignoreRefs: true
      }
    ],
    
    // Accessibility rules (RECOMMENDED)
    'jsx-a11y/alt-text': 'warn',
    'jsx-a11y/anchor-is-valid': 'warn',
    'jsx-a11y/click-events-have-key-events': 'warn',
    'jsx-a11y/no-static-element-interactions': 'warn',
  },
  
  // Environment-specific rules
  overrides: [
    {
      files: ['**/*.test.{ts,tsx}', '**/*.spec.{ts,tsx}'],
      env: {
        jest: true,
      },
      rules: {
        '@typescript-eslint/no-explicit-any': 'off', // Allow any in tests
      },
    },
    {
      files: ['vite.config.ts', '*.config.{js,ts}'],
      rules: {
        '@typescript-eslint/no-var-requires': 'off', // Allow require in config files
      },
    },
  ],
  
  settings: {
    react: {
      version: 'detect',
    },
    'import/resolver': {
      typescript: {
        project: './tsconfig.json',
      },
      alias: {
        map: [['@', './src']],
        extensions: ['.ts', '.tsx', '.js', '.jsx'],
      },
    },
  },
  
  env: {
    browser: true,
    es2022: true,
    node: true,
  },
  
  ignorePatterns: [
    'node_modules/',
    'build/',
    'dist/',
    '.next/',
    'coverage/',
    '*.config.js',
    '.eslintrc.js',
  ],
};