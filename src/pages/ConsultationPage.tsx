import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  CALL_SLOTS,
  TIMELINE_OPTIONS,
  WEBSITE_TYPE_OPTIONS,
} from '../data/studioData';

interface ConsultationPageProps {
  preselectedService: string;
  preselectedBudget: string;
}

export function ConsultationPage({
  preselectedService,
  preselectedBudget,
}: ConsultationPageProps) {
  const [selectedSlot, setSelectedSlot] = useState('Email Only');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [business, setBusiness] = useState('');
  const [websiteType, setWebsiteType] = useState(preselectedService || '');
  const [budget, setBudget] = useState(preselectedBudget || '');
  const [timeline, setTimeline] = useState('Flexible');
  const [details, setDetails] = useState('');
  const [feedback, setFeedback] = useState<{
    type: 'error' | 'success';
    message: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) setWebsiteType(preselectedService);
    if (preselectedBudget) setBudget(preselectedBudget);
  }, [preselectedService, preselectedBudget]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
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
        localStorage.getItem('devora_consultations') || '[]'
      );
      const entry = {
        id: Date.now(),
        name: trimmedName,
        email: trimmedEmail,
        business: business.trim(),
        websiteType: trimmedType,
        budget,
        timeline,
        slot: selectedSlot,
        details: trimmedDetails,
        submittedAt: new Date().toISOString(),
      };
      localStorage.setItem(
        'devora_consultations',
        JSON.stringify([entry, ...existing].slice(0, 5))
      );
    } catch {
      // Ignore storage errors cleanly
    }

    setFeedback({
      type: 'success',
      message: `Thank you, ${trimmedName}! Your ${trimmedType} inquiry (${selectedSlot}) has been recorded.`,
    });
    setName('');
    setEmail('');
    setBusiness('');
    setWebsiteType('');
    setBudget('');
    setTimeline('Flexible');
    setDetails('');
  };

  return (
    <main id="inquiry" className="flex-1 py-section bg-dark-surface">
      <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Column: Intro + Discovery Call Time Slots */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <p className="font-label text-label-sm text-dark-primary">
              Available for Freelance Projects
            </p>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-dark-on-surface text-balance">
              Let&apos;s Plan Your Website Project
            </h1>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              Share your project details below or pick a preferred time for a
              20-minute discovery call. I reply to all inquiries within one
              business day.
            </p>
          </div>

          {/* Preferred Call Window Selector */}
          <div className="flex flex-col gap-gutter-sm p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant">
            <h2 className="font-title text-title-md font-semibold text-dark-on-surface">
              Preferred Discovery Call Window
            </h2>
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              Optional: select a time window that works best for you.
            </p>
            <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-xs">
              {CALL_SLOTS.map((slot) => {
                const active = selectedSlot === slot.value;
                return (
                  <button
                    key={slot.value}
                    type="button"
                    onClick={() => setSelectedSlot(slot.value)}
                    aria-pressed={active}
                    className={`px-3 py-2.5 rounded border font-label text-label-sm text-center transition-colors duration-150 ${
                      active
                        ? 'border-dark-primary bg-dark-primary-container text-dark-on-primary-container'
                        : 'border-dark-outline-variant bg-dark-surface-container-low text-dark-on-surface hover:border-dark-primary'
                    }`}
                  >
                    {slot.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Direct WhatsApp & Email */}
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
            <a
              href="mailto:hello@devorastudio.example.com"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface font-label text-label-lg hover:border-dark-primary transition-colors duration-150"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>hello@devorastudio.example.com</span>
            </a>
          </div>
        </div>

        {/* Right Column: Full Intake Form */}
        <div className="lg:col-span-7 p-gutter-lg md:p-gutter-xl rounded-md bg-dark-surface-container border border-dark-outline-variant">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-gutter-md"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-dark-on-surface">
                  Full Name *
                </span>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Smith"
                  className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-gutter-md py-3 font-body text-body-md text-dark-on-surface placeholder:text-dark-on-surface-variant focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-dark-on-surface">
                  Email Address *
                </span>
                <input
                  id="c-email"
                  type="email"
                  inputMode="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@company.com"
                  className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-gutter-md py-3 font-body text-body-md text-dark-on-surface placeholder:text-dark-on-surface-variant focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-dark-on-surface">
                  Business Name (optional)
                </span>
                <input
                  id="c-business"
                  type="text"
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                  placeholder="Your Company LLC"
                  className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-gutter-md py-3 font-body text-body-md text-dark-on-surface placeholder:text-dark-on-surface-variant focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-dark-on-surface">
                  Type of Website *
                </span>
                <select
                  id="c-type"
                  required
                  value={websiteType}
                  onChange={(e) => setWebsiteType(e.target.value)}
                  className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-gutter-md py-3 font-body text-body-md text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-dark-on-surface">
                  Project Budget (optional)
                </span>
                <select
                  id="c-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-gutter-md py-3 font-body text-body-md text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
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
                  Target Timeline
                </span>
                <select
                  id="c-timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-gutter-md py-3 font-body text-body-md text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                >
                  {TIMELINE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-dark-on-surface">
                Project Details *
              </span>
              <textarea
                id="c-details"
                rows={5}
                required
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Describe your business, pages needed, and any reference links..."
                className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-gutter-md py-3 font-body text-body-md text-dark-on-surface placeholder:text-dark-on-surface-variant focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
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
    </main>
  );
}
