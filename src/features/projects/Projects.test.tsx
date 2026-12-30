import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';
import { mockApi, renderWithStore } from '@/test/utils';
import Projects from './Projects';

afterEach(() => vi.unstubAllGlobals());

it('filters projects by category', async () => {
  mockApi();
  renderWithStore(<Projects />);
  expect(await screen.findByText('Livestream translation')).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'AI' }));
  const list = screen.getAllByRole('list').find((l) => l.querySelector('h3'))!;
  expect(within(list).queryByText('Farmer-Deal')).not.toBeInTheDocument();
  expect(screen.getByText('Livestream translation')).toBeInTheDocument();
});

it('links open-source projects to the right repos', async () => {
  mockApi();
  renderWithStore(<Projects />);
  const blog = await screen.findByRole('link', { name: /A-Blog/ });
  expect(blog).toHaveAttribute('href', 'https://github.com/Etang-ken/Laravel-Blog-Project');
});
