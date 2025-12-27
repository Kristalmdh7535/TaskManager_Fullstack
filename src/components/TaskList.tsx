import TaskItem from './TaskItem';
import styles from './TaskList.module.css';

interface Task {
  id: number;
  description: string;
  completed: boolean;
}

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  loading: boolean;
}

export default function TaskList({ tasks, onToggle, onDelete, loading }: TaskListProps) {
  if (loading) {
    return <p className={styles.message}>Loading tasks...</p>;
  }

  if (tasks.length === 0) {
    return <p className={styles.message}>No tasks yet. Add one above! 🎯</p>;
  }

  return (
    <ul className={styles.list}>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}