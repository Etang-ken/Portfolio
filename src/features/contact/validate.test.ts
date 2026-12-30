import { expect, it } from 'vitest';
import { validateContact } from './validate';

it('accepts valid input', () => {
  expect(validateContact({ name: 'Ada', email: 'ada@example.com', message: 'Hello there, let us talk.' })).toEqual({});
});

it('flags every invalid field', () => {
  expect(Object.keys(validateContact({ name: '', email: 'nope', message: 'hi' }))).toEqual(['name', 'email', 'message']);
});
