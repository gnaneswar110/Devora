import { ShieldCheck } from 'lucide-react';
import { RoutePath } from '../data/studioData';

interface FooterProps {
  variant?: 'full' | 'compact';
  onNavigate: (route: RoutePath, hash?: string, service?: string) => void;
}

export function Footer({ variant = 'full', onNavigate }: FooterProps) {
  if (variant === 'compact') {
    return (
      <footer className="bg-dark-surface-container-lowest border-t border-dark-outline-variant py-gutter-xl">
        <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-dark-on-surface-variant">
            © 2026 DEVORA // ANON. All rights reserved.
          </p>
          <div className="flex items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => onNavigate('/', 'home')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-150 whitespace-nowrap"
            >
              Portfolio Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-150 whitespace-nowrap"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/case-study/aurelia-estate')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-150 whitespace-nowrap"
            >
              Case Study
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/consultation')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-150 whitespace-nowrap"
            >
              Contact
            </button>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-dark-surface-container-lowest text-dark-on-surface border-t border-dark-outline-variant py-gutter-xl">
      <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg">
          <div className="md:col-span-5 flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('/', 'home')}
              className="inline-flex items-center gap-gutter-sm text-dark-on-surface self-start hover:text-dark-primary transition-colors duration-150"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-dark-primary-container text-dark-on-primary-container">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-headline text-title-lg font-semibold text-dark-on-surface">
                DEVORA // ANON
              </span>
            </button>
            <p className="font-body text-body-sm text-dark-on-surface-variant max-w-sm">
              Anonymous freelance web studio building modern, responsive, and
              user-friendly websites for businesses, startups, and
              entrepreneurs.
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-lg text-dark-on-surface">
              Navigation
            </h3>
            <ul className="flex flex-col gap-gutter-xs items-start">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/', 'home')}
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/', 'about')}
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary"
                >
                  Services &amp; Packages
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/', 'portfolio')}
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/case-study/aurelia-estate')}
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary"
                >
                  Case Study
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/', 'process')}
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary"
                >
                  My Process
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-lg text-dark-on-surface">
              Services
            </h3>
            <ul className="flex flex-col gap-gutter-xs items-start">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/consultation', undefined, 'Business Website')
                  }
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary"
                >
                  Business Websites
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/consultation', undefined, 'Landing Page')
                  }
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary"
                >
                  Landing Pages
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/consultation', undefined, 'Portfolio Website')
                  }
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary"
                >
                  Portfolio Websites
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/consultation', undefined, 'E-commerce Store')
                  }
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary"
                >
                  E-commerce Stores
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary"
                >
                  Packages &amp; Pricing
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-lg text-dark-on-surface">
              Connect
            </h3>
            <ul className="flex flex-col gap-gutter-xs items-start">
              <li>
                <a
                  href="mailto:hello@devorastudio.example.com"
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary"
                >
                  Studio Email
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/15550192834"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/consultation')}
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary"
                >
                  Book a Consultation
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-dark-outline-variant flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-dark-on-surface-variant">
            © 2026 DEVORA // ANON. All rights reserved.
          </p>
          <p className="font-label text-label-sm text-dark-on-surface-variant">
            Responsive Web Design &amp; Business Analytics Studio
          </p>
        </div>
      </div>
    </footer>
  );
}
