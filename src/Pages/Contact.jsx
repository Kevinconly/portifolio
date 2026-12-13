import { useState } from 'react';
import {
  CheckCircleIcon,
  CopyIcon,
  ExternalLinkIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from '../components/Icons';
import {
  Container,
  NeuButton,
  NeuSurface,
  SectionHeader,
} from '../components/NeuPrimitives';
import { PROFILE } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // honeypot spam trap
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a brief subject (at least 3 characters).';
  }
  if (!values.message.trim() || values.message.trim().length < 15) {
    errors.message = 'Please include a message of at least 15 characters.';
  }
  return errors;
}

export default function Contact() {
  useDocumentMeta(
    `Contact — ${PROFILE.name}`,
    `Contact ${PROFILE.name}, Software Developer in ${PROFILE.location}, for software engineering roles, web and mobile projects, or technical collaboration.`
  );

  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | sent | prepared | error
  const [statusMessage, setStatusMessage] = useState('');
  const [preparedPayload, setPreparedPayload] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Silently ignore automated bot submissions filling the hidden honeypot
    if (values.website.trim()) {
      setStatus('sent');
      setStatusMessage('Thank you. Your inquiry has been received.');
      setValues(INITIAL_FORM);
      return;
    }

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setStatusMessage('Please review the highlighted fields before submitting.');
      return;
    }

    const sanitized = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    setStatus('submitting');
    setStatusMessage('');

    if (PROFILE.links.contactEndpoint) {
      try {
        const response = await fetch(PROFILE.links.contactEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(sanitized),
        });

        if (!response.ok) {
          throw new Error(`Submission failed with status ${response.status}`);
        }

        setStatus('sent');
        setStatusMessage('Thank you. Your message has been sent successfully.');
        setValues(INITIAL_FORM);
        setPreparedPayload(null);
      } catch {
        setStatus('error');
        setStatusMessage(
          'Unable to reach the contact endpoint right now. You can copy your formatted inquiry below.'
        );
        setPreparedPayload(sanitized);
      }
      return;
    }

    // Honest static-site handling: prepare verified inquiry for copy or mailto
    setPreparedPayload(sanitized);
    setStatus('prepared');
    setStatusMessage(
      'Your message has been validated and formatted below. Direct email delivery requires configuring a contact endpoint or email address, or you can copy the formatted inquiry.'
    );
    setValues(INITIAL_FORM);
  };

  const handleCopyPrepared = async () => {
    if (!preparedPayload) return;
    const text = [
      `To: ${PROFILE.name}`,
      `From: ${preparedPayload.name} <${preparedPayload.email}>`,
      `Subject: ${preparedPayload.subject}`,
      '',
      preparedPayload.message,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref =
    preparedPayload && PROFILE.links.email
      ? `mailto:${PROFILE.links.email}?subject=${encodeURIComponent(
          preparedPayload.subject
        )}&body=${encodeURIComponent(
          `From: ${preparedPayload.name} (${preparedPayload.email})\n\n${preparedPayload.message}`
        )}`
      : null;

  return (
    <div className="space-y-12">
      <Container>
        <SectionHeader
          eyebrow="Contact"
          title="Get in Touch"
          description={`${PROFILE.availability} Reach out using the inquiry form or review professional profile links below.`}
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Contact Details & Profiles */}
          <div className="space-y-5 lg:col-span-5">
            <NeuSurface variant="raised" className="p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Location &amp; Availability
              </p>
              <p className="mt-3 flex items-center gap-2 text-base font-bold text-[var(--text-primary)]">
                <MapPinIcon className="h-4 w-4 text-[var(--accent)]" />
                <span>{PROFILE.location}</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {PROFILE.availability}
              </p>

              {PROFILE.links.email && (
                <div className="mt-4 pt-4 border-t border-[var(--surface-border)]">
                  <a
                    href={`mailto:${PROFILE.links.email}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)]"
                  >
                    <MailIcon />
                    <span>{PROFILE.links.email}</span>
                  </a>
                </div>
              )}
            </NeuSurface>

            {/* GitHub & LinkedIn */}
            <NeuSurface variant="raised" className="p-6 space-y-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Developer Profiles
              </p>

              {/* GitHub */}
              {PROFILE.links.github ? (
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="neu-interactive flex items-center justify-between rounded-xl p-4"
                >
                  <span className="flex items-center gap-3">
                    <GitHubIcon className="h-5 w-5 text-[var(--accent)]" />
                    <span>
                      <span className="block text-sm font-bold text-[var(--text-primary)]">
                        GitHub
                      </span>
                      <span className="block text-xs text-[var(--text-secondary)]">
                        Source code &amp; repositories
                      </span>
                    </span>
                  </span>
                  <ExternalLinkIcon className="h-4 w-4 text-[var(--text-muted)]" />
                </a>
              ) : (
                <div className="neu-inset-sm flex items-center justify-between rounded-xl p-4">
                  <span className="flex items-center gap-3">
                    <GitHubIcon className="h-5 w-5 text-[var(--text-muted)]" />
                    <span>
                      <span className="block text-sm font-bold text-[var(--text-primary)]">
                        GitHub
                      </span>
                      <span className="block text-xs text-[var(--text-muted)]">
                        Profile URL pending configuration
                      </span>
                    </span>
                  </span>
                </div>
              )}

              {/* LinkedIn */}
              {PROFILE.links.linkedin ? (
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="neu-interactive flex items-center justify-between rounded-xl p-4"
                >
                  <span className="flex items-center gap-3">
                    <LinkedInIcon className="h-5 w-5 text-[var(--accent)]" />
                    <span>
                      <span className="block text-sm font-bold text-[var(--text-primary)]">
                        LinkedIn
                      </span>
                      <span className="block text-xs text-[var(--text-secondary)]">
                        Professional experience &amp; network
                      </span>
                    </span>
                  </span>
                  <ExternalLinkIcon className="h-4 w-4 text-[var(--text-muted)]" />
                </a>
              ) : (
                <div className="neu-inset-sm flex items-center justify-between rounded-xl p-4">
                  <span className="flex items-center gap-3">
                    <LinkedInIcon className="h-5 w-5 text-[var(--text-muted)]" />
                    <span>
                      <span className="block text-sm font-bold text-[var(--text-primary)]">
                        LinkedIn
                      </span>
                      <span className="block text-xs text-[var(--text-muted)]">
                        Profile URL pending configuration
                      </span>
                    </span>
                  </span>
                </div>
              )}
            </NeuSurface>
          </div>

          {/* Contact Form */}
          <NeuSurface variant="raised" className="p-6 sm:p-8 lg:col-span-7">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              Send a Message
            </h2>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              Share details about a role, project scope, or collaboration opportunity.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {/* Honeypot field for spam mitigation */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={values.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    placeholder="Your name"
                    className="neu-input w-full rounded-xl px-4 py-3 text-sm"
                  />
                  {errors.name && (
                    <p id="error-name" role="alert" className="mt-1.5 text-xs text-[var(--danger)]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={values.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="you@example.com"
                    className="neu-input w-full rounded-xl px-4 py-3 text-sm"
                  />
                  {errors.email && (
                    <p id="error-email" role="alert" className="mt-1.5 text-xs text-[var(--danger)]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  placeholder="Opportunity, project inquiry, or collaboration"
                  className="neu-input w-full rounded-xl px-4 py-3 text-sm"
                />
                {errors.subject && (
                  <p id="error-subject" role="alert" className="mt-1.5 text-xs text-[var(--danger)]">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  placeholder="Tell me about the project, timeline, or role..."
                  className="neu-input w-full resize-y rounded-xl px-4 py-3 text-sm"
                />
                {errors.message && (
                  <p id="error-message" role="alert" className="mt-1.5 text-xs text-[var(--danger)]">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <NeuButton
                  type="submit"
                  variant="accent"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </NeuButton>
              </div>

              {/* Feedback Status */}
              {status !== 'idle' && status !== 'submitting' && statusMessage && (
                <div
                  role={status === 'error' ? 'alert' : 'status'}
                  className={`rounded-xl border p-4 text-xs leading-relaxed sm:text-sm ${
                    status === 'error'
                      ? 'border-[var(--danger)]/40 bg-[var(--danger-subtle)] text-[var(--danger)]'
                      : 'border-[var(--accent-border)] bg-[var(--accent-subtle)] text-[var(--text-primary)]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {status !== 'error' && (
                      <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    )}
                    <p>{statusMessage}</p>
                  </div>

                  {preparedPayload && (
                    <div className="mt-3 flex flex-wrap gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={handleCopyPrepared}
                        className="neu-interactive inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                      >
                        <CopyIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
                        <span>{copied ? 'Copied!' : 'Copy Formatted Inquiry'}</span>
                      </button>
                      {mailtoHref && (
                        <a
                          href={mailtoHref}
                          className="neu-interactive inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
                        >
                          <MailIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
                          <span>Open in Email Client</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}
            </form>
          </NeuSurface>
        </div>
      </Container>
    </div>
  );
}
