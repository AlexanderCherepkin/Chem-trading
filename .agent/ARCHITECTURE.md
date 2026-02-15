# Data & AI Manifest (v.1.0)

## 1. Data Flow
Система работает по замкнутому циклу: **Сбор → Анализ → Действие**.

```mermaid
graph TD
    A[Input Layer: shared/api] -->|Weights, Calories, Steps| B[Entities]
    B -->|Context| C[Logic Layer: The Brain]
    D[biometric_constants] -->|Reference| C
    C -->|Gemini AI| E[Output Layer: features/widgets]
    E -->|UI Action| F[User Actions]
```

- **Input Layer**: Данные из `shared/api` поступают в `entities`.
- **Logic Layer (The Brain)**: Агент **Antigravity** (Gemini) получает контекст из `entities` и сопоставляет его с `biometric_constants`.
- **Output Layer**: Результат отображается через `features` (например, кнопка «Скорректировать план») в `widgets`.

## 2. Core Entities
Основные модели данных для генерации кода:

| Сущность | Ключевые поля | Описание |
| :--- | :--- | :--- |
| **User** | `id`, `name`, `age`, `height`, `target_weight` | Биометрические константы Александра. |
| **Workout** | `id`, `type`, `duration`, `intensity`, `calories_burned` | Данные о физической активности. |
| **Meal** | `id`, `timestamp`, `calories`, `macros {p, f, c}` | Лог питания (JSON-структура). |
| **Metric** | `id`, `date`, `weight`, `body_fat_pct` | Ежедневные замеры прогресса. |

## 3. Google Gemini Integration

### System Prompt Context
Каждый запрос к API включает заголовок контекста:

```json
{
  "user_context": {
    "name": "Aleksandr",
    "base_age": 50,
    "base_height": 182,
    "goal": "Weight Loss/Maintenance"
  }
}
```

### JSON Response Schema (Strict)
Стриктная типизация ответа для стабильности фронтенда:

```typescript
interface AIResponse<T> {
  action: 'display' | 'update' | 'suggest';
  payload: T;
  message: string; // Мотивационное сообщение в стиле Antigravity
}
```

## 4. Database Schema
Реляционная логика (Local Storage / DB):

- `Users (1) —— (N) Logs (Workouts/Meals)`
- `Users (1) —— (N) Metrics`

> [!IMPORTANT]
> Любое изменение в `entities` должно быть отражено в типах TypeScript. Агент Antigravity обязан проверять совместимость типов при создании новых фич.

## 5. Technology Stack
- **Frontend**: React 18+ (Vite)
- **State**: Redux Toolkit / Zustand
- **Styles**: Tailwind CSS
  - *Dark Theme*: `#0D1117`
  - *Accent*: `#39FF14` (Neon Green)
- **API**: Axios + React Query
