# Project Presets (v.1.0)

## 1. Prettier (`.prettierrc`)
**Цель**: Автоматическое выравнивание кода и сортировка Tailwind-классов.

```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false,
  "plugins": ["prettier-plugin-tailwindcss"],
  "tailwindConfig": "./tailwind.config.js"
}
```

## 2. ESLint (`.eslintrc.json`)
**Цель**: Поиск логических ошибок, соблюдение правил React Hooks и типизации.

```json
{
  "env": { "browser": true, "es2021": true, "node": true },
  "extends": [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
    "plugin:jsx-a11y/recommended",
    "prettier"
  ],
  "parser": "@typescript-eslint/parser",
  "parserOptions": {
    "ecmaFeatures": { "jsx": true },
    "ecmaVersion": "latest",
    "sourceType": "module"
  },
  "plugins": ["react", "@typescript-eslint", "jsx-a11y"],
  "rules": {
    "react/react-in-jsx-scope": "off",
    "react/prop-types": "off",
    "@typescript-eslint/no-unused-vars": ["error", { "argsIgnorePattern": "^_" }],
    "no-console": ["warn", { "allow": ["warn", "error"] }]
  },
  "settings": {
    "react": { "version": "detect" }
  }
}
```

## 3. Tailwind Config (`tailwind.config.ts`)
**Цель**: Внедрение "фирменной" палитры (Neon Green) на системном уровне.

```typescript
import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx}', './index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#0D1117',
        accent: {
          neon: '#39FF14',
          neonHover: '#32e612',
        },
        error: '#FF3131',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography')
  ],
};

export default config;
```

## Как это повышает технологичность

- **Сортировка Tailwind**: Классы в верстке всегда идут в одном порядке (сначала размеры, потом цвета). Это делает код невероятно читаемым.
- **Strict TS**: ESLint блокирует использование `any`, обеспечивая надежность кода согласно `RULES.md`.
- **Дизайн-токены**: Цвет `accent-neon` зашит в конфиг. Использование `bg-accent-neon` позволяет менять брендинг всего приложения в одном файле за секунды.
