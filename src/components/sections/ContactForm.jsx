import { useEffect, useState } from 'react';
import { Check, Copy, Send } from 'lucide-react';
import { profile } from '../../data/portfolio.js';
import Button from '../ui/Button.jsx';

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;
const DRAFT_KEY = 'contact-draft';
const empty = { name: '', email: '', subject: '', message: '' };

const fields = [
  { name: 'name', label: 'Name', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', wide: true },
  { name: 'message', label: 'Message', wide: true, rows: 5 },
];

function loadDraft() {
  try {
    return { ...empty, ...JSON.parse(sessionStorage.getItem(DRAFT_KEY)) };
  } catch {
    return empty;
  }
}

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Enter your name.';
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = 'Enter an email address like name@example.com.';
  if (!values.subject.trim()) errors.subject = 'Enter a subject.';
  if (!values.message.trim()) errors.message = 'Write a message.';
  return errors;
}

const messageBody = (v) => `${v.message}\n\n${v.name}\n${v.email}`;

export default function ContactForm() {
  const [values, setValues] = useState(loadDraft);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | drafted | failed
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(values));
    } catch { /* The draft is a convenience; the form works without it. */ }
  }, [values]);

  const onChange = ({ target: { name, value } }) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
    setCopied(false);
    if (status !== 'sending') setStatus('idle');
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const found = validate(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) return form.elements[firstInvalid].focus();

    if (!ENDPOINT) {
      const link = document.createElement('a');
      link.href = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(messageBody(values))}`;
      link.click();
      return setStatus('drafted');
    }

    setStatus('sending');
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error(`Form service answered ${response.status}`);
      setValues(empty);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${profile.email}\nSubject: ${values.subject}\n\n${messageBody(values)}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-3xl border border-line bg-white p-6 shadow-card sm:grid-cols-2 sm:p-9">
      {fields.map(({ name, label, wide, rows, ...rest }) => {
        const Field = rows ? 'textarea' : 'input';
        return (
          <div key={name} className={wide ? 'sm:col-span-2' : ''}>
            <label htmlFor={`contact-${name}`} className="mb-1.5 block font-medium text-ink">{label}</label>
            <Field id={`contact-${name}`} name={name} rows={rows} value={values[name]} onChange={onChange} required
              aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${name}-error` : undefined}
              className="min-h-12 w-full rounded-xl border border-[#cdbff0] bg-white px-4 py-2.5 text-ink transition-colors hover:border-lavender focus:border-deep aria-invalid:border-[#b3355a]"
              {...rest} />
            {errors[name] && <p id={`${name}-error`} className="mt-1.5 text-sm text-[#a12a4e]">{errors[name]}</p>}
          </div>
        );
      })}
      <div className="sm:col-span-2">
        <Button type="submit" disabled={status === 'sending'} className="w-full disabled:opacity-60 sm:w-auto">
          <Send size={18} aria-hidden /> {status === 'sending' ? 'Sending…' : 'Submit'}
        </Button>
        <div role="status" className="text-ink">
          {status === 'sent' && <p className="mt-4">Message sent. Nandhana will reply to the email address you gave.</p>}
          {status === 'failed' && <p className="mt-4">The message didn't send. Try again, or email {profile.email} directly.</p>}
          {status === 'drafted' && (
            <div className="mt-4 rounded-xl bg-mist p-4">
              <p>Your message isn't sent yet. Send it from the email app that just opened. If nothing opened, copy it and email {profile.email}.</p>
              <button type="button" onClick={copyMessage} className="mt-2 inline-flex min-h-11 items-center gap-2 font-medium text-deep underline-offset-4 hover:underline">
                {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />} {copied ? 'Copied' : 'Copy message'}
              </button>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
