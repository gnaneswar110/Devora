import { useState } from 'react';
import { Menu, ShieldCheck, X } from 'lucide-react';
import { RoutePath } from '../data/studioData';

interface HeaderProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath, hash?: string) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (route: RoutePath, hash?: string) => {
    setMobileOpen(false);
    onNavigate(route, hash);
  };

  const navLinkClass = (isActive: boolean) =>
    `font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ${
      isActive
        ? 'text-dark-primary'
        : 'text-dark-on-surface-variant hover:text-dark-primary'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-dark-surface-container-lowest border-b border-dark-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark (1 line) */}
        <button
          type="button"
          onClick={() => handleLinkClick('/', 'home')}
          className="inline-flex items-center gap-gutter-sm text-dark-on-surface hover:text-dark-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-dark-primary-container text-dark-on-primary-container shrink-0">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="font-headline text-title-lg font-semibold text-dark-on-surface whitespace-nowrap">
            DEVORA // ANON
          </span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-gutter-lg"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('/', 'home')}
            className={navLinkClass(currentRoute === '/')}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('/services')}
            className={navLinkClass(currentRoute === '/services')}
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('/', 'portfolio')}
            className={navLinkClass(false)}
          >
            Portfolio
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('/case-study/aurelia-estate')}
            className={navLinkClass(
              currentRoute.startsWith('/case-study/')
            )}
          >
            Case Study
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('/', 'process')}
            className={navLinkClass(false)}
          >
            Process
          </button>
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          {currentRoute === '/consultation' ? (
            <button
              type="button"
              onClick={() => handleLinkClick('/', 'portfolio')}
              className="hidden sm:inline-flex items-center justify-center px-gutter-lg py-2.5 rounded border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface font-label text-label-lg hover:bg-dark-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              View Portfolio
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleLinkClick('/consultation')}
              className="hidden sm:inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-opacity duration-150 whitespace-nowrap shrink-0"
            >
              Hire Me
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:bg-dark-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-150"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-dark-outline-variant bg-dark-surface-container-low px-gutter-lg py-gutter-md"
        >
          <div className="flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={() => handleLinkClick('/', 'home')}
              className="py-2 text-left font-label text-label-lg text-dark-on-surface hover:text-dark-primary"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('/', 'about')}
              className="py-2 text-left font-label text-label-lg text-dark-on-surface hover:text-dark-primary"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('/services')}
              className={`py-2 text-left font-label text-label-lg ${
                currentRoute === '/services'
                  ? 'text-dark-primary'
                  : 'text-dark-on-surface hover:text-dark-primary'
              }`}
            >
              Services &amp; Packages
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('/', 'portfolio')}
              className="py-2 text-left font-label text-label-lg text-dark-on-surface hover:text-dark-primary"
            >
              Portfolio
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('/case-study/aurelia-estate')}
              className={`py-2 text-left font-label text-label-lg ${
                currentRoute === '/case-study/aurelia-estate'
                  ? 'text-dark-primary'
                  : 'text-dark-on-surface hover:text-dark-primary'
              }`}
            >
              Case Study
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('/', 'process')}
              className="py-2 text-left font-label text-label-lg text-dark-on-surface hover:text-dark-primary"
            >
              My Process
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('/consultation')}
              className="mt-gutter-sm inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-label-lg"
            >
              Hire Me
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
