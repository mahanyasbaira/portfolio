'use client';

import { useState, type FormEvent } from 'react';
import { profile } from '@/content/profile';

type Status = 'idle' | 'sending' | 'sent' | 'error';

// FormSubmit forwards each submission to the inbox in the URL. No server of our own.
const endpoint = `https://formsubmit.co/ajax/${profile.email}`;

const inputClass =
  'w-full border-0 border-b border-[#334155] bg-transparent px-0 py-2 text-[#e2e8f0] placeholder:text-[#64748b] outline-none transition-colors duration-150 focus:border-[#4ade80] focus:ring-0';

function Prompt({ children }: { children: string }) {
  return (
    <span className="text-sm">
      <span className="text-[#4ade80]">❯</span> <span className="text-[#facc15]">{children}</span>
    </span>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [sender, setSender] = useState('');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setSender(data.name);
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
    <form onSubmit={onSubmit} className="grid gap-5">
      <p className="text-sm text-[#94a3b8]"># leave a message, it lands in my inbox</p>
      <label className="grid gap-1">
        <Prompt>name</Prompt>
        <input name="name" required maxLength={100} autoComplete="name" placeholder="Ada Lovelace" className={inputClass} />
      </label>
      <label className="grid gap-1">
        <Prompt>email</Prompt>
        <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="ada@company.com" className={inputClass} />
      </label>
      <label className="grid gap-1">
        <Prompt>message</Prompt>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={4}
          placeholder="Hey Mahanyas, we have an internship you'd like..."
          className={`${inputClass} resize-none`}
        />
      </label>
      {/* Bots fill hidden fields; FormSubmit drops anything with _honey set. */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <button
        type="submit"
        disabled={status === 'sending'}
        className="group flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#2f6bff] px-6 font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[#1c4fe0] active:scale-[0.97] disabled:opacity-60"
      >
        <span className="text-[#c7d7ff]">$</span> ./send.sh
        <span aria-hidden className="transition-transform duration-150 group-hover:translate-x-1">
          →
        </span>
      </button>
      <div role="status" className="min-h-[3rem] text-sm">
        {status === 'sending' ? <p className="text-[#94a3b8]">sending<span className="cursor-blink">...</span></p> : null}
        {status === 'sent' ? (
          <>
            <p className="text-[#4ade80]">✓ delivered. thanks {sender}, I will reply soon.</p>
            <p className="text-[#64748b]">process exited with code 0</p>
          </>
        ) : null}
        {status === 'error' ? (
          <>
            <p className="text-[#f87171]">✗ send failed</p>
            <p className="text-[#94a3b8]">
              try{' '}
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#4ade80]">
                LinkedIn
              </a>{' '}
              or{' '}
              <a href={`mailto:${profile.email}`} className="underline hover:text-[#4ade80]">
                email me
              </a>{' '}
              directly.
            </p>
          </>
        ) : null}
      </div>
    </form>
  );
}
