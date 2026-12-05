# Практична робота 2. Керування станом застосунку за допомогою хуків

Менеджер завдань на React + TypeScript (Vite), що демонструє:
- роботу `useState` та функційну форму оновлення стану (`Counter`);
- піднесення стану до батьківського компонента (`TaskForm`, `TaskTable`, `Stats`);
- синхронізацію стану з `localStorage` через `useEffect` із лінивою ініціалізацією та `try/catch`;
- очищення побічних ефектів (`Timer` та підписки `online`/`offline` у `useOnlineStatus`);
- винесення бізнес-логіки у власний хук `useTasks`.

## Запуск

```bash
npm install
npm run dev