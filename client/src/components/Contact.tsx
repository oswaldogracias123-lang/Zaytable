import { useState, type FormEvent } from 'react';
import { Label } from './Motion';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { sendEnquiry, type EnquiryPayload } from '../lib/api';
import { CONTACT } from '../lib/plans';

const EMPTY: EnquiryPayload = {
  restaurantName: '',
  ownerName: '',
  email: '',
  phone: '',
  city: '',
  restaurantType: 'Café',
  outlets: '1',
  message: '',
};

const TYPES = ['Café', 'Restaurant', 'Fine dining', 'Bakery', 'Bar or lounge', 'Cloud kitchen', 'Hotel'];

export function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [msg, setMsg] = useState('');
  const set = (k: keyof EnquiryPayload) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setState('sending');
    try {
      const r = await sendEnquiry(form);
      if (r.ok) {
        setState('done');
        setMsg(r.message ?? '');
      } else {
        setState('error');
        setMsg(r.error ?? 'Something went wrong.');
      }
    } catch {
      setState('error');
      setMsg('We could not reach the server. Please try again in a minute.');
    }
  };

  const input =
    'mt-1.5 h-12 w-full rounded-[3px] border border-ink/15 bg-white px-4 text-sm outline-none transition-colors focus:border-burgundy';

  return (
    <section id="contact" className="flex min-h-[100svh] items-center bg-sand/60 py-24" aria-labelledby="contact-title">
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Label n="09">Book a demo</Label>
          <h2 id="contact-title" className="display mt-6 text-[40px] sm:text-[56px] lg:text-[64px]">
            Let’s put your menu on <span className="serif-i text-burgundy">every</span> table.
          </h2>
          <p className="mt-5 max-w-md text-muted">
            Send your menu PDF or a photo on WhatsApp, or fill in the form. We’ll reply with a live branded preview within 48 hours.
          </p>
          <div className="mt-10 space-y-4 text-sm">
            <p>
              <span className="block text-xs font-semibold uppercase tracking-wider text-muted">WhatsApp</span>
              <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="link-draw inline-block py-1 font-bold">
                {CONTACT.whatsappNumber}
              </a>
              <span className="block text-muted">
                Call:{' '}
                <a href={CONTACT.phoneHref} className="link-draw inline-block py-1 font-semibold text-ink">
                  {CONTACT.phone}
                </a>
              </span>
            </p>
            <p>
              <span className="block text-xs font-semibold uppercase tracking-wider text-muted">Email</span>
              <a href={`mailto:${CONTACT.email}`} className="link-draw inline-block py-1 font-bold">
                {CONTACT.email}
              </a>
            </p>
            <p>
              <span className="block text-xs font-semibold uppercase tracking-wider text-muted">Studio</span>
              <span className="font-bold">Mumbai, Maharashtra · QR table stands shipped nationwide</span>
              <span className="block text-muted">{CONTACT.cities}</span>
            </p>
          </div>
        </div>

        <div className="card p-6 sm:p-8">
          {state === 'done' ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-12 w-12 text-burgundy" />
              <p className="mt-4 font-serif text-4xl">Thank you.</p>
              <p className="mt-2 max-w-sm text-muted">{msg}</p>
              <button className="btn-ghost mt-6" onClick={() => { setForm(EMPTY); setState('idle'); }}>
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold">
                Restaurant name
                <input required className={input} value={form.restaurantName} onChange={set('restaurantName')} autoComplete="organization" />
              </label>
              <label className="text-sm font-semibold">
                Your name
                <input required className={input} value={form.ownerName} onChange={set('ownerName')} autoComplete="name" />
              </label>
              <label className="text-sm font-semibold">
                Email
                <input required type="email" className={input} value={form.email} onChange={set('email')} autoComplete="email" />
              </label>
              <label className="text-sm font-semibold">
                Phone
                <input required type="tel" className={input} value={form.phone} onChange={set('phone')} autoComplete="tel" />
              </label>
              <label className="text-sm font-semibold">
                City
                <input required className={input} value={form.city} onChange={set('city')} autoComplete="address-level2" />
              </label>
              <label className="text-sm font-semibold">
                Type of place
                <select className={input} value={form.restaurantType} onChange={set('restaurantType')}>
                  {TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-semibold sm:col-span-2">
                Anything we should know? <span className="font-normal text-muted">(optional)</span>
                <textarea rows={3} className={`${input} h-auto py-3`} value={form.message} onChange={set('message')} />
              </label>
              {state === 'error' && <p className="text-sm font-semibold text-burgundy sm:col-span-2">{msg}</p>}
              <button type="submit" disabled={state === 'sending'} className="btn-primary sm:col-span-2">
                {state === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Get my free menu preview'}
                <span className="btn-arrow">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
