import { useEffect, useState } from 'react';

export function LocalClock({ timeZone, city }: { timeZone: string; city: string }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  const time = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone }).format(now);
  return <span>{time} in {city}</span>;
}
