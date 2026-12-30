import { lazy, Suspense } from 'react';
import { useAppSelector } from '@/app/hooks';
import { useEffect } from 'react';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Skeleton } from '@/components/ui/Skeleton';
import About from '@/features/about/About';
import { Rail } from '@/features/nav/Rail';
import { Footer } from '@/features/footer/Footer';
import { useSpotlight } from '@/hooks/useSpotlight';
import styles from './App.module.css';

const Services = lazy(() => import('@/features/services/Services'));
const Experience = lazy(() => import('@/features/experience/Experience'));
const Skills = lazy(() => import('@/features/skills/Skills'));
const Projects = lazy(() => import('@/features/projects/Projects'));
const Contact = lazy(() => import('@/features/contact/Contact'));

export default function App() {
  const theme = useAppSelector((s) => s.ui.theme);
  const spotlight = useSpotlight();
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className={styles.layout} ref={spotlight}>
      <a className="skip-link" href="#main">Skip to content</a>
      <ErrorBoundary label="The sidebar">
        <Rail />
      </ErrorBoundary>
      <main id="main" className={styles.main}>
        <ErrorBoundary label="This section">
          <About />
          <Suspense fallback={<Skeleton lines={6} />}>
            <Services />
            <Experience />
            <Skills />
            <Projects />
            <Contact />
          </Suspense>
        </ErrorBoundary>
        <Footer />
      </main>
    </div>
  );
}
