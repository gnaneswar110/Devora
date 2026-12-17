import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Filter,
  Flag,
  Gauge,
  LayoutGrid,
  Lightbulb,
  MapPin,
  ShoppingCart,
  Smartphone,
  Utensils,
} from 'lucide-react';
import {
  CASE_STUDIES,
  CaseStudyDeliverable,
  CaseStudySlug,
  PROJECTS,
  RoutePath,
} from '../data/studioData';
import { MediaFrame } from '../components/MediaFrame';

interface CaseStudyPageProps {
  caseStudyId: CaseStudySlug;
  onNavigate: (route: RoutePath, hash?: string, service?: string) => void;
}

const DELIVERABLE_ICONS: Record<CaseStudyDeliverable['icon'], typeof LayoutGrid> = {
  'layout-grid': LayoutGrid,
  smartphone: Smartphone,
  gauge: Gauge,
  'shopping-cart': ShoppingCart,
  filter: Filter,
  utensils: Utensils,
  'map-pin': MapPin,
};

export function CaseStudyPage({ caseStudyId, onNavigate }: CaseStudyPageProps) {
  const study = CASE_STUDIES[caseStudyId] || CASE_STUDIES['aurelia-estate'];
  const otherLive = PROJECTS.filter(
    (p) => p.group === 'live' && p.caseStudyRoute !== study.route
  );

  return (
    <div className="flex-1 flex flex-col">
      {/* Contextual Detail Header */}
      <header className="sticky top-0 z-40 bg-dark-surface-container-lowest border-b border-dark-outline-variant">
        <div className="max-w-6xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => onNavigate('/', 'portfolio')}
            className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </button>

          <span className="hidden sm:inline font-title text-title-md font-semibold text-dark-on-surface whitespace-nowrap">
            {study.headerTitle}
          </span>

          <a
            href={study.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-gutter-xs px-3 sm:px-gutter-md py-2 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-label-lg hover:opacity-90 transition-opacity duration-150 whitespace-nowrap"
          >
            <span>Visit Live Site</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Case Study Hero */}
        <section className="py-section bg-dark-surface border-b border-dark-outline-variant">
          <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-md max-w-3xl">
              <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-sm">
                <span className="text-success font-semibold">Live Website</span>
                <span
                  className="text-dark-on-surface-variant"
                  aria-hidden="true"
                >
                  ·
                </span>
                <span className="text-dark-primary">{study.categoryLabel}</span>
              </div>

              <h1 className="font-headline text-display-lg-mobile md:text-display-lg font-bold text-dark-on-surface text-balance">
                {study.headline}
              </h1>

              <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
                {study.subheadline}
              </p>
            </div>

            {/* Metadata Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-dark-on-surface-variant">
                  Project Type
                </span>
                <span className="font-title text-title-md font-semibold text-dark-on-surface">
                  {study.projectType}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-dark-on-surface-variant">
                  Industry
                </span>
                <span className="font-title text-title-md font-semibold text-dark-on-surface">
                  {study.industry}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-dark-on-surface-variant">
                  Tech Stack
                </span>
                <span className="font-title text-title-md font-semibold text-dark-on-surface">
                  {study.techStack}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-dark-on-surface-variant">
                  Deployment
                </span>
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-title text-title-md font-semibold text-dark-primary hover:underline"
                >
                  {study.deploymentLabel}
                </a>
              </div>
            </div>

            {/* Hero Mockup Showcase */}
            <div className="rounded-lg overflow-hidden border border-dark-outline-variant bg-dark-surface-container p-gutter-sm">
              <div className="w-full aspect-video rounded-md overflow-hidden bg-dark-surface-container-high">
                <MediaFrame
                  src={study.image}
                  alt={study.imageAlt}
                  title={study.headerTitle}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Challenge & Solution */}
        <section className="py-section bg-dark-surface-container-low border-b border-dark-outline-variant">
          <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
            <article className="flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant">
              <div className="flex items-center gap-gutter-sm text-dark-primary">
                <Flag className="w-5 h-5" aria-hidden="true" />
                <h2 className="font-headline text-headline-md font-semibold text-dark-on-surface">
                  The Objective
                </h2>
              </div>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                {study.objective}
              </p>
            </article>

            <article className="flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant">
              <div className="flex items-center gap-gutter-sm text-dark-secondary">
                <Lightbulb className="w-5 h-5" aria-hidden="true" />
                <h2 className="font-headline text-headline-md font-semibold text-dark-on-surface">
                  Design &amp; Technical Approach
                </h2>
              </div>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                {study.approach}
              </p>
            </article>
          </div>
        </section>

        {/* Key Deliverables */}
        <section className="py-section bg-dark-surface border-b border-dark-outline-variant">
          <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-label text-label-sm text-dark-primary">
                Implementation
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-dark-on-surface">
                Key Deliverables &amp; Features
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              {study.deliverables.map((item) => {
                const Icon = DELIVERABLE_ICONS[item.icon];
                const iconColor =
                  item.accent === 'success'
                    ? 'text-success'
                    : item.accent === 'secondary'
                      ? 'text-dark-secondary'
                      : 'text-dark-primary';

                return (
                  <article
                    key={item.title}
                    className="flex flex-col gap-gutter-sm p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant"
                  >
                    <Icon className={`w-6 h-6 ${iconColor}`} aria-hidden="true" />
                    <h3 className="font-headline text-title-lg font-semibold text-dark-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-sm text-dark-on-surface-variant">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Other Live Projects + CTA */}
        <section className="py-section bg-dark-surface-container-low">
          <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md p-gutter-xl rounded-lg bg-dark-surface-container border border-dark-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md font-semibold text-dark-on-surface">
                  Need a similar website for your business?
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  Let&apos;s discuss your goals and build a clean, modern site
                  tailored to your brand.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onNavigate('/consultation', undefined, study.suggestedService)
                }
                className="shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-label-lg hover:opacity-90 transition-opacity duration-150 whitespace-nowrap"
              >
                <span>Start a Similar Project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <h3 className="font-headline text-title-lg font-semibold text-dark-on-surface">
                Explore Other Live Case Studies
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                {otherLive.map((project) => (
                  <div
                    key={project.id}
                    className="flex items-center justify-between gap-gutter-md p-gutter-md rounded-md bg-dark-surface-container border border-dark-outline-variant hover:border-dark-primary transition-colors duration-150"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        project.caseStudyRoute &&
                        onNavigate(project.caseStudyRoute)
                      }
                      className="flex items-center gap-gutter-md text-left flex-1 min-w-0"
                    >
                      <div className="w-24 h-16 rounded overflow-hidden shrink-0 bg-dark-surface-container-high">
                        <MediaFrame
                          src={project.image}
                          alt={`${project.title} preview`}
                          title={project.title}
                        />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="font-label text-label-sm text-dark-primary truncate">
                          {project.badge} · {project.category}
                        </span>
                        <span className="font-title text-title-md font-semibold text-dark-on-surface truncate">
                          {project.title}
                        </span>
                        <span className="font-label text-label-sm text-dark-on-surface-variant mt-0.5">
                          View Case Study →
                        </span>
                      </div>
                    </button>
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.title} live site`}
                        className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded border border-dark-outline-variant bg-dark-surface-container-high text-dark-on-surface-variant hover:text-dark-primary hover:border-dark-primary transition-colors duration-150"
                      >
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
