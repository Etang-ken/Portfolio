import { DataBoundary } from '@/components/ui/DataBoundary';
import { Section } from '@/components/ui/Section';
import { useGetServicesQuery } from '@/services/api';
import styles from './Services.module.css';

export default function Services() {
  const query = useGetServicesQuery();
  return (
    <Section id="services" index="02" title="How I can help your business">
      <DataBoundary query={query} isEmpty={(d) => d.length === 0} skeletonLines={5}>
        {(items) => (
          <ul className={styles.grid}>
            {items.map((s) => (
              <li key={s.id} className={styles.item}>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </li>
            ))}
          </ul>
        )}
      </DataBoundary>
      <p className={styles.cta}>
        Have a project in mind? <a href="#contact">Let's talk</a>.
      </p>
    </Section>
  );
}
