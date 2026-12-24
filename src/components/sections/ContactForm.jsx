import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, AlertCircle, ShieldCheck } from 'lucide-react';
import { brand } from '../../data/content';

const SERVICES = ['SEO', 'Google / Meta Ads', 'Website Design', 'Social Media', 'Branding', 'Not sure yet'];
const BUDGETS = ['Under ₹25k / mo', '₹25k – ₹50k / mo', '₹50k – ₹1.5L / mo', '₹1.5L+ / mo'];

export default function ContactForm() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || SERVICES[0];
  const matchedService =
    SERVICES.find((s) => s.toLowerCase() === initialService.toLowerCase()) || SERVICES[0];

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: matchedService,
    budget: BUDGETS[1],
    message: '',
    website: '',
  });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [fallbackHref, setFallbackHref] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const submitted = status === 'sent';

  useEffect(() => {
    const fromUrl = searchParams.get('service');
    if (!fromUrl) return;
    const match = SERVICES.find((s) => s.toLowerCase() === fromUrl.toLowerCase());
    if (match) setForm((f) => ({ ...f, service: match }));
  }, [searchParams]);

  function handleChange(e) {
    const { name, value } = e.target;
    if (name === 'phone') setPhoneError('');
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (form.website) return; // honeypot tripped

    // Friendly optional phone validation
    if (form.phone.trim()) {
      const digits = form.phone.replace(/\D/g, '');
      if (digits.length < 7 || digits.length > 15) {
        setPhoneError('Please enter a valid phone number (7–15 digits).');
        return;
      }
    }

    setStatus('sending');

    const payload = {
      access_key: brand.web3formsAccessKey,
      subject: `New enquiry (${form.service}) — ${form.name || 'Website contact form'}`,
      from_name: brand.name,
      name: form.name,
      email: form.email,
      phone: form.phone,
      company: form.company,
      service: form.service,
      budget: form.budget,
      message: form.message,
    };

    const isKeySet = brand.web3formsAccessKey && brand.web3formsAccessKey !== 'YOUR_WEB3FORMS_ACCESS_KEY';

    try {
      if (!isKeySet) throw new Error('Access key not configured');

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Submission failed');
      setStatus('sent');
    } catch {
      const subject = encodeURIComponent(payload.subject);
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nCompany: ${form.company}\nService: ${form.service}\nBudget: ${form.budget}\n\nMessage:\n${form.message}`
      );
      const mailtoHref = `mailto:${brand.email}?subject=${subject}&body=${body}`;
      setFallbackHref(mailtoHref);
      window.location.href = mailtoHref;
      setStatus('error');
    }
  }

  const inputClass =
    'w-full rounded-xl border border-charcoal/15 dark:border-ivory/15 bg-paper dark:bg-ink px-4 py-3 text-sm text-charcoal dark:text-ivory placeholder:text-charcoal-muted/60 dark:placeholder:text-ivory-muted/50 outline-none transition-colors duration-300 focus:border-gold-500';

  const labelClass =
    'font-mono text-[10px] uppercase tracking-widest2 text-charcoal-muted dark:text-ivory-muted';

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="card flex flex-col items-center gap-4 p-8 text-center"
      >
        <CheckCircle2 className="text-gold-500" size={40} strokeWidth={1.5} />
        <h3 className="font-display text-2xl text-charcoal dark:text-ivory">Message sent</h3>
        <p className="max-w-sm text-[13px] leading-relaxed text-charcoal-muted dark:text-ivory-muted">
          Thanks — we received your enquiry for <strong>{form.service}</strong>. We reply within one business day.
        </p>
        <button onClick={() => setStatus('idle')} className="btn-outline mt-2">
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card flex flex-col gap-4 p-6 sm:p-7">
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      {status === 'error' && (
        <div className="flex items-start gap-3 rounded-xl border border-gold-500/30 bg-gold-500/10 px-4 py-3 text-[13px] text-charcoal dark:text-ivory">
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-gold-600 dark:text-gold-400" />
          <span>
            Couldn&rsquo;t reach our form service, so we tried opening a pre-filled email for you. Nothing pop up?{' '}
            <a href={fallbackHref} className="underline decoration-gold-500 underline-offset-2 hover:text-gold-500">
              Click here to email us directly
            </a>
            .
          </span>
        </div>
      )}

      {/* Service pills */}
      <div className="flex flex-col gap-2">
        <span className={labelClass}>What do you need help with?</span>
        <div className="flex flex-wrap gap-2">
          {SERVICES.map((svc) => {
            const active = form.service === svc;
            return (
              <button
                key={svc}
                type="button"
                onClick={() => setForm((f) => ({ ...f, service: svc }))}
                aria-pressed={active}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                  active
                    ? 'border-gold-400 bg-gold-gradient text-ink shadow-sm font-semibold'
                    : 'border-charcoal/15 text-charcoal-muted hover:border-gold-500/40 hover:text-charcoal dark:border-ivory/15 dark:text-ivory-muted dark:hover:text-ivory'
                }`}
              >
                {svc}
              </button>
            );
          })}
        </div>
      </div>

      {/* Budget pills */}
      <div className="flex flex-col gap-2">
        <span className={labelClass}>Monthly budget (approx.)</span>
        <div className="flex flex-wrap gap-2">
          {BUDGETS.map((b) => {
            const active = form.budget === b;
            return (
              <button
                key={b}
                type="button"
                onClick={() => setForm((f) => ({ ...f, budget: b }))}
                aria-pressed={active}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                  active
                    ? 'border-gold-500/60 bg-gold-500/15 text-gold-700 dark:text-gold-300'
                    : 'border-charcoal/15 text-charcoal-muted hover:border-gold-500/40 hover:text-charcoal dark:border-ivory/15 dark:text-ivory-muted dark:hover:text-ivory'
                }`}
              >
                {b}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className={labelClass}>Name</label>
          <input id="name" name="name" required value={form.name} onChange={handleChange} placeholder="Your full name" className={inputClass} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" type="email" name="email" required value={form.email} onChange={handleChange} placeholder="you@company.com" className={inputClass} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className={labelClass}>Phone number (optional)</label>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className={`${inputClass} ${phoneError ? 'border-red-500/70 focus:border-red-500' : ''}`}
          />
          {phoneError && <span className="text-[11px] text-red-500">{phoneError}</span>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="company" className={labelClass}>Company (optional)</label>
          <input id="company" name="company" value={form.company} onChange={handleChange} placeholder="Company name" className={inputClass} />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className={labelClass}>Tell us about the project</label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="What are you trying to grow, and what's not working today?"
          className={`${inputClass} resize-none`}
        />
      </div>

      <div className="flex flex-col justify-between gap-4 pt-1 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === 'sending'} className="btn-primary w-fit disabled:cursor-wait disabled:opacity-60">
          {status === 'sending' ? 'Sending…' : 'Send message'}
          {status !== 'sending' && <ArrowUpRight size={16} />}
        </button>
        <p className="flex items-center gap-1.5 text-[11px] text-charcoal-muted dark:text-ivory-muted">
          <ShieldCheck size={14} className="shrink-0 text-gold-500" />
          By submitting, you agree to our{' '}
          <Link to="/privacy-policy" className="text-gold-600 hover:underline dark:text-gold-400">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
