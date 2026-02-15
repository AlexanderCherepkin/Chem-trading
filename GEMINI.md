# GEMINI.MD — Инструкции по проекту Gemini CLI

## 🚀 Обзор проекта
**Gemini CLI** — это ИИ-агент с открытым исходным кодом для терминала.

- **Цель:** Интерфейс для моделей Gemini с поддержкой MCP, автоматизации и генерации кода.
- **Архитектура:** Монорепозиторий (npm workspaces).

## 🛠 Технологический стек
- **Runtime:** Node.js >= 20.0.0 (рекомендуется ~20.19.0).
- **Язык:** TypeScript.
- **UI:** React + Ink (для рендеринга в CLI).
- **Сборка:** esbuild, npm workspaces.
- **Качество:** Vitest, ESLint, Prettier.

## 🏗 Структура проекта
При создании новых функций или исправлении багов следуй этой структуре:
- `packages/cli`: Терминальный UI и обработка ввода.
- `packages/core`: Основная логика, API, создание промптов.
- `packages/core/src/tools/`: Встроенные инструменты (FS, Shell, Web).
- `packages/a2a-server`: Экспериментальный сервер Agent-to-Agent.
- `packages/vscode-ide-companion`: Расширение для VS Code.

## 💻 Команды для разработки
| Действие | Команда |
| :--- | :--- |
| **Установка** | `npm install` |
| **Полная сборка** | `npm run build:all` |
| **Запуск (Dev)** | `npm run start` |
| **Отладка** | `npm run debug` |
| **Предварительная проверка** | `npm run preflight` (Выполняй перед PR) |
| **Очистка** | `npm run clean` |

## 🧪 Правила тестирования
Для тестов используем **Vitest**.
- **Запуск всех тестов:** `npm run test`
- **E2E тесты:** `npm run test:e2e`
- **Тест конкретного пакета:** `npm test -w <pkg_name> -- <path_to_test>`

> [!IMPORTANT]
> ### Важное правило по Env-переменным
> **Никогда не меняй `process.env` напрямую в тестах.**
> - Используй `vi.stubEnv('NAME', 'value')` в `beforeEach`.
> - Сброс: `vi.unstubAllEnvs()` в `afterEach`.
> - Обнуление: `vi.stubEnv('NAME', '')`.

## 📜 Конвенции и стандарты
- **Коммиты:** Строго по стандарту **Conventional Commits**.
- **PR:** Маленькие, сфокусированные, привязанные к Issue.
- **Импорты:** Используй конкретные импорты. Избегай относительного импорта между пакетами (используй имена воркспейсов).
- **Документация:**
    - Всегда используй навык `docs-writer` при работе с файлами в `docs/`.
    - Если код меняет логику — обнови соответствующий файл в `docs/`.

## 🚫 Запреты
- **Не изменяй** `process.env` в тестах вручную.
- **Не делай** кросс-пакетные относительные импорты.
- **Не отправляй** код без прохождения `npm run preflight`.

## 🔌 Интеграция и инструменты (MCP)
- **Context7:** Всегда используй `context7`, когда требуется генерация кода, настройка, шаги конфигурации или документация библиотек/API.
- **Автоматизация:** Используй инструменты Context7 MCP для разрешения ID библиотек и получения документации автоматически, не дожидаясь явного запроса от пользователя.


**Примеры тестирования (Vitest)**
- **Работа с переменными окружения (Environment Variables)**
- **Использование vi.stubEnv гарантирует процесс**

```TypeScript


import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { getConfiguration } from './config-loader';

describe('Config Loader', () => {
  beforeEach(() => {
    // Устанавливаем базовое значение для всех тестов в этом блоке
    vi.stubEnv('GEMINI_API_KEY', 'default-test-key');
  });

  afterEach(() => {
    // Очищаем все заглушки после каждого теста (обязательно!)
    vi.unstubAllEnvs();
  });

  it('должен корректно считывать API ключ', () => {
    const config = getConfiguration();
    expect(config.apiKey).toBe('default-test-key');
  });

  it('должен обрабатывать отсутствие ключа (пустую строку)', () => {
    // Переопределяем значение только для этого теста
    vi.stubEnv('GEMINI_API_KEY', '');
    
    const config = getConfiguration();
    expect(config.apiKey).toBe('');
  });

  it('должен работать с экспериментальными флагами', () => {
    vi.stubEnv('ENABLE_EXPERIMENTAL_MCP', 'true');
    
    const config = getConfiguration();
    expect(config.isMcpEnabled).toBe(true);
  });
});
```