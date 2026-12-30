import { useGetProfileQuery } from '@/services/api';

export function Footer() {
  const { data } = useGetProfileQuery();
  return (
    <footer style={{ padding: '3rem 0 4rem', fontSize: '0.8rem', color: 'var(--muted)' }}>
      <p>© {new Date().getFullYear()} {data?.name ?? 'Etang Kencliff'}. Built with React, Redux Toolkit and Vite. Design inspired by the work of Brittany Chiang, Adenekan Wonderful, Diogo Correia, Tamal Sen and others.</p>
    </footer>
  );
}
