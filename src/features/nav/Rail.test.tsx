import { screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { mockApi, renderWithStore } from '@/test/utils';
import { Rail } from './Rail';

afterEach(() => vi.unstubAllGlobals());

it('offers the main CV as the download', async () => {
  mockApi();
  renderWithStore(<Rail />);
  const link = await screen.findByRole('link', { name: /download cv/i });
  expect(link).toHaveAttribute('href', '/Etang_Kencliff_CV.pdf');
  expect(link).toHaveAttribute('download');
});
