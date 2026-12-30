import { DataBoundary } from '@/components/ui/DataBoundary';
import { Section } from '@/components/ui/Section';
import { TagList } from '@/components/ui/Tag';
import { useGetEducationQuery, useGetExperienceQuery } from '@/services/api';
import styles from './Experience.module.css';

export default function Experience() {
  const experience = useGetExperienceQuery();
  const education = useGetEducationQuery();
  return (
    <Section id="experience" index="03" title="Where I've worked">
      <DataBoundary query={experience} isEmpty={(d) => d.length === 0} skeletonLines={8}>
        {(jobs) => (
          <ol className={styles.list}>
            {jobs.map((j) => (
              <li key={j.id} className={styles.job}>
                <p className={styles.date}>
                  {j.start} — {j.end}
                </p>
                <div>
                  <h3>{j.role} · {j.company}</h3>
                  <p className={styles.type}>{j.type}</p>
                  <ul className={styles.bullets}>
                    {j.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <TagList tags={j.tags} />
                </div>
              </li>
            ))}
          </ol>
        )}
      </DataBoundary>
      <h3 className={styles.eduTitle}>Education</h3>
      <DataBoundary query={education} isEmpty={(d) => d.length === 0} skeletonLines={2}>
        {(items) => (
          <ul>
            {items.map((e) => (
              <li key={e.id} className={styles.job}>
                <p className={styles.date}>{e.year}</p>
                <div>
                  <h4>{e.degree}</h4>
                  <p className={styles.type}>{e.school}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </DataBoundary>
    </Section>
  );
}
