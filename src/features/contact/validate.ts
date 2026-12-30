import type { ContactPayload } from '@/services/api';

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

export function validateContact({ name, email, message }: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};
  if (name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Please enter a valid email address.';
  if (message.trim().length < 10) errors.message = 'Please write at least 10 characters.';
  return errors;
}
