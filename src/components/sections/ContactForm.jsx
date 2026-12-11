import { useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { Info, Copy, Mail, RotateCcw } from 'lucide-react';
import Button from '../ui/Button';
import { contact } from '../../content/siteContent';

/**
 * Frontend-only contact form.
 * It validates input and prepares the message, but it does NOT send anything to a server.
 * After "submitting", the visitor is told plainly and offered real ways to send it themselves.
 * To connect it later, replace handleSubmit's body with a call to your form/email service.
 */
const EMPTY = { name: '', email: '', phone: '', subject: contact.form.subjects[0], message: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.message.trim().length < 10) errors.message = 'Please write a message of at least 10 characters.';
  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [prepared, setPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  const companyEmail = contact.details.email;

  const update = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const composed = `Subject: ${values.subject}\n\n${values.message}\n\n— ${values.name}\n${values.email}${
    values.phone ? `\n${values.phone}` : ''
  }`;

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`cf-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setPrepared(true);
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(composed);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const reset = () => {
    setValues(EMPTY);
    setPrepared(false);
    setCopied(false);
  };

  const mailto = companyEmail
    ? `mailto:${companyEmail}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(composed)}`
    : '';

  const field = (id, label, input, optional = false) => (
    <div className={`field ${errors[id] ? 'field--error' : ''}`}>
      <label htmlFor={`cf-${id}`}>
        {label}
        {optional && <span className="field__optional"> (optional)</span>}
      </label>
      {input}
      {errors[id] && (
        <p className="field__error" id={`cf-${id}-error`} role="alert">
          {errors[id]}
        </p>
      )}
    </div>
  );

  const aria = (id) => ({
    id: `cf-${id}`,
    'aria-invalid': Boolean(errors[id]),
    'aria-describedby': errors[id] ? `cf-${id}-error` : undefined,
  });

  return (
    <div className="contact-form">
      <AnimatePresence mode="wait" initial={false}>
        {!prepared ? (
          <m.form
            key="form"
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="contact-form__title">Send us a message</h3>
            <div className="contact-form__row">
              {field('name', 'Full name', <input type="text" autoComplete="name" value={values.name} onChange={update('name')} {...aria('name')} />)}
              {field('email', 'Email address', <input type="email" autoComplete="email" value={values.email} onChange={update('email')} {...aria('email')} />)}
            </div>
            <div className="contact-form__row">
              {field('phone', 'Phone', <input type="tel" autoComplete="tel" value={values.phone} onChange={update('phone')} {...aria('phone')} />, true)}
              {field(
                'subject',
                'Subject',
                <select value={values.subject} onChange={update('subject')} {...aria('subject')}>
                  {contact.form.subjects.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              )}
            </div>
            {field('message', 'Message', <textarea rows={5} value={values.message} onChange={update('message')} {...aria('message')} />)}

            <Button type="submit" arrow className="contact-form__submit">
              Prepare message
            </Button>
            <p className="contact-form__note">
              <Info size={15} strokeWidth={2} aria-hidden="true" />
              This form does not send messages online. Your message stays on your device until you send it by email.
            </p>
          </m.form>
        ) : (
          <m.div
            key="prepared"
            className="contact-form__prepared"
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h3 className="contact-form__title">Your message is ready — it has not been sent</h3>
            <p className="contact-form__lead">
              This website does not send messages to our team. To reach us, send it from your own email
              {companyEmail ? (
                <>
                  {' '}to <strong>{companyEmail}</strong>
                </>
              ) : null}
              .
            </p>
            <pre className="contact-form__preview">{composed}</pre>
            <div className="contact-form__actions">
              {mailto && (
                <Button href={mailto} arrow>
                  <Mail size={18} aria-hidden="true" style={{ marginRight: 8, verticalAlign: '-3px' }} />
                  Open in email app
                </Button>
              )}
              <Button variant="outline-dark" onClick={copyMessage}>
                <Copy size={16} aria-hidden="true" style={{ marginRight: 8, verticalAlign: '-2px' }} />
                {copied ? 'Copied' : 'Copy message'}
              </Button>
              <button type="button" className="contact-form__reset" onClick={reset}>
                <RotateCcw size={15} aria-hidden="true" /> Start again
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
