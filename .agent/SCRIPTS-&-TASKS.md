# Automation & Scripts Manifest (v.1.0)

## 1. Философия «Zero Tolerance»
Ни один коммит или пуш не проходит, если автоматика выдала хотя бы одно предупреждение.
- **No Linter Errors**: Мы не игнорируем ошибки ESLint.
- **Strict TypeScript**: Использование `// @ts-ignore` запрещено.

## 2. Конвейер проверок (The Pipeline)
Цепочка команд, гарантирующая стабильность:

1.  **Static Analysis**: Проверка синтаксиса и типов.
2.  **Logic Check**: Запуск Unit и Integration тестов.
3.  **Production Readiness**: Пробная сборка (`vite build`) для проверки минификации.

![Continuous Integration Workflow](file:///C:/Users/User/.gemini/antigravity/brain/141d2d27-7b46-40db-87b2-6a96b3b72ce2/uploaded_media_1769689318876.png)
*Схема непрерывной интеграции и обратной связи.*
![Shutterstok](licensed-image.jpg)

## 3. Настройка `package.json`
Эталонный блок `scripts` для инициализации модулей:

```json
{
  "scripts": {
    "lint": "eslint . --ext .ts,.tsx --fix",
    "type-check": "tsc --noEmit",
    "test": "vitest run",
    "test:ui": "vitest --ui",
    "build:check": "vite build",
    "check-all": "npm run lint && npm run type-check && npm run test && npm run build:check"
  }
}
```

## 4. Git Hooks (Husky + lint-staged)
Автоматизация проверок для исключения человеческого фактора:

- **Pre-commit**: Запускает `lint-staged` (только измененные файлы).
- **Pre-push**: Запускает `npm run check-all`. Блокирует пуш при падении любого этапа.

> [!IMPORTANT]
> **Инструкция для Antigravity**: При создании нового компонента агент **обязан** запустить `npm run type-check`. При конфликтах типов с `entities` — предлагать исправление архитектуры, а не обход ошибки.

## 5. Task Runner (VS Code Integration)
Быстрый запуск здоровья проекта через `.vscode/tasks.json`:

```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Antigravity: Full Health Check",
      "type": "npm",
      "script": "check-all",
      "problemMatcher": [],
      "group": {
        "kind": "test",
        "isDefault": true
      }
    }
  ]
}
```
