import { DataBoundary } from '@/components/ui/DataBoundary';
import { Section } from '@/components/ui/Section';
import { useGetProfileQuery, useGetStatsQuery } from '@/services/api';
import type { Profile } from '@/services/schemas';
import styles from './About.module.css';

function JsonCard({ p }: { p: Profile }) {
  const rows: [string, string][] = [
    ['name', JSON.stringify(p.name)],
    ['role', JSON.stringify(p.role)],
    ['location', JSON.stringify(p.location)],
    ['languages', JSON.stringify(p.languages)],
    ['focus', JSON.stringify(['AI integrations', 'APIs', 'full stack'])],
    ['openToWork', String(p.available)],
  ];
  return (
    <figure className={styles.card}>
      <figcaption className={styles.cardHead}>about-me.json</figcaption>
      <pre className={styles.code} aria-label="Summary as JSON">
        {'{\n'}
        {rows.map(([k, v], i) => (
          <span key={k}>
            {'  '}<span className={styles.key}>"{k}"</span>: <span className={styles.val}>{v}</span>{i < rows.length - 1 ? ',' : ''}{'\n'}
          </span>
        ))}
        {'}'}
      </pre>
    </figure>
  );
}

export default function About() {
  const profile = useGetProfileQuery();
  const stats = useGetStatsQuery();
  return (
    <Section id="about" index="01" title="Building reliable products, with AI where it helps">
      <DataBoundary query={profile} skeletonLines={6}>
        {(p) => (
          <>
            {p.summary.map((para) => (
              <p key={para}>{para}</p>
            ))}
            <JsonCard p={p} />
          </>
        )}
      </DataBoundary>
      <DataBoundary query={stats} isEmpty={(d) => d.length === 0} skeletonLines={2}>
        {(list) => (
          <dl className={styles.stats}>
            {list.map((s) => (
              <div key={s.id} className={styles.stat}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </DataBoundary>
    </Section>
  );
}
