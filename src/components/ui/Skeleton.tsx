import styles from './ui.module.css';

export function Skeleton({ lines = 4 }: { lines?: number }) {
  return (
    <div className={styles.skeleton} role="status" aria-label="Loading">
      {Array.from({ length: lines }, (_, i) => (
        <div key={i} className={styles.line} style={{ width: `${100 - (i % 3) * 15}%` }} />
      ))}
    </div>
  );
}
