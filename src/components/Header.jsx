import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTheme } from '../context/theme';
import { PROFILE } from '../data/profile';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';
import { Container } from './NeuPrimitives';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [openForPath, setOpenForPath] = useState(null);
  const location = useLocation();
  const menuButtonRef = useRef(null);

  const mobileOpen = openForPath === location.pathname;

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenForPath(null);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const toggleMobileMenu = () => {
    setOpenForPath((prev) => (prev === location.pathname ? null : location.pathname));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--surface-border)] bg-[var(--bg-base)]/95 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between gap-3 sm:h-[4.5rem]">
          {/* Brand identity */}
          <Link
            to="/"
            className="group flex items-center gap-3 rounded-xl py-1 pr-2 transition-opacity hover:opacity-95"
            aria-label={`${PROFILE.name} — Home`}
          >
            <span className="neu-raised-sm flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-bold tracking-tight text-[var(--accent)]">
              {PROFILE.monogram}
            </span>
            <span className="hidden flex-col sm:flex">
              <span className="text-sm font-bold leading-tight text-[var(--text-primary)]">
                {PROFILE.name}
              </span>
              <span className="text-[11px] font-medium text-[var(--text-muted)]">
                {PROFILE.role}
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:block">
            <ul className="neu-inset-sm flex items-center gap-1 rounded-2xl p-1.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `block rounded-xl px-3.5 py-1.5 text-sm font-medium transition-all duration-150 ${
                        isActive
                          ? 'neu-raised-sm font-semibold text-[var(--accent)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Theme Toggle & Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              className="neu-interactive flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              aria-pressed={theme === 'light'}
            >
              <span className="text-[var(--accent)]">
                {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
              </span>
              <span className="hidden sm:inline">
                {theme === 'dark' ? 'Light' : 'Dark'}
              </span>
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={toggleMobileMenu}
              className="neu-interactive flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-primary)] md:hidden cursor-pointer"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="pb-4 pt-1 md:hidden"
          >
            <ul className="neu-raised rounded-2xl p-2 space-y-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={() => setOpenForPath(null)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'neu-inset-sm font-semibold text-[var(--accent)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </Container>
    </header>
  );
}
