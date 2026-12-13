import { Link } from 'react-router-dom';
import { ArrowRightIcon, MapPinIcon, TechIcon } from '../components/Icons';
import {
  Container,
  NeuBadge,
  NeuLink,
  NeuSurface,
  SectionHeader,
} from '../components/NeuPrimitives';
import ProjectCard from '../components/ProjectCard';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const TECHNICAL_HIGHLIGHTS = [
  {
    title: 'Web & Backend Engineering',
    description:
      'Building responsive React interfaces and structured REST APIs using Python (Flask, FastAPI) and Node.js (Express).',
    icons: ['react', 'fastapi', 'nodejs'],
  },
  {
    title: 'Mobile & Offline-First Apps',
    description:
      'Developing cross-platform Flutter applications in Dart with reliable local storage, reflection workflows, and backup support.',
    icons: ['flutter', 'dart'],
  },
  {
    title: 'Relational Data & Storage',
    description:
      'Modeling normalized SQL tables and dependable persistence layers for ride management and digital record archiving.',
    icons: ['sql', 'database'],
  },
  {
    title: 'AI & Data Processing',
    description:
      'Applying Python data libraries including pandas, NumPy, scikit-learn, TensorFlow, and PyTorch for analytical workflows.',
    icons: ['python', 'pandas', 'pytorch'],
  },
];

export default function Home() {
  useDocumentMeta(
    `${PROFILE.name} — ${PROFILE.role}`,
    `${PROFILE.name} is a Software Developer in ${PROFILE.location} building web applications, Flutter mobile apps, backend APIs, and data-driven software.`
  );

  const featuredProjects = PROJECTS.filter((project) => project.featured);

  return (
    <div className="space-y-20 sm:space-y-24">
      {/* Hero Section */}
      <section aria-labelledby="hero-heading">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Intro */}
            <div className="lg:col-span-7">
              <div className="mb-5 flex flex-wrap items-center gap-2.5">
                <NeuBadge accent>
                  <MapPinIcon className="h-3.5 w-3.5" />
                  <span>{PROFILE.location}</span>
                </NeuBadge>
                <NeuBadge>{PROFILE.role}</NeuBadge>
              </div>

              <h1
                id="hero-heading"
                className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl sm:leading-[1.12]"
              >
                {PROFILE.name}
              </h1>

              <p className="mt-4 text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
                {PROFILE.headline}
              </p>

              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
                {PROFILE.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <NeuLink to="/projects" variant="accent">
                  <span>View Projects</span>
                  <ArrowRightIcon />
                </NeuLink>
                <NeuLink to="/contact">Contact Me</NeuLink>
                <Link
                  to="/resume"
                  className="px-2 py-2 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                >
                  View Resume
                </Link>
              </div>
            </div>

            {/* Sculpted Neumorphic Developer Identity Visual */}
            <div className="lg:col-span-5">
              <NeuSurface variant="raised-lg" className="p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4 border-b border-[var(--surface-border)] pb-5">
                  <div className="flex items-center gap-4">
                    <div className="neu-inset flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl">
                      <span className="font-mono text-2xl font-bold tracking-tight text-[var(--accent)]">
                        {PROFILE.monogram}
                      </span>
                    </div>
                    <div>
                      <p className="text-base font-bold text-[var(--text-primary)]">
                        {PROFILE.name}
                      </p>
                      <p className="text-xs font-medium text-[var(--text-secondary)]">
                        {PROFILE.role}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                        {PROFILE.coordinates}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="neu-inset-sm rounded-xl p-3.5">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Qualification
                    </p>
                    <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                      {PROFILE.education.credential}
                    </p>
                  </div>

                  <div className="neu-inset-sm rounded-xl p-3.5">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Core Focus Areas
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {['Python · FastAPI · Flask', 'Flutter · Dart', 'React · Node.js', 'SQL · AI/ML'].map(
                        (item) => (
                          <span
                            key={item}
                            className="neu-raised-sm rounded-lg px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                          >
                            {item}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-1 pt-1 text-xs text-[var(--text-secondary)]">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                      <span>Available for opportunities</span>
                    </span>
                    <Link
                      to="/about"
                      className="font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)]"
                    >
                      About →
                    </Link>
                  </div>
                </div>
              </NeuSurface>
            </div>
          </div>
        </Container>
      </section>

      {/* Featured Projects */}
      <section aria-labelledby="featured-projects-heading">
        <Container>
          <SectionHeader
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Applications built across mobile, web, and backend layers—focused on practical utility, clean architecture, and dependable data handling."
            action={
              <NeuLink to="/projects">
                <span>All Projects</span>
                <ArrowRightIcon />
              </NeuLink>
            }
          />

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>

      {/* Technical Highlights */}
      <section aria-labelledby="highlights-heading">
        <Container>
          <SectionHeader
            eyebrow="Capabilities"
            title="Technical Highlights"
            description="Core disciplines spanning mobile development, web interfaces, backend APIs, databases, and applied machine learning."
            action={
              <NeuLink to="/skills">
                <span>Full Skill Breakdown</span>
                <ArrowRightIcon />
              </NeuLink>
            }
          />

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {TECHNICAL_HIGHLIGHTS.map((highlight) => (
              <NeuSurface key={highlight.title} variant="raised" className="p-6">
                <div className="flex items-center gap-3">
                  <div className="neu-inset-sm flex items-center gap-2 rounded-xl px-3 py-2 text-[var(--accent)]">
                    {highlight.icons.map((icon) => (
                      <TechIcon key={icon} name={icon} className="h-4 w-4" />
                    ))}
                  </div>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    {highlight.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {highlight.description}
                </p>
              </NeuSurface>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact Callout */}
      <section aria-label="Contact invitation">
        <Container>
          <NeuSurface variant="raised-lg" className="p-6 sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                  Collaborate
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  Looking for a dedicated software developer?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {PROFILE.availability} Let&apos;s discuss engineering roles, product builds, or technical collaborations.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <NeuLink to="/contact" variant="accent">
                  <span>Start a Conversation</span>
                  <ArrowRightIcon />
                </NeuLink>
                <NeuLink to="/resume">Review Resume</NeuLink>
              </div>
            </div>
          </NeuSurface>
        </Container>
      </section>
    </div>
  );
}
