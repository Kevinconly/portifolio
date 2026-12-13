import { Link } from 'react-router-dom';
import { PROFILE } from '../data/profile';
import { DownloadIcon, MapPinIcon } from './Icons';
import { Container, NeuSurface } from './NeuPrimitives';

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {

  return (
    <footer className="mt-20 border-t border-[var(--surface-border)] py-10">
      <Container>
        <NeuSurface variant="raised" className="p-6 sm:p-8">
          <div className="grid gap-8 md:grid-cols-3 md:items-start">
            {/* Identity */}
            <div>
              <div className="flex items-center gap-3">
                <span className="neu-inset-sm flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-bold text-[var(--accent)]">
                  {PROFILE.monogram}
                </span>
                <div>
                  <p className="text-base font-bold text-[var(--text-primary)]">
                    {PROFILE.name}
                  </p>
                  <p className="text-xs font-medium text-[var(--text-secondary)]">
                    {PROFILE.role}
                  </p>
                </div>
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                <MapPinIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{PROFILE.location}</span>
              </p>
            </div>

            {/* Navigation */}
            <nav aria-label="Footer navigation">
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Navigation
              </p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                {FOOTER_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Quick Actions */}
            <div className="flex flex-col items-start gap-3 md:items-end">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Documents &amp; Inquiries
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="/Kevin-Sezerano-CV.pdf"
                  download="Kevin-Sezerano-CV.pdf"
                  className="neu-interactive inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-[var(--text-primary)]"
                >
                  <DownloadIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>Download CV</span>
                </a>
                <Link
                  to="/contact"
                  className="neu-btn-accent inline-flex items-center rounded-xl px-4 py-2 text-xs font-semibold"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-[var(--surface-border)] pt-5 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
            <p>© {CURRENT_YEAR} {PROFILE.name}. Built with React &amp; Tailwind CSS.</p>
            <p className="font-mono">{PROFILE.education.credential}</p>
          </div>
        </NeuSurface>
      </Container>
    </footer>
  );
}
