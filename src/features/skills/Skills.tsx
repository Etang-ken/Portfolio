import { DataBoundary } from '@/components/ui/DataBoundary';
import { Section } from '@/components/ui/Section';
import { TagList } from '@/components/ui/Tag';
import { useGetSkillGroupsQuery } from '@/services/api';
import styles from './Skills.module.css';

export default function Skills() {
  const query = useGetSkillGroupsQuery();
  return (
    <Section id="skills" index="04" title="Skills and tools">
      <DataBoundary query={query} isEmpty={(d) => d.length === 0} skeletonLines={6}>
        {(groups) => (
          <div className={styles.groups}>
            {groups.map((g) => (
              <div key={g.id}>
                <h3 className={styles.title}>{g.title}</h3>
                <TagList tags={g.skills} />
              </div>
            ))}
          </div>
        )}
      </DataBoundary>
    </Section>
  );
}
