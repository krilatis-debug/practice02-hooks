import { useState, type FormEvent } from 'react';

interface TaskFormProps {
  onAdd: (title: string) => void;
}

export function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setTitle('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="new-task">Нове завдання</label>{' '}
      <input id="new-task" value={title} onChange={e => setTitle(e.target.value)} />{' '}
      <button type="submit" disabled={!title.trim()}>Додати</button>
    </form>
  );
}