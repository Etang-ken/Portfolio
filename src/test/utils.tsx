import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { Provider } from 'react-redux';
import { vi } from 'vitest';
import { makeStore } from '@/app/store';
import db from '../../server/db.json';

export function renderWithStore(ui: ReactElement) {
  return render(<Provider store={makeStore()}>{ui}</Provider>);
}

export function mockApi(overrides: Record<string, () => Response> = {}) {
  const fetchMock = vi.fn(async (input: Request | string) => {
    const url = typeof input === 'string' ? input : input.url;
    const key = url.split('/v1/')[1] as keyof typeof db;
    if (overrides[key]) return overrides[key]();
    return Response.json(db[key]);
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}
