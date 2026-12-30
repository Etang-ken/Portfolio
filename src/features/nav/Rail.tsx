import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { MdOutlineEmail, MdDownload, MdLightMode, MdDarkMode } from 'react-icons/md';
import type { IconType } from 'react-icons';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { DataBoundary } from '@/components/ui/DataBoundary';
import { ButtonLink } from '@/components/ui/Button';
import { useGetProfileQuery, useGetSocialsQuery } from '@/services/api';
import { SECTION_IDS, toggleTheme } from '@/features/ui/uiSlice';
import { LocalClock } from './LocalClock';
import { useScrollSpy } from './useScrollSpy';
import styles from './Rail.module.css';

const icons: Record<string, IconType> = { github: FaGithub, linkedin: FaLinkedin, email: MdOutlineEmail, whatsapp: FaWhatsapp };

function Navigation() {
  const active = useAppSelector((s) => s.ui.activeSection);
  return (
    <nav aria-label="Sections" className={styles.nav}>
      <ul>
        {SECTION_IDS.map((id) => (
          <li key={id}>
            <a href={`#${id}`} className={`${styles.navLink} ${active === id ? styles.active : ''}`} aria-current={active === id ? 'true' : undefined}>
              <span className={styles.indicator} aria-hidden="true" />
              {id}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Rail() {
  useScrollSpy();
  const dispatch = useAppDispatch();
  const theme = useAppSelector((s) => s.ui.theme);
  const profile = useGetProfileQuery();
  const socials = useGetSocialsQuery();
  return (
    <header className={styles.rail}>
      <DataBoundary query={profile} skeletonLines={5}>
        {(p) => (
          <>
            <img
              className={styles.photo}
              src={p.photo.src480}
              srcSet={`${p.photo.src480} 480w, ${p.photo.src960} 960w`}
              sizes="120px"
              width={120}
              height={120}
              alt={p.photo.alt}
              fetchPriority="high"
            />
            <h1 className={styles.name}>{p.name}</h1>
            <p className={styles.role}>{p.role}</p>
            <p className={styles.tagline}>{p.tagline}</p>
            <p className={styles.status}>
              <span className={`${styles.dot} ${p.available ? styles.on : ''}`} aria-hidden="true" />
              {p.available ? 'Open to new projects' : 'Currently unavailable'} · <LocalClock timeZone={p.timezone} city="Buea" />
            </p>
            <div className={`${styles.cta} no-print`}>
              <ButtonLink variant="primary" href={p.cvUrl} download>
                <MdDownload aria-hidden="true" /> Download CV
              </ButtonLink>
              <ButtonLink href="#contact">Hire me</ButtonLink>
            </div>
          </>
        )}
      </DataBoundary>
      <Navigation />
      <div className={`${styles.footer} no-print`}>
        <DataBoundary query={socials} skeletonLines={1}>
          {(list) => (
            <ul className={styles.socials}>
              {list.map((s) => {
                const Icon = icons[s.id] ?? MdOutlineEmail;
                const external = s.url.startsWith('http');
                return (
                  <li key={s.id}>
                    <a href={s.url} aria-label={s.label} {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}>
                      <Icon aria-hidden="true" size={22} />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </DataBoundary>
        <button type="button" className={styles.theme} onClick={() => dispatch(toggleTheme())} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
          {theme === 'dark' ? <MdLightMode aria-hidden="true" size={22} /> : <MdDarkMode aria-hidden="true" size={22} />}
        </button>
      </div>
    </header>
  );
}
