import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';
import { mockApi, renderWithStore } from '@/test/utils';
import Contact from './Contact';

afterEach(() => vi.unstubAllGlobals());

it('shows validation errors and does not submit invalid input', async () => {
  mockApi();
  renderWithStore(<Contact />);
  await userEvent.click(screen.getByRole('button', { name: /send message/i }));
  expect(await screen.findByText('Please enter your name.')).toBeInTheDocument();
  expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument();
});

it('reports a friendly error when the form is not configured', async () => {
  mockApi();
  renderWithStore(<Contact />);
  await userEvent.type(screen.getByLabelText('Name'), 'Ada');
  await userEvent.type(screen.getByLabelText('Email'), 'ada@example.com');
  await userEvent.type(screen.getByLabelText('Message'), 'Hello, I have a project.');
  await userEvent.click(screen.getByRole('button', { name: /send message/i }));
  expect(await screen.findByText(/not available right now/i)).toBeInTheDocument();
});
