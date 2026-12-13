import { ArrowRightIcon, TechIcon } from '../components/Icons';
import {
  Container,
  NeuLink,
  NeuSurface,
  SectionHeader,
} from '../components/NeuPrimitives';
import { PROFILE } from '../data/profile';
import { SKILL_CATEGORIES } from '../data/skills';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function Skills() {
  useDocumentMeta(
    `Skills — ${PROFILE.name}`,
    `Technical skills of ${PROFILE.name} across programming languages, frontend, backend, mobile development with Flutter, databases, machine learning, and developer tooling.`
  );

  return (
    <div className="space-y-12">
      <Container>
        <SectionHeader
          eyebrow="Technical Stack"
          title="Skills & Capabilities"
          description="Technologies and tools I use across application development, backend engineering, data workflows, and version control—presented directly without inflated proficiency bars."
          action={
            <NeuLink to="/projects">
              <span>See Applied Projects</span>
              <ArrowRightIcon />
            </NeuLink>
          }
        />

        <div className="mt-10 space-y-8">
          {SKILL_CATEGORIES.map((category) => (
            <section key={category.id} aria-labelledby={`skill-cat-${category.id}`}>
              <NeuSurface variant="raised" className="p-6 sm:p-7">
                <div className="border-b border-[var(--surface-border)] pb-4">
                  <h3
                    id={`skill-cat-${category.id}`}
                    className="text-lg font-bold text-[var(--text-primary)]"
                  >
                    {category.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {category.description}
                  </p>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {category.items.map((skill) => (
                    <div
                      key={`${category.id}-${skill.name}`}
                      className="neu-inset-sm flex items-start gap-3.5 rounded-xl p-4"
                    >
                      <div className="neu-raised-sm flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[var(--accent)]">
                        <TechIcon name={skill.icon} className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[var(--text-primary)]">
                          {skill.name}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {skill.note}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </NeuSurface>
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
}
