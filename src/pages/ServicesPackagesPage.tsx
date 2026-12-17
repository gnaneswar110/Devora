import { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { FAQS, PACKAGE_TIERS, RoutePath } from '../data/studioData';

interface ServicesPackagesPageProps {
  onSelectPackage: (serviceValue: string, budgetValue: string) => void;
  onNavigate: (route: RoutePath, hash?: string, service?: string) => void;
}

export function ServicesPackagesPage({
  onSelectPackage,
}: ServicesPackagesPageProps) {
  const [openFaqId, setOpenFaqId] = useState<string>('getting-started');

  return (
    <main className="flex-1">
      {/* Page Hero */}
      <section className="py-section bg-dark-surface border-b border-dark-outline-variant">
        <div className="max-w-6xl mx-auto px-gutter-lg">
          <div className="flex flex-col gap-gutter-md max-w-3xl">
            <span className="font-label text-label-sm text-dark-primary">
              Services &amp; Scope
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg font-bold text-dark-on-surface text-balance">
              Clear Packages Built Around Your Goals
            </h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
              Transparent project scopes with no hidden surprises. Every website
              is custom-built for mobile responsiveness, clean code, and
              reliable launch.
            </p>
          </div>
        </div>
      </section>

      {/* Package Tiers */}
      <section
        id="packages"
        className="py-section bg-dark-surface-container-low border-b border-dark-outline-variant"
      >
        <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {PACKAGE_TIERS.map((tier) => (
            <article
              key={tier.id}
              className={`h-full flex flex-col justify-between gap-gutter-lg p-gutter-xl rounded-md bg-dark-surface-container ${
                tier.recommended
                  ? 'border-2 border-dark-primary'
                  : 'border border-dark-outline-variant'
              }`}
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span
                      className={`font-label text-label-sm ${
                        tier.accent === 'secondary'
                          ? 'text-dark-secondary'
                          : 'text-dark-primary'
                      }`}
                    >
                      {tier.kicker}
                    </span>
                    {tier.recommended && (
                      <span className="font-label text-label-sm text-dark-primary font-semibold">
                        Recommended
                      </span>
                    )}
                  </div>
                  <h2 className="font-headline text-headline-md font-semibold text-dark-on-surface">
                    {tier.name}
                  </h2>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    {tier.subtitle}
                  </p>
                </div>

                <div className="py-gutter-sm border-y border-dark-outline-variant flex items-baseline gap-gutter-xs">
                  <span className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-dark-on-surface tabular-nums">
                    {tier.price}
                  </span>
                  <span className="font-body text-body-sm text-dark-on-surface-variant">
                    {tier.priceLabel}
                  </span>
                </div>

                <ul className="flex flex-col gap-gutter-sm">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-gutter-sm font-body text-body-sm text-dark-on-surface"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-success shrink-0"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  onSelectPackage(tier.serviceValue, tier.budgetValue)
                }
                className={`inline-flex items-center justify-center px-gutter-lg py-3 rounded font-label text-label-lg transition-all duration-150 ${
                  tier.recommended
                    ? 'bg-dark-primary-container text-dark-on-primary-container hover:opacity-90'
                    : 'border border-dark-outline-variant bg-dark-surface-container-high text-dark-on-surface hover:border-dark-primary'
                }`}
              >
                {tier.ctaLabel}
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-section bg-dark-surface">
        <div className="max-w-4xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-dark-primary">
              FAQ
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-dark-on-surface">
              Common Questions
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-md bg-dark-surface-container border border-dark-outline-variant"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full flex items-center justify-between gap-gutter-md p-gutter-lg text-left"
                  >
                    <span className="font-title text-title-md font-semibold text-dark-on-surface">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp
                        className="w-5 h-5 text-dark-primary shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <ChevronDown
                        className="w-5 h-5 text-dark-primary shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-gutter-lg pb-gutter-lg">
                      <p className="font-body text-body-md text-dark-on-surface-variant">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
