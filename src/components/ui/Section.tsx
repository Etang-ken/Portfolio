import type { ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';
import styles from './ui.module.css';

interface Props {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, index, title, children }: Props) {
  const [ref, seen] = useInView<HTMLElement>();
  return (
    <section id={id} ref={ref} aria-labelledby={`${id}-title`} className={`${styles.section} ${seen ? styles.visible : ''}`}>
      <span className={styles.eyebrow} aria-hidden="true">{index} / {id}</span>
      <h2 id={`${id}-title`} className={styles.title}>{title}</h2>
      {children}
    </section>
  );
}
