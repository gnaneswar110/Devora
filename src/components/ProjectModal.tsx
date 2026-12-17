import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, ExternalLink, X } from 'lucide-react';
import { ProjectItem, RoutePath } from '../data/studioData';
import { MediaFrame } from './MediaFrame';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (route: RoutePath, hash?: string, service?: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onNavigate,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const details = project.demoDetails;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-dark-surface-container-lowest/90 backdrop-blur-xs"
    >
      <div className="w-full max-w-3xl max-h-[90vh] rounded-lg bg-dark-surface-container border border-dark-outline-variant overflow-hidden flex flex-col shadow-2xl">
        {/* Sticky Modal Header */}
        <div className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-dark-outline-variant bg-dark-surface-container shrink-0">
          <div className="flex items-center gap-gutter-sm font-label text-label-sm">
            <span
              className={
                project.isLive
                  ? 'text-success font-semibold'
                  : 'text-dark-primary font-semibold'
              }
            >
              {project.badge}
            </span>
            <span className="text-dark-on-surface-variant" aria-hidden="true">
              ·
            </span>
            <span className="text-dark-on-surface-variant">
              {project.category}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-dark-outline-variant bg-dark-surface-container-high text-dark-on-surface hover:text-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-150"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-gutter-lg overflow-y-auto flex flex-col gap-gutter-lg">
          {/* Dual Visual Showcase for Demo Concepts (or single hero for Live) */}
          {details ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <figure className="flex flex-col gap-gutter-xs">
                <div className="aspect-video w-full rounded overflow-hidden border border-dark-outline-variant bg-dark-surface-container-high">
                  <MediaFrame
                    src={project.image}
                    alt={project.imageAlt}
                    title={project.title}
                  />
                </div>
                <figcaption className="font-body text-body-sm text-dark-on-surface-variant">
                  {details.primaryCaption}
                </figcaption>
              </figure>

              <figure className="flex flex-col gap-gutter-xs">
                <div className="aspect-video w-full rounded overflow-hidden border border-dark-outline-variant bg-dark-surface-container-high">
                  <MediaFrame
                    src={details.secondaryImage}
                    alt={details.secondaryImageAlt}
                    title={`${project.title} detail view`}
                  />
                </div>
                <figcaption className="font-body text-body-sm text-dark-on-surface-variant">
                  {details.secondaryCaption}
                </figcaption>
              </figure>
            </div>
          ) : (
            <div className="aspect-video w-full rounded overflow-hidden border border-dark-outline-variant bg-dark-surface-container-high">
              <MediaFrame
                src={project.image}
                alt={`${project.title} preview`}
                title={project.title}
              />
            </div>
          )}

          {/* Title & Rich Overview */}
          <div className="flex flex-col gap-gutter-sm">
            <h3
              id="modal-title"
              className="font-headline text-headline-md font-semibold text-dark-on-surface"
            >
              {project.title}
            </h3>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              {details ? details.overview : project.modalDescription}
            </p>
          </div>

          {/* Metadata Strip for Demo Concepts */}
          {details && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md p-gutter-md rounded-md bg-dark-surface-container-low border border-dark-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-dark-on-surface-variant">
                  Layout Focus
                </span>
                <span className="font-title text-title-md font-semibold text-dark-on-surface">
                  {details.layoutFocus}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-dark-on-surface-variant">
                  Ideal For
                </span>
                <span className="font-title text-title-md font-semibold text-dark-on-surface">
                  {details.targetAudience}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-dark-on-surface-variant">
                  Typical Build
                </span>
                <span className="font-title text-title-md font-semibold text-dark-primary tabular-nums">
                  {details.timeline}
                </span>
              </div>
            </div>
          )}

          {/* Key Features Demonstrated */}
          {details && (
            <div className="flex flex-col gap-gutter-sm">
              <h4 className="font-label text-label-lg text-dark-on-surface">
                What This Concept Demonstrates
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                {details.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-gutter-sm p-gutter-sm rounded bg-dark-surface-container-low border border-dark-outline-variant font-body text-body-sm text-dark-on-surface-variant"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-success shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm border-t border-dark-outline-variant">
            {project.isLive && project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-lg py-2.5 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-label-lg hover:opacity-90 transition-opacity duration-150 whitespace-nowrap"
              >
                <span>Visit Live Site</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            )}

            {project.caseStudyRoute && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate(project.caseStudyRoute!);
                }}
                className="inline-flex items-center gap-gutter-xs px-gutter-lg py-2.5 rounded border border-dark-primary/50 bg-dark-surface-container-high text-dark-primary font-label text-label-lg hover:border-dark-primary transition-colors duration-150 whitespace-nowrap"
              >
                <span>Read Case Study</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('/consultation', undefined, project.suggestedService);
              }}
              className="inline-flex items-center gap-gutter-xs px-gutter-lg py-2.5 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-label-lg hover:opacity-90 transition-opacity duration-150 whitespace-nowrap"
            >
              <span>Request a Similar Site</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('/services');
              }}
              className="inline-flex items-center gap-gutter-xs px-gutter-lg py-2.5 rounded border border-dark-outline-variant bg-dark-surface-container-high text-dark-on-surface font-label text-label-lg hover:border-dark-primary transition-colors duration-150 whitespace-nowrap"
            >
              <span>View Packages</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
