import styles from './TaskInput.module.css';

interface TaskInputProps {
  newTask: string;
  setNewTask: (value: string) => void;
  addTask: () => void;
}

export default function TaskInput({ newTask, setNewTask, addTask }: TaskInputProps) {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') addTask();
  };

  return (
    <div className={styles.container}>
      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="What needs to be done?"
        className={styles.input}
      />
      <button onClick={addTask} className={styles.button}>
        Add Task
      </button>
    </div>
  );
}