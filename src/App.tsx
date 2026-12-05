import { Counter } from './components/Counter';
import { TaskForm } from './components/TaskForm';
import { TaskTable } from './components/TaskTable';
import { Stats } from './components/Stats';
import { Timer } from './components/Timer';
import { useTasks } from './hooks/useTasks';
import { useOnlineStatus } from './hooks/useOnlineStatus';

export default function App() {
  const { tasks, add, toggle, remove, clearDone, stats } = useTasks();
  const online = useOnlineStatus();

  return (
    <main style={{ maxWidth: '44rem', margin: '0 auto', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Менеджер завдань</h1>
      <p>Мережа: {online ? 'є' : 'немає'}</p>
      <Timer />
      <Counter />
      <hr />
      <TaskForm onAdd={add} />
      <Stats total={stats.total} done={stats.done} left={stats.left} />
      {stats.done > 0 && (
        <p>
          <button onClick={clearDone}>Очистити виконані</button>
        </p>
      )}
      <TaskTable tasks={tasks} onToggle={toggle} onRemove={remove} />
    </main>
  );
}