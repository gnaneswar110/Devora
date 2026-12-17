import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Clock,
  Compass,
  Crosshair,
  ExternalLink,
  Layers,
  Mail,
  MessageCircle,
  MessageSquare,
  Monitor,
  MousePointerClick,
  PenTool,
  Palette,
  Quote,
  Rocket,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  Signpost,
  Smartphone,
  Terminal,
  User,
  WandSparkles,
  Wrench,
  CheckSquare,
} from 'lucide-react';
import {
  APPROACH_CARDS,
  BUDGET_OPTIONS,
  CORE_SKILLS,
  HERO_MOCKUP_IMAGE,
  PROCESS_STEPS,
  PROJECTS,
  ProjectItem,
  RoutePath,
  SERVICES,
  TESTIMONIAL_PLACEHOLDERS,
  WEBSITE_TYPE_OPTIONS,
  WHY_CHOOSE_ITEMS,
} from '../data/studioData';
import { MediaFrame } from '../components/MediaFrame';

interface PortfolioHomePageProps {
  preselectedService: string;
  onSelectProject: (project: ProjectItem) => void;
  onNavigate: (route: RoutePath, hash?: string, service?: string) => void;
}

type PortfolioFilter = 'all' | 'live' | 'demo';

const SERVICE_ICONS = {
  briefcase: Briefcase,
  'mouse-pointer-click': MousePointerClick,
  'badge-check': BadgeCheck,
  'shopping-bag': ShoppingBag,
  'wand-sparkles': WandSparkles,
  wrench: Wrench,
};

const APPROACH_ICONS = {
  layers: Layers,
  'bar-chart-3': BarChart3,
  'shield-check': ShieldCheck,
};

const PROCESS_ICONS = {
  compass: Compass,
  'pen-tool': PenTool,
  terminal: Terminal,
  'check-square': CheckSquare,
  rocket: Rocket,
};

const WHY_ICONS = {
  palette: Palette,
  smartphone: Smartphone,
  signpost: Signpost,
  search: Search,
  'message-square': MessageSquare,
  crosshair: Crosshair,
  clock: Clock,
};

export function PortfolioHomePage({
  preselectedService,
  onSelectProject,
  onNavigate,
}: PortfolioHomePageProps) {
  const [filter, setFilter] = useState<PortfolioFilter>('all');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [business, setBusiness] = useState('');
  const [websiteType, setWebsiteType] = useState(preselectedService || '');
  const [budget, setBudget] = useState('');
  const [details, setDetails] = useState('');
  const [feedback, setFeedback] = useState<{
    type: 'error' | 'success';
    message: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setWebsiteType(preselectedService);
    }
  }, [preselectedService]);

  const handleLearnMore = (serviceValue: string) => {
    setWebsiteType(serviceValue);
    setFeedback(null);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedType = websiteType.trim();
    const trimmedDetails = details.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !emailValid || !trimmedType || !trimmedDetails) {
      setFeedback({
        type: 'error',
        message:
          'Please complete your name, a valid email address, website type, and project details.',
      });
      return;
    }

    try {
      const existing = JSON.parse(
        localStorage.getItem('devora_inquiries') || '[]'
      );
      const entry = {
        id: Date.now(),
        name: trimmedName,
        email: trimmedEmail,
        business: business.trim(),
        websiteType: trimmedType,
        budget,
        details: trimmedDetails,
        submittedAt: new Date().toISOString(),
      };
      localStorage.setItem(
        'devora_inquiries',
        JSON.stringify([entry, ...existing].slice(0, 5))
      );
    } catch {
      // Ignore storage quota errors cleanly
    }

    setFeedback({
      type: 'success',
      message: `Thank you, ${trimmedName}! Your ${trimmedType} project inquiry has been saved and prepared for review.`,
    });
    setName('');
    setEmail('');
    setBusiness('');
    setWebsiteType('');
    setBudget('');
    setDetails('');
  };

  const liveProjects = PROJECTS.filter((p) => p.group === 'live');
  const demoProjects = PROJECTS.filter((p) => p.group === 'demo');

  return (
    <main className="flex-1">
      {/* 1. Hero Section */}
      <section
        id="home"
        className="py-section bg-dark-surface text-dark-on-surface border-b border-dark-outline-variant"
      >
        <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
            <p className="font-label text-label-sm text-dark-primary">
              Available for Freelance Projects · Anonymous Studio Delivery
            </p>

            <h1 className="font-headline text-display-lg-mobile md:text-display-lg font-bold text-dark-on-surface text-balance">
              I Build Modern Websites That Help Businesses{' '}
              <span className="text-dark-primary">Grow.</span>
            </h1>

            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Helping businesses, startups and entrepreneurs establish a powerful
              online presence through professional, responsive and user-friendly
              websites.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate('/consultation')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-opacity duration-150 whitespace-nowrap"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('portfolio');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface font-label text-label-lg hover:bg-dark-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-150 whitespace-nowrap"
              >
                <span>View My Work</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="card-3d rounded-lg overflow-hidden border border-dark-outline-variant bg-dark-surface-container p-gutter-sm">
              <div className="w-full aspect-video rounded-md overflow-hidden border border-dark-outline-variant bg-dark-surface-container-high">
                <MediaFrame
                  src={HERO_MOCKUP_IMAGE}
                  alt="Modern laptop displaying web development code and analytics interface"
                  title="DEVORA // ANON Studio Showcase"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Me Section */}
      <section
        id="about"
        className="py-section bg-dark-surface-container-low border-b border-dark-outline-variant"
      >
        <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-dark-primary">
                About Me
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-dark-on-surface text-balance">
                A Little About Me
              </h2>
            </div>

            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              I&apos;m a freelance web developer passionate about creating
              beautiful, functional and user-friendly websites. I help
              businesses build their online presence with modern web
              technologies, business analytics insights, and creative solutions.
            </p>

            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md font-semibold text-dark-on-surface">
                Core Technologies &amp; Capabilities
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
                {CORE_SKILLS.map((skill) => (
                  <div
                    key={skill}
                    className="px-3 py-2 rounded bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm text-dark-on-surface text-center truncate"
                    title={skill}
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 gap-gutter-md">
            {APPROACH_CARDS.map((card) => {
              const Icon = APPROACH_ICONS[card.icon];
              return (
                <article
                  key={card.id}
                  className="flex flex-col gap-gutter-xs p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant"
                >
                  <div
                    className={`flex items-center gap-gutter-sm ${
                      card.accent === 'success'
                        ? 'text-success'
                        : 'text-dark-primary'
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <h3 className="font-title text-title-md font-semibold text-dark-on-surface">
                      {card.title}
                    </h3>
                  </div>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Services Section */}
      <section
        id="services"
        className="py-section bg-dark-surface text-dark-on-surface border-b border-dark-outline-variant"
      >
        <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-label text-label-sm text-dark-primary">
                Services
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-dark-on-surface text-balance">
                What I Can Do For Your Business
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                Tailored web design and development services focused on clarity,
                usability, and helping your business stand out online.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="self-start md:self-auto inline-flex items-center gap-gutter-xs px-gutter-lg py-2.5 rounded border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface font-label text-label-lg hover:border-dark-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>View Packages &amp; Pricing</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.icon];
              return (
                <article
                  key={service.id}
                  className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant hover:border-dark-primary transition-colors duration-150"
                >
                  <div className="flex flex-col gap-gutter-md">
                    <span
                      className={`inline-flex items-center justify-center w-11 h-11 rounded bg-dark-surface-container-high ${
                        service.accent === 'primary'
                          ? 'text-dark-primary'
                          : 'text-dark-on-surface-variant'
                      }`}
                    >
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col gap-gutter-xs">
                      <h3 className="font-headline text-title-lg font-semibold text-dark-on-surface">
                        {service.title}
                      </h3>
                      <p className="font-body text-body-md text-dark-on-surface-variant">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <footer className="pt-gutter-sm border-t border-dark-outline-variant flex items-center justify-between gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => handleLearnMore(service.serviceValue)}
                      className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-dark-primary hover:underline whitespace-nowrap"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>

          {/* Business Analytics & Insights Highlight */}
          <article className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg p-gutter-lg rounded-md bg-dark-surface-container border border-dark-primary/50 transition-colors duration-150">
            <div className="flex items-start gap-gutter-md">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded bg-dark-surface-container-high text-dark-primary shrink-0">
                <Monitor className="w-6 h-6" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-lg font-semibold text-dark-on-surface">
                  Business Analytics &amp; Performance Insights
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant max-w-2xl">
                  Track visitor behavior, traffic sources, and key conversion
                  actions with clear analytics setup so you can understand how
                  your website supports your business.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleLearnMore('Business Analytics')}
              className="shrink-0 inline-flex items-center gap-gutter-xs px-gutter-lg py-2.5 rounded border border-dark-primary/50 bg-dark-surface-container-high font-label text-label-lg text-dark-primary hover:border-dark-primary transition-colors duration-150 whitespace-nowrap"
            >
              <span>Add Analytics</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </article>
        </div>
      </section>

      {/* 4. Portfolio / My Work Section */}
      <section
        id="portfolio"
        className="py-section bg-dark-surface-container-low border-b border-dark-outline-variant"
      >
        <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-label text-label-sm text-dark-primary">
                Portfolio
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-dark-on-surface text-balance">
                Some of My Recent Work
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                Explore live websites I have built alongside clearly labelled
                demonstration concepts across key industries.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter portfolio projects"
              className="inline-flex flex-wrap items-center gap-gutter-xs p-1 rounded bg-dark-surface-container border border-dark-outline-variant"
            >
              {(
                [
                  { id: 'all', label: 'All Work' },
                  { id: 'live', label: 'My Live Websites' },
                  { id: 'demo', label: 'Demo Concepts' },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`px-3.5 py-2 rounded-sm font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-dark-primary-container text-dark-on-primary-container'
                        : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subsection: Live Developer Websites */}
          {(filter === 'all' || filter === 'live') && (
            <div className="flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-sm">
                <h3 className="font-headline text-headline-md font-semibold text-dark-on-surface">
                  My Live Developer Websites
                </h3>
                <span className="font-label text-label-sm text-dark-on-surface-variant tabular-nums">
                  3 Deployed Projects
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
                {liveProjects.map((project) => (
                  <article
                    key={project.id}
                    className="h-full flex flex-col justify-between rounded-md overflow-hidden bg-dark-surface-container border border-dark-outline-variant hover:border-dark-primary transition-colors duration-150"
                  >
                    <div className="flex flex-col">
                      <div className="relative aspect-video bg-dark-surface-container-high overflow-hidden">
                        <MediaFrame
                          src={project.image}
                          alt={project.imageAlt}
                          title={project.title}
                        />
                      </div>
                      <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                        <div className="flex items-center gap-gutter-sm font-label text-label-sm">
                          <span className="text-dark-primary">
                            {project.category}
                          </span>
                          <span
                            className="text-dark-on-surface-variant"
                            aria-hidden="true"
                          >
                            ·
                          </span>
                          <span className="text-success">{project.badge}</span>
                        </div>
                        <h4 className="font-headline text-title-lg font-semibold text-dark-on-surface">
                          {project.title}
                        </h4>
                        <p className="font-body text-body-sm text-dark-on-surface-variant">
                          {project.summary}
                        </p>
                      </div>
                    </div>

                    <footer className="px-gutter-lg py-gutter-md border-t border-dark-outline-variant flex items-center justify-between gap-gutter-sm">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-dark-primary hover:underline whitespace-nowrap"
                      >
                        <span>Visit Live Site</span>
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          if (project.caseStudyRoute) {
                            onNavigate(project.caseStudyRoute);
                          } else {
                            onSelectProject(project);
                          }
                        }}
                        className="font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface whitespace-nowrap"
                      >
                        Details
                      </button>
                    </footer>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Subsection: Demo / Concept Projects */}
          {(filter === 'all' || filter === 'demo') && (
            <div className="flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-sm">
                <h3 className="font-headline text-headline-md font-semibold text-dark-on-surface">
                  Demonstration Concept Projects
                </h3>
                <span className="font-label text-label-sm text-dark-on-surface-variant tabular-nums">
                  4 Sample Concepts
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
                {demoProjects.map((project) => (
                  <article
                    key={project.id}
                    className="h-full flex flex-col justify-between rounded-md overflow-hidden bg-dark-surface-container border border-dark-outline-variant hover:border-dark-primary transition-colors duration-150"
                  >
                    <div className="flex flex-col">
                      <div className="relative aspect-video bg-dark-surface-container-high overflow-hidden">
                        <MediaFrame
                          src={project.image}
                          alt={project.imageAlt}
                          title={project.title}
                        />
                      </div>
                      <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                        <div className="flex items-center gap-gutter-sm font-label text-label-sm">
                          <span className="text-dark-secondary">
                            {project.category}
                          </span>
                          <span
                            className="text-dark-on-surface-variant"
                            aria-hidden="true"
                          >
                            ·
                          </span>
                          <span className="text-dark-primary">
                            {project.badge}
                          </span>
                        </div>
                        <h4 className="font-headline text-title-lg font-semibold text-dark-on-surface">
                          {project.title}
                        </h4>
                        <p className="font-body text-body-sm text-dark-on-surface-variant">
                          {project.summary}
                        </p>
                      </div>
                    </div>

                    <footer className="px-gutter-lg py-gutter-md border-t border-dark-outline-variant flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-dark-primary hover:underline whitespace-nowrap"
                      >
                        <span>View Project</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </footer>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. My Development Process */}
      <section
        id="process"
        className="py-section bg-dark-surface text-dark-on-surface border-b border-dark-outline-variant"
      >
        <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-sm text-dark-primary">
              My Process
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-dark-on-surface text-balance">
              How We Bring Your Website to Life
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              A structured five-step workflow that keeps every project
              transparent, predictable, and on schedule.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch">
            {PROCESS_STEPS.map((item) => {
              const Icon = PROCESS_ICONS[item.icon];
              const iconColor =
                item.accent === 'success'
                  ? 'text-success'
                  : item.accent === 'secondary'
                    ? 'text-dark-secondary'
                    : 'text-dark-primary';

              return (
                <li
                  key={item.step}
                  className="h-full flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-sm text-dark-primary tabular-nums">
                      {item.step}
                    </span>
                    <Icon
                      className={`w-5 h-5 ${iconColor}`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-headline text-title-lg font-semibold text-dark-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    {item.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 6. Why Choose Me */}
      <section
        id="why-me"
        className="py-section bg-dark-surface-container-low border-b border-dark-outline-variant"
      >
        <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-dark-primary">
              Why Choose Me
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-dark-on-surface text-balance">
              Focused on Craft &amp; Reliability
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              Every project is built from the ground up with clean structure,
              clear communication, and long-term maintainability in mind.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = WHY_ICONS[item.icon];
              const iconColor =
                item.accent === 'success'
                  ? 'text-success'
                  : item.accent === 'secondary'
                    ? 'text-dark-secondary'
                    : 'text-dark-primary';

              return (
                <div
                  key={item.title}
                  className={`${
                    item.spanFull ? 'sm:col-span-2' : ''
                  } flex items-start gap-gutter-md p-gutter-md rounded-md bg-dark-surface-container border border-dark-outline-variant`}
                >
                  <Icon
                    className={`w-5 h-5 shrink-0 mt-0.5 ${iconColor}`}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-title text-title-md font-semibold text-dark-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-sm text-dark-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Testimonials */}
      <section
        id="testimonials"
        className="py-section bg-dark-surface text-dark-on-surface border-b border-dark-outline-variant"
      >
        <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-sm text-dark-primary">
              Testimonials
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-dark-on-surface text-balance">
              Client Feedback
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              Verified client reviews will appear here as freelance engagements
              conclude. Below are sample layout placeholders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {TESTIMONIAL_PLACEHOLDERS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md bg-dark-surface-container border border-dashed border-dark-outline-variant"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <Quote
                      className="w-6 h-6 text-dark-on-surface-variant"
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-sm text-dark-on-surface-variant">
                      Sample Placeholder
                    </span>
                  </div>
                  <p className="font-body text-body-md text-dark-on-surface-variant italic">
                    {item.quote}
                  </p>
                </div>
                <footer className="pt-gutter-sm border-t border-dark-outline-variant flex items-center gap-gutter-sm">
                  <span className="w-9 h-9 rounded-full bg-dark-surface-container-high border border-dark-outline-variant inline-flex items-center justify-center text-dark-on-surface-variant">
                    <User className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md font-semibold text-dark-on-surface">
                      {item.author}
                    </span>
                    <span className="font-body text-body-sm text-dark-on-surface-variant">
                      {item.role}
                    </span>
                  </div>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contact Section */}
      <section id="contact" className="py-section bg-dark-surface-container-low">
        <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Info & Direct Channels */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-dark-primary">
                Contact
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-dark-on-surface text-balance">
                Have a Project in Mind? Let&apos;s Talk!
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                Whether you need a new website or want to improve your existing
                one, I&apos;d love to hear about your project.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <a
                href="https://wa.me/15550192834"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-success text-on-success font-label text-label-lg font-semibold hover:opacity-90 transition-opacity duration-150"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('/consultation', undefined, websiteType)}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-dark-primary/50 bg-dark-surface-container text-dark-primary font-label text-label-lg hover:border-dark-primary transition-colors duration-150"
              >
                <span>Schedule a Discovery Call Window</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant">
              <div className="flex items-center gap-gutter-md">
                <Mail
                  className="w-5 h-5 text-dark-primary shrink-0"
                  aria-hidden="true"
                />
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-dark-on-surface-variant">
                    Studio Email
                  </span>
                  <a
                    href="mailto:hello@devorastudio.example.com"
                    className="font-body text-body-md text-dark-on-surface hover:text-dark-primary"
                  >
                    hello@devorastudio.example.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-gutter-md">
                <ShieldCheck
                  className="w-5 h-5 text-dark-primary shrink-0"
                  aria-hidden="true"
                />
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-dark-on-surface-variant">
                    Identity
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface">
                    Anonymous Studio · Direct Delivery
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 p-gutter-lg md:p-gutter-xl rounded-md bg-dark-surface-container border border-dark-outline-variant">
            <form
              onSubmit={handleContactSubmit}
              noValidate
              className="flex flex-col gap-gutter-md"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-dark-on-surface">
                    Full Name *
                  </span>
                  <input
                    id="field-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Smith"
                    className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-gutter-md py-3 font-body text-body-md text-dark-on-surface placeholder:text-dark-on-surface-variant focus:border-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-dark-on-surface">
                    Email Address *
                  </span>
                  <input
                    id="field-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@company.com"
                    className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-gutter-md py-3 font-body text-body-md text-dark-on-surface placeholder:text-dark-on-surface-variant focus:border-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-dark-on-surface">
                    Business Name (optional)
                  </span>
                  <input
                    id="field-business"
                    name="business"
                    type="text"
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    placeholder="Your Company LLC"
                    className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-gutter-md py-3 font-body text-body-md text-dark-on-surface placeholder:text-dark-on-surface-variant focus:border-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-dark-on-surface">
                    Type of Website *
                  </span>
                  <select
                    id="field-type"
                    name="websiteType"
                    required
                    value={websiteType}
                    onChange={(e) => setWebsiteType(e.target.value)}
                    className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-gutter-md py-3 font-body text-body-md text-dark-on-surface focus:border-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                  >
                    <option value="">Select website type</option>
                    {WEBSITE_TYPE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-dark-on-surface">
                  Project Budget (optional)
                </span>
                <select
                  id="field-budget"
                  name="budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-gutter-md py-3 font-body text-body-md text-dark-on-surface focus:border-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt.label} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-dark-on-surface">
                  Project Details *
                </span>
                <textarea
                  id="field-details"
                  name="details"
                  rows={4}
                  required
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell me about your business, goals, and timeline..."
                  className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-gutter-md py-3 font-body text-body-md text-dark-on-surface placeholder:text-dark-on-surface-variant focus:border-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                />
              </label>

              {feedback && (
                <div
                  role="alert"
                  className={`p-gutter-md rounded border text-body-sm font-body flex items-start gap-gutter-sm ${
                    feedback.type === 'error'
                      ? 'border-dark-error bg-dark-error-container text-dark-on-error-container'
                      : 'border-success bg-dark-surface-container-high text-dark-on-surface'
                  }`}
                >
                  {feedback.type === 'success' && (
                    <CheckCircle2
                      className="w-4 h-4 text-success shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <span>{feedback.message}</span>
                </div>
              )}

              <div className="pt-gutter-xs">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-opacity duration-150"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Submit Project</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
