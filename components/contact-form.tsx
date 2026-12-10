'use client';

import { useState, type FormEvent } from 'react';
import { profile } from '@/content/profile';

type Status = 'idle' | 'sending' | 'sent' | 'error';

// FormSubmit forwards each submission to the inbox in the URL. No server of our own.
const endpoint = `https://formsubmit.co/ajax/${profile.email}`;

const fieldClass =
  'w-full rounded-lg border border-line bg-bg px-4 py-3 text-base outline-none transition-colors duration-150 focus:border-green';

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus('sending');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _subject: `Portfolio message from ${data.name}`, _template: 'table' }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={onSubmit} className="card mx-auto mt-8 grid max-w-3xl gap-4 p-6">
      <h3 className="text-center text-xl font-bold">Send me a message</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1">
          <span className="text-sm font-semibold text-muted">Name</span>
          <input name="name" required autoComplete="name" className={fieldClass} />
        </label>
        <label className="grid gap-1">
          <span className="text-sm font-semibold text-muted">Email</span>
          <input name="email" type="email" required autoComplete="email" className={fieldClass} />
        </label>
      </div>
      <label className="grid gap-1">
        <span className="text-sm font-semibold text-muted">Message</span>
        <textarea name="message" required rows={5} className={fieldClass} />
      </label>
      {/* Bots fill hidden fields; FormSubmit drops anything with _honey set. */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === 'sending'} className="btn btn-primary disabled:opacity-60">
          {status === 'sending' ? 'Sending...' : 'Send Message'}
        </button>
        <p role="status" className="text-sm">
          {status === 'sent' ? <span className="text-green">Thanks, your message was sent. I will get back to you soon.</span> : null}
          {status === 'error' ? (
            <span className="text-pink">Something went wrong. Please message me on LinkedIn instead.</span>
          ) : null}
        </p>
      </div>
    </form>
  );
}
