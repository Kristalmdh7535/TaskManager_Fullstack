import styles from './TaskItem.module.css';

interface Task {
  id: number;
  description: string;
  completed: boolean;
}

interface TaskItemProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <li className={styles.item}>
      <div className={styles.content}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className={styles.checkbox}
        />
        <span className={`${styles.description} ${task.completed ? styles.completed : ''}`}>
          {task.description}
        </span>
      </div>
      <button onClick={() => onDelete(task.id)} className={styles.deleteBtn}>
        Delete
      </button>
    </li>
  );
}