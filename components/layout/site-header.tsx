import Link from "next/link";
import type { Route } from "next";
import type { Dictionary, PersonaKey } from "@/content/types";
import { locales, type Locale } from "@/lib/i18n";

type SiteHeaderProps = {
  dictionary: Dictionary;
  locale: Locale;
  currentPersona: PersonaKey;
};

export default function SiteHeader({ dictionary, locale, currentPersona }: SiteHeaderProps) {
  const buildPersonaRoute = (targetLocale: Locale): Route => {
    const base = `/${targetLocale}` as const;
    if (currentPersona === "developer") {
      return base as Route;
    }

    return `${base}?persona=${encodeURIComponent(currentPersona)}` as Route;
  };

  const buildNavRoute = (href: string): Route => {
    if (currentPersona === "developer") {
      return `/${locale}${href}` as Route;
    }
    return `/${locale}?persona=${encodeURIComponent(currentPersona)}${href}` as Route;
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-surface/80 border-b border-black/5">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href={buildPersonaRoute(locale)}
          className="font-display text-xl font-semibold tracking-tight text-ink"
        >
          {dictionary.nav.brand}
        </Link>

        <nav className="hidden items-center space-x-8 md:flex">
          {dictionary.nav.links.map((item) => {
            return (
              <Link
                key={item.label}
                href={buildNavRoute(item.href)}
                className="text-sm font-medium text-ink/70 transition hover:text-ink"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center space-x-4">
          <div className="flex items-center rounded-full border border-black/10 bg-white/70 px-2 py-1 text-xs font-medium shadow-sm">
            {locales.map((item) => {
              const isActive = locale === item;

              return (
                <Link
                  key={item}
                  href={buildPersonaRoute(item)}
                  className={`rounded-full px-2 py-1 transition ${
                    isActive
                      ? "bg-ink text-white shadow"
                      : "text-ink/60 hover:text-ink hover:bg-black/5"
                  }`}
                >
                  {item.toUpperCase()}
                </Link>
              );
            })}
            <span className="mx-1 text-ink/30">|</span>
            <span className="text-ink/60">{dictionary.hero.personaToggle.label}</span>
          </div>

          <a
            href="mailto:contact@mahamadicongo.com"
            className="hidden rounded-full bg-accent-gradient px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:scale-[1.02] md:inline-flex"
          >
            {dictionary.nav.contact}
          </a>
        </div>
      </div>
    </header>
  );
}
