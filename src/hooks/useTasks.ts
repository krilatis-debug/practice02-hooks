import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Task } from '../types';

const STORAGE_KEY = 'practice02.tasks';

function load(): Task[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      /* ігноруємо помилку квоти або приватного режиму */
    }
  }, [tasks]);

  const add = useCallback((title: string) => {
    setTasks(prev => [
      ...prev,
      { id: crypto.randomUUID(), title, done: false, createdAt: Date.now() },
    ]);
  }, []);

  const toggle = useCallback((id: string) => {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  }, []);

  const remove = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const clearDone = useCallback(() => {
    setTasks(prev => prev.filter(t => !t.done));
  }, []);

  const stats = useMemo(() => {
    const done = tasks.filter(t => t.done).length;
    return { total: tasks.length, done, left: tasks.length - done };
  }, [tasks]);

  return { tasks, add, toggle, remove, clearDone, stats };
}