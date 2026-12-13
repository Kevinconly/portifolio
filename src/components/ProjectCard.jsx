import { Link } from 'react-router-dom';
import { DeviceMockup } from './DeviceMockup';
import { ArrowRightIcon } from './Icons';
import { NeuBadge, NeuSurface } from './NeuPrimitives';

export default function ProjectCard({ project }) {
  return (
    <NeuSurface
      as="article"
      variant="raised"
      className="group flex h-full flex-col justify-between p-5 sm:p-6 transition-transform duration-200 hover:-translate-y-0.5"
    >
      <div>
        {/* Device / Browser Preview */}
        <div className="mb-5">
          <DeviceMockup project={project} compact />
        </div>

        {/* Category & Status */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <NeuBadge accent>{project.category}</NeuBadge>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            {project.mockupType === 'mobile' ? 'Mobile App' : 'Web Platform'}
          </span>
        </div>

        {/* Title & Summary */}
        <h3 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
          <Link
            to={`/projects/${project.slug}`}
            className="transition-colors hover:text-[var(--accent)]"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.summary}
        </p>

        {/* Technologies */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <NeuBadge key={tech}>{tech}</NeuBadge>
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="mt-6 border-t border-[var(--surface-border)] pt-4">
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
        >
          <span>Explore Case Study</span>
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </NeuSurface>
  );
}
