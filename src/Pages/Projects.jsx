import { useState } from 'react';
import { Container, NeuSurface, SectionHeader } from '../components/NeuPrimitives';
import ProjectCard from '../components/ProjectCard';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const CATEGORIES = ['All', 'Mobile', 'Full-Stack Web'];

export default function Projects() {
  useDocumentMeta(
    `Projects — ${PROFILE.name}`,
    `Software engineering projects by ${PROFILE.name}, including EchoJournal (Flutter), SafeRide Kigali, and Nazarene Church Archive (React, Tailwind CSS, Node.js, Express).`
  );

  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <div className="space-y-12">
      <Container>
        <SectionHeader
          eyebrow="Portfolio"
          title="Projects"
          description="Selected mobile and full-stack web projects. Each entry includes a schematic preview, architectural scope, technical challenges, and repository availability."
        />

        {/* Interactive Category Filter */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-8 inline-flex flex-wrap gap-2 rounded-2xl p-1.5 neu-inset-sm"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isActive}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                  isActive
                    ? 'neu-raised-sm text-[var(--accent)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <NeuSurface variant="inset" className="mt-10 p-5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
          <strong className="font-semibold text-[var(--text-primary)]">Asset Note:</strong>{' '}
          Project previews currently display UI schematics reflecting each application&apos;s
          documented modules. Actual application screenshots and public repository URLs will be
          attached here as builds are published.
        </NeuSurface>
      </Container>
    </div>
  );
}
