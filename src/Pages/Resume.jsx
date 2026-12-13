import { Link } from 'react-router-dom';
import { DownloadIcon, MapPinIcon, PrinterIcon } from '../components/Icons';
import {
  Container,
  NeuBadge,
  NeuButton,
  NeuSurface,
  SectionHeader,
} from '../components/NeuPrimitives';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES } from '../data/skills';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function Resume() {
  useDocumentMeta(
    `Resume — ${PROFILE.name}`,
    `Curriculum Vitae of ${PROFILE.name}, Software Developer in ${PROFILE.location}. Level 5 SOD qualification, technical stack, and project experience.`
  );

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-10">
      <Container>
        <SectionHeader
          eyebrow="Curriculum Vitae"
          title="Resume"
          description="Structured summary of education, technical qualifications, and hands-on software projects."
          action={
            <div className="no-print flex flex-wrap gap-2.5">
              <a
                href="/Kevin-Sezerano-CV.pdf"
                download="Kevin-Sezerano-CV.pdf"
                className="neu-btn-accent inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
              >
                <DownloadIcon />
                <span>Download CV (PDF)</span>
              </a>
              <NeuButton onClick={handlePrint}>
                <PrinterIcon />
                <span>Print Resume</span>
              </NeuButton>
            </div>
          }
        />

        <NeuSurface variant="raised-lg" className="mt-8 p-6 sm:p-10 space-y-8">
          {/* Resume Header */}
          <div className="flex flex-col gap-4 border-b border-[var(--surface-border)] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl">
                {PROFILE.name}
              </h2>
              <p className="mt-1 text-base font-semibold text-[var(--accent)]">
                {PROFILE.role}
              </p>
            </div>
            <div className="text-sm text-[var(--text-secondary)] sm:text-right">
              <p className="inline-flex items-center gap-1.5 font-medium">
                <MapPinIcon className="h-4 w-4 text-[var(--accent)]" />
                <span>{PROFILE.location}</span>
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {PROFILE.availability}
              </p>
            </div>
          </div>

          {/* Education */}
          <section aria-labelledby="resume-education">
            <h3
              id="resume-education"
              className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]"
            >
              Education &amp; Academic Credential
            </h3>
            <div className="mt-3 neu-inset rounded-2xl p-5">
              <p className="text-base font-bold text-[var(--text-primary)]">
                {PROFILE.education.credential}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {PROFILE.education.summary}
              </p>
            </div>
          </section>

          {/* Technical Qualifications */}
          <section aria-labelledby="resume-skills">
            <h3
              id="resume-skills"
              className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]"
            >
              Technical Qualifications
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {SKILL_CATEGORIES.map((category) => (
                <div key={category.id} className="neu-inset-sm rounded-xl p-4">
                  <h4 className="text-sm font-bold text-[var(--text-primary)]">
                    {category.title}
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {category.items.map((item) => (
                      <NeuBadge key={`${category.id}-${item.name}`}>{item.name}</NeuBadge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Projects & Relevant Experience */}
          <section aria-labelledby="resume-projects">
            <h3
              id="resume-projects"
              className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]"
            >
              Projects &amp; Practical Experience
            </h3>
            <div className="mt-4 space-y-4">
              {PROJECTS.map((project) => (
                <article key={project.slug} className="neu-inset rounded-2xl p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base font-bold text-[var(--text-primary)]">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="hover:text-[var(--accent)] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h4>
                    <span className="font-mono text-xs text-[var(--accent)]">
                      {project.technologies.join(' · ')}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">
                    {project.summary}
                  </p>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {project.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* Certifications & Achievements */}
          <section aria-labelledby="resume-certifications">
            <h3
              id="resume-certifications"
              className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]"
            >
              Certifications &amp; Core Interests
            </h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="neu-inset-sm rounded-xl p-4">
                <h4 className="text-sm font-bold text-[var(--text-primary)]">
                  Verified Qualification
                </h4>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                  Software Development — Level 5 SOD Secondary School Graduate Credential.
                </p>
              </div>
              <div className="neu-inset-sm rounded-xl p-4">
                <h4 className="text-sm font-bold text-[var(--text-primary)]">
                  Engineering Domains
                </h4>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                  {PROFILE.interests.map((i) => i.title).join(', ')}.
                </p>
              </div>
            </div>
          </section>
        </NeuSurface>
      </Container>
    </div>
  );
}
