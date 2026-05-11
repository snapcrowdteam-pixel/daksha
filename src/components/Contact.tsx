import { useState } from 'react';
import type { FormEvent } from 'react';
import { createClient } from '@supabase/supabase-js';
import styles from './Contact.module.css';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_SUPABASE_ANON_KEY
);

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const { error } = await supabase.from('contact_submissions').insert([form]);
      if (error) throw error;
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.info}>
            <span className={styles.tag}>Get in touch</span>
            <h2 className={styles.title}>Ready to transform your team?</h2>
            <p className={styles.desc}>
              Start your free 14-day trial today — no credit card required.
              Or reach out and we'll build a custom plan together.
            </p>
            <ul className={styles.benefits} aria-label="Benefits">
              {[
                'Free 14-day trial',
                'Onboarding support included',
                'Cancel anytime, no questions asked',
                'Migrate from your current tools — we help',
              ].map(b => (
                <li key={b} className={styles.benefit}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <circle cx="9" cy="9" r="9" fill="#dbeafe"/>
                    <path d="M5.5 9l2.5 2.5 4.5-5" stroke="#2563eb" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <form className={styles.form} onSubmit={handleSubmit} noValidate aria-label="Contact form">
            <div className={styles.formGroup}>
              <label htmlFor="name" className={styles.label}>Full name</label>
              <input
                id="name"
                name="name"
                type="text"
                className={styles.input}
                placeholder="Jane Smith"
                value={form.name}
                onChange={handleChange}
                required
                autoComplete="name"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>Work email</label>
              <input
                id="email"
                name="email"
                type="email"
                className={styles.input}
                placeholder="jane@company.com"
                value={form.email}
                onChange={handleChange}
                required
                autoComplete="email"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message" className={styles.label}>Message <span className={styles.optional}>(optional)</span></label>
              <textarea
                id="message"
                name="message"
                className={`${styles.input} ${styles.textarea}`}
                placeholder="Tell us about your team and goals..."
                value={form.message}
                onChange={handleChange}
                rows={4}
              />
            </div>

            <button
              type="submit"
              className={styles.submit}
              disabled={status === 'loading'}
              aria-busy={status === 'loading'}
            >
              {status === 'loading' ? 'Sending…' : 'Get started free'}
            </button>

            {status === 'success' && (
              <p className={styles.successMsg} role="status">
                Thanks! We'll be in touch within one business day.
              </p>
            )}
            {status === 'error' && (
              <p className={styles.errorMsg} role="alert">
                Something went wrong. Please try again or email us directly.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
