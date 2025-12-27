import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>My Task Manager</h1>
      <p className={styles.subtitle}>Stay organized and productive</p>
    </header>
  );
}