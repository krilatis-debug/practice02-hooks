import type { Task } from '../types';

interface TaskTableProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

export function TaskTable({ tasks, onToggle, onRemove }: TaskTableProps) {
  if (tasks.length === 0) return <p role="status">Завдань ще немає</p>;
  return (
    <table>
      <thead>
        <tr>
          <th>Виконано</th>
          <th>Завдання</th>
          <th>Створено</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {tasks.map(task => (
          <tr key={task.id}>
            <td>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => onToggle(task.id)}
                aria-label={`Виконано: ${task.title}`}
              />
            </td>
            <td style={{ textDecoration: task.done ? 'line-through' : 'none' }}>{task.title}</td>
            <td>{new Date(task.createdAt).toLocaleString('uk-UA')}</td>
            <td>
              <button onClick={() => onRemove(task.id)}>Видалити</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}