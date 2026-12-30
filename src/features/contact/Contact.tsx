import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { DataBoundary } from '@/components/ui/DataBoundary';
import { errorMessage, useGetProfileQuery, useSendMessageMutation } from '@/services/api';
import { validateContact, type ContactErrors } from './validate';
import styles from './Contact.module.css';

export default function Contact() {
  const profile = useGetProfileQuery();
  const [send, { isLoading, isSuccess, error, reset }] = useSendMessageMutation();
  const [errors, setErrors] = useState<ContactErrors>({});

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('website')) return;
    const payload = { name: String(data.get('name') ?? ''), email: String(data.get('email') ?? ''), message: String(data.get('message') ?? '') };
    const found = validateContact(payload);
    setErrors(found);
    if (Object.keys(found).length) return;
    const result = await send(payload);
    if (!('error' in result)) form.reset();
  };

  return (
    <Section id="contact" index="06" title="Let's work together">
      <DataBoundary query={profile} skeletonLines={2}>
        {(p) => (
          <p>
            Reach out for outsourcing, contract work or a full-time role. Email <a href={`mailto:${p.email}`}>{p.email}</a> or message me on{' '}
            <a href={`https://wa.me/${p.whatsapp}`} target="_blank" rel="noreferrer noopener">WhatsApp</a>.
          </p>
        )}
      </DataBoundary>
      <form className={styles.form} onSubmit={onSubmit} noValidate onChange={() => (isSuccess || error) && reset()}>
        <div className={styles.field}>
          <label htmlFor="name">Name</label>
          <input id="name" name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} />
          {errors.name && <span id="name-err" className={styles.error}>{errors.name}</span>}
        </div>
        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} />
          {errors.email && <span id="email-err" className={styles.error}>{errors.email}</span>}
        </div>
        <div className={styles.field}>
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={6} required aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} />
          {errors.message && <span id="message-err" className={styles.error}>{errors.message}</span>}
        </div>
        <div className={styles.trap} aria-hidden="true">
          <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <Button type="submit" variant="primary" disabled={isLoading}>{isLoading ? 'Sending…' : 'Send message'}</Button>
        <p role="status" aria-live="polite" className={styles.status}>
          {isSuccess && "Thanks, your message was sent. I'll reply as soon as I can."}
          {error && `${errorMessage(error)} You can email me directly instead.`}
        </p>
      </form>
    </Section>
  );
}
