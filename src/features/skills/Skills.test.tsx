import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { mockApi, renderWithStore } from '@/test/utils';
import Skills from './Skills';

afterEach(() => vi.unstubAllGlobals());

describe('Skills', () => {
  it('shows loading then the skill groups', async () => {
    mockApi();
    renderWithStore(<Skills />);
    expect(screen.getByRole('status', { name: /loading/i })).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'AI Engineering' })).toBeInTheDocument();
    expect(screen.getByText('PostgreSQL (schema design, indexing, query optimization, migrations)')).toBeInTheDocument();
  });

  it('shows an empty state', async () => {
    mockApi({ skillGroups: () => Response.json([]) });
    renderWithStore(<Skills />);
    expect(await screen.findByText('Nothing to show yet.')).toBeInTheDocument();
  });

  it('shows an error with a working retry', async () => {
    mockApi({ skillGroups: () => new Response('boom', { status: 500 }) });
    renderWithStore(<Skills />);
    expect(await screen.findByRole('alert')).toBeInTheDocument();
    mockApi();
    await userEvent.click(screen.getByRole('button', { name: /try again/i }));
    expect(await screen.findByRole('heading', { name: 'Backend' })).toBeInTheDocument();
  });

  it('rejects malformed data', async () => {
    mockApi({ skillGroups: () => Response.json([{ nope: true }]) });
    renderWithStore(<Skills />);
    expect(await screen.findByRole('alert')).toHaveTextContent(/invalid data/i);
  });
});
