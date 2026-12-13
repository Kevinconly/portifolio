import { ArrowLeftIcon } from '../components/Icons';
import { Container, NeuLink, NeuSurface } from '../components/NeuPrimitives';
import { PROFILE } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function NotFound() {
  useDocumentMeta(`Page Not Found — ${PROFILE.name}`, 'The requested page could not be found.');

  return (
    <Container>
      <NeuSurface variant="raised" className="mx-auto max-w-lg p-8 text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          404
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[var(--text-primary)]">
          Page not found
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          The page you tried to open does not exist on this portfolio.
        </p>
        <div className="mt-6 flex justify-center">
          <NeuLink to="/" variant="accent">
            <ArrowLeftIcon />
            <span>Return Home</span>
          </NeuLink>
        </div>
      </NeuSurface>
    </Container>
  );
}
