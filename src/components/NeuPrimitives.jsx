import { Link } from 'react-router-dom';

export function Container({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function NeuSurface({
  children,
  variant = 'raised',
  className = '',
  as: Component = 'div',
  ...props
}) {
  const variantClasses = {
    raised: 'neu-raised rounded-2xl',
    'raised-sm': 'neu-raised-sm rounded-xl',
    'raised-lg': 'neu-raised-lg rounded-3xl',
    inset: 'neu-inset rounded-2xl',
    'inset-sm': 'neu-inset-sm rounded-xl',
  };

  return (
    <Component className={`${variantClasses[variant] || variantClasses.raised} ${className}`} {...props}>
      {children}
    </Component>
  );
}

export function NeuBadge({ children, accent = false, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide ${
        accent
          ? 'border border-[var(--accent-border)] bg-[var(--accent-subtle)] text-[var(--accent)]'
          : 'neu-inset-sm text-[var(--text-secondary)]'
      } ${className}`}
    >
      {children}
    </span>
  );
}

export function NeuButton({
  children,
  variant = 'default',
  className = '',
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';
  const style =
    variant === 'accent'
      ? 'neu-btn-accent'
      : 'neu-interactive text-[var(--text-primary)]';

  return (
    <button type={type} className={`${base} ${style} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function NeuLink({
  children,
  to,
  href,
  variant = 'default',
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold';
  const style =
    variant === 'accent'
      ? 'neu-btn-accent'
      : 'neu-interactive text-[var(--text-primary)]';

  if (to) {
    return (
      <Link to={to} className={`${base} ${style} ${className}`} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={`${base} ${style} ${className}`} {...props}>
      {children}
    </a>
  );
}

export function SectionHeader({ eyebrow, title, description, action, className = '' }) {
  return (
    <div className={`flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${className}`}>
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            {eyebrow}
          </p>
        )}
        <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
