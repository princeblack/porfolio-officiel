/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useMemo, useState, useTransition, type KeyboardEvent as ReactKeyboardEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import type { Route } from "next";
import type { Dictionary, PersonaContent, PersonaKey } from "@/content/types";
import type { Locale } from "@/lib/i18n";


type HomeShellProps = {
  dictionary: Dictionary;
  locale: Locale;
  initialPersona: PersonaKey;
};

const personaOptions: PersonaKey[] = ["developer", "cyber"];

export default function HomeShell({
  dictionary,
  locale,
  initialPersona,
}: HomeShellProps) {
  const [persona, setPersona] = useState<PersonaKey>(initialPersona);
  const [isPortraitExpanded, setPortraitExpanded] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();

  const renderCta = (
    cta: PersonaContent["primaryCta"],
    className: string
  ): JSX.Element => {
    const isDownload = Boolean(cta.download);
    const isExternal = /^https?:\/\//.test(cta.href);

    if (isDownload) {
      return (
        <a href={cta.href} download className={className}>
          {cta.label}
        </a>
      );
    }

    if (cta.href.startsWith("mailto:")) {
      return (
        <a href={cta.href} className={className}>
          {cta.label}
        </a>
      );
    }

    if (isExternal) {
      return (
        <a href={cta.href} target="_blank" rel="noreferrer noopener" className={className}>
          {cta.label}
        </a>
      );
    }

    return (
      <Link
        href={cta.href as Route}
        className={className}
      >
        {cta.label}
      </Link>
    );
  };

  const personaContent = useMemo(
    () => dictionary.personas[persona],
    [dictionary, persona]
  );

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  const handlePersonaChange = (value: PersonaKey) => {
    if (value === persona) return;
    setPersona(value);
    startTransition(() => {
      const query = value === "developer" ? "" : `?persona=${value}`;
      router.replace(`${pathname}${query}` as Route, { scroll: false });
    });
  };

  return (
    <main className="mx-auto max-w-6xl px-6 pb-24 pt-16">
      <section
        id="hero"
        className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr] lg:items-center"
      >
        <div>
          <span className="inline-flex items-center rounded-full bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink/60 shadow-md shadow-black/5">
            {dictionary.hero.greeting}
          </span>
          <h1 className="mt-6 max-w-xl font-display text-4xl leading-tight text-ink sm:text-5xl">
            {personaContent.heroTitle}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-ink/75">
            {personaContent.heroPitch}
          </p>
          <p className="mt-3 max-w-xl text-sm text-ink/60">
            {personaContent.quickSummary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {personaOptions.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handlePersonaChange(item)}
                className={clsx(
                  "group flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black",
                  item === persona
                    ? "border-transparent bg-ink text-white shadow-lg shadow-indigo-500/20"
                    : "border-black/10 bg-white/80 text-ink/60 hover:text-ink"
                )}
              >
                <span className="h-2 w-2 rounded-full bg-gradient-to-br from-[#ff6b6b] via-[#ff9f43] to-[#7c5cff]" />
                {item === "developer"
                  ? dictionary.hero.personaToggle.developer
                  : dictionary.hero.personaToggle.cyber}
              </button>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            {renderCta(
              personaContent.primaryCta,
              "rounded-full bg-accent-gradient px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:scale-[1.02]"
            )}
            {renderCta(
              personaContent.secondaryCta,
              "rounded-full border border-black/10 bg-white/70 px-6 py-3 text-sm font-semibold text-ink/70 transition hover:text-ink hover:shadow-lg hover:shadow-black/5"
            )}
          </div>

          <dl className="mt-10 flex flex-wrap gap-6 text-sm text-ink/60">
            <div className="flex flex-col">
              <dt className="font-semibold text-ink">
                {dictionary.contact.emailLabel}
              </dt>
              <dd>
                <Link
                  href="mailto:contact@mahamadicongo.com"
                  className="hover:text-ink"
                >
                  contact@mahamadicongo.com
                </Link>
              </dd>
            </div>
            <div className="flex flex-col">
              <dt className="font-semibold text-ink">
                {dictionary.contact.locationLabel}
              </dt>
              <dd>Berlin · Germany</dd>
            </div>
            <div className="flex flex-col">
              <dt className="font-semibold text-ink">
                {dictionary.contact.availabilityLabel}
              </dt>
              <dd>{dictionary.contact.availability}</dd>
            </div>
          </dl>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${persona}-${locale}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[2.5rem] border border-black/5 bg-white p-6 shadow-card">
              <svg
                aria-hidden
                className="absolute -left-10 top-10 h-40 w-40 text-[#ff9f43]/30"
                viewBox="0 0 200 200"
              >
                <path
                  d="M71.5,-68.1C87.3,-53.1,93.8,-26.5,93.6,-0.1C93.4,26.2,86.6,52.5,70.7,66.5C54.8,80.6,29.9,82.4,6.5,75.4C-16.9,68.3,-33.9,52.5,-52.6,36.3C-71.3,20.2,-91.7,3.7,-95.6,-16.6C-99.5,-37,-86.8,-61,-66.3,-75.3C-45.9,-89.5,-18,-94.1,6.7,-100.2C31.3,-106.3,62.5,-113.1,71.5,-68.1Z"
                  fill="currentColor"
                />
              </svg>
              <div className="relative z-10 flex flex-col gap-4">
                <motion.button
                  type="button"
                  aria-label={dictionary.nav.brand}
                  onClick={() => setPortraitExpanded(true)}
                  onMouseLeave={() => setPortraitExpanded(false)}
                  animate={{
                    scale: isPortraitExpanded ? 1.15 : 1,
                    boxShadow: isPortraitExpanded
                      ? "0 25px 45px -20px rgba(255, 159, 67, 0.45)"
                      : "0 18px 38px -18px rgba(255, 159, 67, 0.35)",
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className={clsx(
                    "group mx-auto flex h-40 w-40 items-center justify-center rounded-full border-4 border-white bg-white/80 shadow-lg shadow-orange-500/20 transition",
                    isPortraitExpanded
                      ? "ring-4 ring-[#ff9f43]/40"
                      : "hover:scale-105"
                  )}
                >
                  <img
                    src="/assets/portrait.png"
                    alt="Portrait of Mahamadi Congo"
                    className="h-full w-full rounded-full object-cover"
                  />
                </motion.button>
                <span className="inline-flex max-w-max items-center gap-2 rounded-full border border-black/10 bg-surface/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink/60">
                  {persona === "developer"
                    ? "Fullstack Engineering"
                    : "Cybersecurity Operations"}
                </span>
                <h2 className="font-display text-3xl text-ink">
                  {persona === "developer"
                    ? "Build. Ship. Secure."
                    : "Assess. Defend. Improve."}
                </h2>
                <p className="text-sm text-ink/60">{dictionary.hero.notice}</p>
                <div className="grid gap-3 text-sm text-ink/70">
                  {personaContent.stats.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between rounded-xl border border-black/5 bg-surface px-4 py-3"
                    >
                      <span className="font-medium">{item.label}</span>
                      <span className="font-display text-lg text-ink">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-xs uppercase tracking-wide text-ink/40">
                  {personaContent.availability}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      <section id="services" className="mt-16">
        <Ribbon
          items={personaContent.ribbon}
          skillDrawerTitle={dictionary.hero.skillsDrawer.title}
          skillDrawerCloseLabel={dictionary.hero.skillsDrawer.closeLabel}
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {personaContent.services.map((service) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4 }}
              className="group relative overflow-hidden rounded-3xl border border-black/5 bg-white p-8 shadow-card"
            >
              <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-gradient-to-br from-[#ff6b6b22] via-[#ff9f4330] to-[#7c5cff22] blur-2xl transition duration-500 group-hover:scale-150" />
              <h3 className="font-display text-xl text-ink">{service.title}</h3>
              <p className="mt-3 text-sm text-ink/70">{service.description}</p>
              {service.cta &&
                (service.cta.href.startsWith("http") ? (
                  <a
                    href={service.cta.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:gap-3"
                  >
                    {service.cta.label}
                    <span aria-hidden>↗</span>
                  </a>
                ) : (
                  <Link
                    href={service.cta.href as Route}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:gap-3"
                  >
                    {service.cta.label}
                    <span aria-hidden>↗</span>
                  </Link>
                ))}
            </motion.article>
          ))}
        </div>
      </section>

      <section
        id="insights"
        className="mt-24 rounded-3xl bg-ink px-8 py-12 text-white"
      >
        <h2 className="font-display text-3xl">
          {dictionary.insightSection.title}
        </h2>
        <p className="mt-4 max-w-3xl text-base text-white/70">
          {dictionary.insightSection.subtitle}
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {personaContent.stats.map((item) => (
            <div
              key={`${item.label}-insight`}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <span className="font-display text-3xl">{item.value}</span>
              <p className="mt-2 text-sm text-white/70">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="mt-24 space-y-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-3xl text-ink">
              Signature projects
            </h2>
            <p className="mt-2 max-w-xl text-sm text-ink/70">
              Explore a curated selection of work that illustrates my approach
              to{" "}
              {persona === "developer"
                ? "product engineering"
                : "security operations"}
              .
            </p>
          </div>
          <Link
            href={
              persona === "developer"
                ? "https://github.com/princeblack"
                : "mailto:contact@mahamadicongo.com"
            }
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-ink/70 transition hover:text-ink"
          >
            {persona === "developer"
              ? "Explore GitHub ↗"
              : "Request portfolio ↗"}
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {personaContent.projects.map((project) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="flex flex-col overflow-hidden rounded-3xl border border-black/5 bg-white shadow-card"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                <img
                  src={project.media.src}
                  alt={project.media.alt}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                  {project.stat}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6">
                <div>
                  <h3 className="font-display text-xl text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink/70">
                    {project.description}
                  </p>
                </div>
                {project.href.startsWith("http") ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-ink/80 transition hover:gap-3"
                  >
                    {project.hrefLabel}
                    <span aria-hidden>↗</span>
                  </a>
                ) : (
                  <Link
                    href={project.href as Route}
                    className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-ink/80 transition hover:gap-3"
                  >
                    {project.hrefLabel}
                    <span aria-hidden>↗</span>
                  </Link>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section
        id="testimonials"
        className="mt-24 grid gap-10 rounded-3xl border border-black/5 bg-white p-10 shadow-card md:grid-cols-[0.6fr,1.4fr]"
      >
        <div>
          <h2 className="font-display text-3xl text-ink">
            Testimonials & impact
          </h2>
          <p className="mt-4 text-sm text-ink/70">
            {personaContent.availability}
          </p>
          <dl className="mt-6 space-y-4 text-sm text-ink/60">
            <div>
              <dt className="font-semibold text-ink">
                {dictionary.contact.emailLabel}
              </dt>
              <dd>
                <Link
                  href="mailto:contact@mahamadicongo.com"
                  className="hover:text-ink"
                >
                  contact@mahamadicongo.com
                </Link>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">
                {dictionary.contact.availability}
              </dt>
              <dd>Mahamadi Congo · Berlin</dd>
            </div>
          </dl>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {personaContent.testimonials.map((testimonial) => (
            <blockquote
              key={testimonial.name}
              className="flex h-full flex-col justify-between rounded-2xl border border-black/5 bg-surface px-6 py-5 text-sm text-ink/70"
            >
              <p>“{testimonial.quote}”</p>
              <footer className="mt-4 border-t border-black/10 pt-3 text-xs uppercase tracking-wide text-ink/60">
                {testimonial.name} · {testimonial.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="mt-24 rounded-3xl bg-ink px-10 py-12 text-white">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-3xl">
              {dictionary.finalCta.title}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/70">
              {dictionary.finalCta.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="mailto:contact@mahamadicongo.com"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:scale-[1.02]"
            >
              {dictionary.finalCta.primary}
            </Link>
            <Link
              href="https://www.linkedin.com/in/mahamadi-congo"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {dictionary.finalCta.secondary}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

type RibbonProps = {
  items: { label: string }[];
  skillDrawerTitle: string;
  skillDrawerCloseLabel: string;
};

function Ribbon({
  items,
  skillDrawerTitle,
  skillDrawerCloseLabel,
}: RibbonProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [highlightLabel, setHighlightLabel] = useState<string | null>(null);
  const extendedItems = [...items, ...items];

  const handleSkillClick = (label: string) => {
    setHighlightLabel(label);
    setIsExpanded(true);
  };

  const handleClose = () => {
    setIsExpanded(false);
    setHighlightLabel(null);
  };

  const handleSkillKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    label: string
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleSkillClick(label);
    }

    if (event.key === "Escape") {
      handleClose();
    }
  };

  return (
    <div className="overflow-hidden rounded-full border border-black/5 bg-ink text-white shadow-card">
      <div className="animate-marquee whitespace-nowrap py-3 text-sm font-semibold">
        {extendedItems.map((item, index) => (
          <motion.button
            key={`${item.label}-${index}`}
            type="button"
            aria-expanded={isExpanded && highlightLabel === item.label}
            onClick={() => handleSkillClick(item.label)}
            onKeyDown={(event) => handleSkillKeyDown(event, item.label)}
            whileTap={{ scale: 0.97 }}
            className={clsx(
              "mx-4 inline-flex items-center gap-3 rounded-full px-4 py-2 text-white transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
              isExpanded && highlightLabel === item.label
                ? "bg-white/20"
                : "hover:bg-white/10"
            )}
          >
            <span>{item.label}</span>
            <span aria-hidden className="text-white/30">
              ✦
            </span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: "easeInOut" }}
            className="overflow-hidden border-t border-white/10 bg-black/20 px-6 pb-6 pt-4 text-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                {skillDrawerTitle}
              </h3>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80 transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {skillDrawerCloseLabel}
              </button>
            </div>
            <motion.div layout className="mt-4 flex flex-wrap gap-2">
              {items.map((item) => (
                <motion.span
                  layout
                  key={item.label}
                  className={clsx(
                    "rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-white/80 transition",
                    highlightLabel === item.label
                      ? "bg-white/20 text-white"
                      : "bg-white/5"
                  )}
                >
                  {item.label}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
