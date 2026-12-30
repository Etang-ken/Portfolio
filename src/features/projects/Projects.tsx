import { useState } from 'react';
import { MdArrowOutward } from 'react-icons/md';
import { DataBoundary } from '@/components/ui/DataBoundary';
import { Section } from '@/components/ui/Section';
import { TagList } from '@/components/ui/Tag';
import { useGetProjectsQuery } from '@/services/api';
import type { Project } from '@/services/schemas';
import styles from './Projects.module.css';

function Card({ p }: { p: Project }) {
  return (
    <li className={styles.card}>
      <p className={styles.kind}>{p.kind === 'professional' ? 'Professional work' : 'Open source'} · {p.category}</p>
      <h3>
        {p.link ? (
          <a href={p.link} target="_blank" rel="noreferrer noopener" className={styles.link}>
            {p.title} <MdArrowOutward aria-hidden="true" className={styles.arrow} />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          p.title
        )}
      </h3>
      <p className={styles.summary}>{p.summary}</p>
      {p.note && <p className={styles.note}>{p.note}</p>}
      <TagList tags={p.tags} />
    </li>
  );
}

export default function Projects() {
  const query = useGetProjectsQuery();
  const [category, setCategory] = useState('All');
  return (
    <Section id="projects" index="05" title="Selected work">
      <DataBoundary query={query} isEmpty={(d) => d.length === 0} skeletonLines={6}>
        {(projects) => {
          const categories = ['All', ...new Set(projects.map((p) => p.category))];
          const shown = projects.filter((p) => category === 'All' || p.category === category);
          return (
            <>
              <div className={styles.filters} role="group" aria-label="Filter projects by category">
                {categories.map((c) => (
                  <button key={c} type="button" aria-pressed={c === category} className={styles.chip} onClick={() => setCategory(c)}>
                    {c}
                  </button>
                ))}
              </div>
              <ul className={styles.grid}>
                {shown.map((p) => (
                  <Card key={p.id} p={p} />
                ))}
              </ul>
              <p className={styles.disclaimer}>Professional projects are under NDA, so source and demos are private. Happy to walk through them on a call.</p>
            </>
          );
        }}
      </DataBoundary>
    </Section>
  );
}
