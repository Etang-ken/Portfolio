import styles from './ui.module.css';

export function TagList({ tags }: { tags: string[] }) {
  return (
    <ul className={styles.tags} aria-label="Technologies">
      {tags.map((t) => (
        <li key={t} className={styles.tag}>{t}</li>
      ))}
    </ul>
  );
}
