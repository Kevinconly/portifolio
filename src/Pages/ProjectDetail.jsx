import { Link, useParams } from 'react-router-dom';
import { DeviceMockup } from '../components/DeviceMockup';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ExternalLinkIcon,
  GitHubIcon,
} from '../components/Icons';
import {
  Container,
  NeuBadge,
  NeuLink,
  NeuSurface,
} from '../components/NeuPrimitives';
import { PROFILE } from '../data/profile';
import { PROJECTS, getProjectBySlug } from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  useDocumentMeta(
    project ? `${project.title} — ${PROFILE.name}` : `Project Not Found — ${PROFILE.name}`,
    project ? project.summary : 'Requested project case study could not be found.'
  );

  if (!project) {
    return (
      <Container>
        <NeuSurface variant="raised" className="mx-auto max-w-xl p-8 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
            Not Found
          </p>
          <h1 className="mt-2 text-2xl font-bold text-[var(--text-primary)]">
            Project not found
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            The project you requested does not exist or may have moved.
          </p>
          <div className="mt-6 flex justify-center">
            <NeuLink to="/projects" variant="accent">
              <ArrowLeftIcon />
              <span>Back to Projects</span>
            </NeuLink>
          </div>
        </NeuSurface>
      </Container>
    );
  }

  const currentIndex = PROJECTS.findIndex((item) => item.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div className="space-y-12">
      <Container>
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>Back to All Projects</span>
          </Link>
        </div>

        {/* Hero / Overview */}
        <NeuSurface variant="raised-lg" className="p-6 sm:p-10">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <NeuBadge accent>{project.category}</NeuBadge>
                <NeuBadge>
                  {project.mockupType === 'mobile' ? 'Mobile Application' : 'Web Platform'}
                </NeuBadge>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                {project.title}
              </h1>
              <p className="mt-2 text-base font-medium text-[var(--accent)]">
                {project.tagline}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {project.summary}
              </p>

              {/* Tech Stack */}
              <div className="mt-6">
                <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Technologies Used
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <NeuBadge key={tech}>{tech}</NeuBadge>
                  ))}
                </div>
              </div>

              {/* Repository & Demo Availability */}
              <div className="mt-7 flex flex-wrap gap-3">
                {project.repoUrl ? (
                  <NeuLink
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    variant="accent"
                  >
                    <GitHubIcon />
                    <span>View Repository</span>
                  </NeuLink>
                ) : (
                  <div className="neu-inset-sm inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)]">
                    <GitHubIcon className="h-4 w-4 text-[var(--text-muted)]" />
                    <span>{project.repoStatus}</span>
                  </div>
                )}

                {project.demoUrl ? (
                  <NeuLink
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <ExternalLinkIcon />
                    <span>Live Demo</span>
                  </NeuLink>
                ) : (
                  <div className="neu-inset-sm inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)]">
                    <ExternalLinkIcon className="h-4 w-4 text-[var(--text-muted)]" />
                    <span>{project.demoStatus}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <DeviceMockup project={project} />
            </div>
          </div>
        </NeuSurface>

        {/* Problem & Key Features */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <NeuSurface variant="raised" className="p-6 sm:p-7 lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Context
            </p>
            <h2 className="mt-2 text-xl font-bold text-[var(--text-primary)]">
              Problem Being Solved
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.problem}
            </p>
          </NeuSurface>

          <NeuSurface variant="raised" className="p-6 sm:p-7 lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Capabilities
            </p>
            <h2 className="mt-2 text-xl font-bold text-[var(--text-primary)]">
              Important Features
            </h2>
            <ul className="mt-4 space-y-3">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="neu-inset-sm flex items-start gap-3 rounded-xl p-3.5 text-sm text-[var(--text-secondary)]"
                >
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </NeuSurface>
        </div>

        {/* Development Challenges & Solutions */}
        <NeuSurface variant="raised" className="mt-8 p-6 sm:p-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            Engineering Notes
          </p>
          <h2 className="mt-2 text-xl font-bold text-[var(--text-primary)]">
            Development Challenges &amp; Solutions
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {project.challenges.map((item) => (
              <div key={item.challenge} className="neu-inset rounded-2xl p-5 space-y-3">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Challenge
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    {item.challenge}
                  </p>
                </div>
                <div className="border-t border-[var(--surface-border)] pt-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                    Approach
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </NeuSurface>

        {/* Next Project Navigation */}
        {nextProject && (
          <div className="mt-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <NeuLink to="/projects">
              <ArrowLeftIcon />
              <span>All Projects</span>
            </NeuLink>
            <NeuLink to={`/projects/${nextProject.slug}`} variant="accent">
              <span>Next: {nextProject.title}</span>
              <ArrowRightIcon />
            </NeuLink>
          </div>
        )}
      </Container>
    </div>
  );
}
