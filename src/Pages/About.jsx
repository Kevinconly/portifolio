import { ArrowRightIcon, MapPinIcon } from '../components/Icons';
import {
  Container,
  NeuBadge,
  NeuLink,
  NeuSurface,
  SectionHeader,
} from '../components/NeuPrimitives';
import { PROFILE } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function About() {
  useDocumentMeta(
    `About — ${PROFILE.name}`,
    `Learn about ${PROFILE.name}, a Software Developer from ${PROFILE.location} with a Level 5 SOD background and focus across web, mobile, backend, and AI.`
  );

  return (
    <div className="space-y-16">
      <Container>
        {/* Intro */}
        <SectionHeader
          eyebrow="About Me"
          title={`Hi, I'm ${PROFILE.name}.`}
          description={`A Software Developer based in ${PROFILE.location}, focused on writing practical, maintainable software across web, mobile, and backend platforms.`}
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <NeuSurface variant="raised" className="p-6 sm:p-8 lg:col-span-8">
            <h3 className="text-lg font-bold text-[var(--text-primary)]">
              Background &amp; Development Journey
            </h3>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              <p>
                My foundation in software engineering started through formal technical education in
                Software Development (Level 5 SOD), where I learned how structured programming,
                database modeling, and interface design fit together in real applications.
              </p>
              <p>
                Since then, I have focused on turning practical problems into working software—building{' '}
                <strong className="font-semibold text-[var(--text-primary)]">EchoJournal</strong>{' '}
                as an offline-first mobile journaling app in Flutter, designing{' '}
                <strong className="font-semibold text-[var(--text-primary)]">SafeRide Kigali</strong>{' '}
                around web interfaces, backend APIs, and database workflows, and creating the{' '}
                <strong className="font-semibold text-[var(--text-primary)]">Nazarene Church Archive</strong>{' '}
                with React, Tailwind CSS, Node.js, and Express.
              </p>
              <p>
                Alongside full-stack and mobile engineering, I actively work with Python tools—from
                building APIs in Flask and FastAPI to exploring data processing and machine learning
                with pandas, NumPy, scikit-learn, TensorFlow, and PyTorch.
              </p>
            </div>
          </NeuSurface>

          {/* Profile & Education Snapshot */}
          <div className="space-y-6 lg:col-span-4">
            <NeuSurface variant="raised" className="p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Education
              </p>
              <h3 className="mt-2 text-base font-bold text-[var(--text-primary)]">
                {PROFILE.education.credential}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {PROFILE.education.summary}
              </p>
            </NeuSurface>

            <NeuSurface variant="raised" className="p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Location &amp; Focus
              </p>
              <p className="mt-2.5 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                <MapPinIcon className="h-4 w-4 text-[var(--accent)]" />
                <span>{PROFILE.location}</span>
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <NeuBadge>Web Applications</NeuBadge>
                <NeuBadge>Flutter Mobile</NeuBadge>
                <NeuBadge>Backend APIs</NeuBadge>
                <NeuBadge>AI &amp; Data</NeuBadge>
              </div>
            </NeuSurface>
          </div>
        </div>
      </Container>

      {/* Development Philosophy */}
      <Container>
        <SectionHeader
          eyebrow="Principles"
          title="Development Philosophy"
          description="Core engineering habits that guide how I architect and ship software."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {PROFILE.philosophy.map((item) => (
            <NeuSurface key={item.title} variant="raised" className="p-6">
              <h3 className="text-base font-bold text-[var(--text-primary)]">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.detail}
              </p>
            </NeuSurface>
          ))}
        </div>
      </Container>

      {/* Professional Interests */}
      <Container>
        <SectionHeader
          eyebrow="Focus Areas"
          title="Professional Interests"
          description="Technical domains I continuously deepen through hands-on software projects."
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROFILE.interests.map((interest) => (
            <NeuSurface key={interest.title} variant="inset" className="p-5">
              <h3 className="text-sm font-bold text-[var(--text-primary)]">{interest.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {interest.description}
              </p>
            </NeuSurface>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <NeuLink to="/projects" variant="accent">
            <span>Explore Projects</span>
            <ArrowRightIcon />
          </NeuLink>
          <NeuLink to="/skills">View Technical Skills</NeuLink>
        </div>
      </Container>
    </div>
  );
}
