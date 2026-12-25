import type ReCAPTCHA from 'react-google-recaptcha';

import emailjs from '@emailjs/browser';
import { useRef, useState, type FormEvent } from 'react';
import ReCAPTCHAWidget from 'react-google-recaptcha';

import GlassSelect from 'components/site/GlassSelect';
import SOCIAL from 'constants/social';
import withTimeout from 'lib/withTimeout';

const serviceID = process.env.NEXT_PUBLIC_EMAIL_JS_SERVICE_ID;
const templateID = process.env.NEXT_PUBLIC_EMAIL_JS_TEMPLATE_ID;
const userID = process.env.NEXT_PUBLIC_EMAIL_JS_USER_ID;
const reCaptchaV2Key = process.env.NEXT_PUBLIC_G_RECAPTCHA_V2_KEY;

const TOPICS = [
  { id: 'role', label: 'A role', placeholder: 'Tell me about the team and the role.' },
  { id: 'project', label: 'A project', placeholder: 'What are you building, and where could I help?' },
  { id: 'hi', label: 'Just saying hi', placeholder: 'Say hello.' },
] as const;

type TopicId = (typeof TOPICS)[number]['id'];

const TIMELINES = ['In the next month', 'In 1 to 3 months', 'Just exploring'] as const;

type Timeline = (typeof TIMELINES)[number];

const ALT_LINKS = [
  { label: 'LinkedIn', href: SOCIAL.linkedin.url },
  { label: 'GitHub', href: SOCIAL.github.url },
  { label: 'Stack Overflow', href: SOCIAL.stackoverflow.url },
];

// reCAPTCHA never calls back when its script is blocked, so give up eventually. Long enough to solve a challenge.
const RECAPTCHA_TIMEOUT_MS = 60_000;

type Status = 'idle' | 'sending' | 'sent' | 'error';

/** Folds the topic-specific fields into the message so the EmailJS template needs no new variables. */
function composeMessage(topic: TopicId, fields: Record<string, string>) {
  const topicLabel = TOPICS.find((item) => item.id === topic)?.label ?? topic;
  const lines = [`Topic: ${topicLabel}`];
  if (topic === 'role') {
    if (fields.company) lines.push(`Company: ${fields.company}`);
    if (fields.roleLink) lines.push(`Role link: ${fields.roleLink}`);
  }
  if (topic === 'project') lines.push(`Timeline: ${fields.timeline}`);
  return `${lines.join('\n')}\n\n${fields.message}`;
}

function ContactForm() {
  const [topic, setTopic] = useState<TopicId>('role');
  const [status, setStatus] = useState<Status>('idle');
  const [fields, setFields] = useState({
    name: '', email: '', company: '', roleLink: '', timeline: TIMELINES[0] as Timeline, message: '',
  });
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const update = (key: keyof typeof fields) => (
    event: { target: { value: string } },
  ) => setFields((current) => ({ ...current, [key]: event.target.value }));

  const placeholder = TOPICS.find((item) => item.id === topic)?.placeholder;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');

    try {
      if (!serviceID || !templateID || !userID) {
        throw new Error('Email service is not configured.');
      }
      const recaptcha = recaptchaRef.current;
      const token = recaptcha && await withTimeout(recaptcha.executeAsync(), RECAPTCHA_TIMEOUT_MS);
      const response = await emailjs.send(serviceID, templateID, {
        sender_name: fields.name,
        sender_email: fields.email,
        message: composeMessage(topic, fields),
        'g-recaptcha-response': token,
      }, userID);
      if (response.status !== 200) throw new Error('EmailJS did not send the email.');
      setStatus('sent');
    } catch {
      recaptchaRef.current?.reset();
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="site-section contact reveal" aria-labelledby="contact-title">
      <h2 id="contact-title" className="title-xl">Let&apos;s talk.</h2>

      {status === 'sent' ? (
        <div className="form-sent glass" role="status">
          <h3>Thank you.</h3>
          <p className="muted">It&apos;s on its way, and I&apos;ll get back to you soon.</p>
        </div>
      ) : (
        <>
          <p className="contact-prompt" id="contact-topic-label">What brings you here?</p>
          <div className="topic-row" role="group" aria-labelledby="contact-topic-label">
            {TOPICS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="pill pill-glass glass topic-button"
                aria-pressed={item.id === topic}
                onClick={() => setTopic(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <form className="contact-form glass" onSubmit={handleSubmit}>
            <div className="field-row">
              <div>
                <label className="field-label" htmlFor="contact-name">Name</label>
                <input
                  className="field"
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  value={fields.name}
                  onChange={update('name')}
                />
              </div>
              <div>
                <label className="field-label" htmlFor="contact-email">Email</label>
                <input
                  className="field"
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  required
                  value={fields.email}
                  onChange={update('email')}
                />
              </div>
            </div>

            {topic === 'role' && (
              <div className="field-row">
                <div>
                  <label className="field-label" htmlFor="contact-company">Company</label>
                  <input
                    className="field"
                    id="contact-company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Company name"
                    value={fields.company}
                    onChange={update('company')}
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="contact-role-link">Role link (optional)</label>
                  <input
                    className="field"
                    id="contact-role-link"
                    type="url"
                    placeholder="https://…"
                    value={fields.roleLink}
                    onChange={update('roleLink')}
                  />
                </div>
              </div>
            )}

            {topic === 'project' && (
              <div>
                <label className="field-label" id="contact-timeline-label" htmlFor="contact-timeline">Timeline</label>
                <GlassSelect
                  id="contact-timeline"
                  labelId="contact-timeline-label"
                  options={TIMELINES}
                  value={fields.timeline}
                  onChange={(timeline) => setFields((current) => ({ ...current, timeline }))}
                />
              </div>
            )}

            <div>
              <label className="field-label" htmlFor="contact-message">Message</label>
              <textarea
                className="field"
                id="contact-message"
                rows={4}
                placeholder={placeholder}
                required
                value={fields.message}
                onChange={update('message')}
              />
            </div>

            <div className="form-footer">
              <div className="recaptcha-note">
                {reCaptchaV2Key && (
                  <ReCAPTCHAWidget ref={recaptchaRef} size="invisible" sitekey={reCaptchaV2Key} />
                )}
                Protected by reCAPTCHA. Google&apos;s
                {' '}
                <a className="text-link-underline" href="https://policies.google.com/privacy">Privacy Policy</a>
                <br />
                and
                {' '}
                <a className="text-link-underline" href="https://policies.google.com/terms">Terms of Service</a>
                {' '}
                apply.
              </div>
              <button type="submit" className="pill pill-solid glow-ring" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </div>

            {status === 'error' && (
              <p className="form-error" role="alert">
                That didn&apos;t send. Please try again, or reach me on
                {' '}
                <a className="text-link-underline" href={SOCIAL.linkedin.url}>LinkedIn</a>
                .
              </p>
            )}
          </form>
        </>
      )}

      <ul className="contact-alt dot-list" aria-label="Other ways to reach me">
        <li className="no-dot">Prefer another way?</li>
        {ALT_LINKS.map((link) => (
          <li key={link.label}>
            <a className="text-link-underline" href={link.href} rel="noopener noreferrer" target="_blank">
              {link.label}
            </a>
          </li>
        ))}
        <li>
          <a className="text-link-underline" href="/Resume-Ariella-Vu.pdf" download>Résumé (PDF)</a>
        </li>
      </ul>
    </section>
  );
}

export default ContactForm;
