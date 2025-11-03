import Link from "next/link";
import type { Route } from "next";
import type { Dictionary } from "@/content/types";
import { defaultLocale, type Locale } from "@/lib/i18n";

type SiteFooterProps = {
  dictionary: Dictionary;
  locale: Locale;
};

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mahamadi-congo"
  },
  {
    label: "GitHub",
    href: "https://github.com/princeblack"
  },
  {
    label: "Website",
    href: "https://www.mahamadicongo.com"
  }
];

export default function SiteFooter({ dictionary, locale }: SiteFooterProps) {
  const localePrefix = locale === defaultLocale ? "" : `/${locale}`;
  const legalHref = (slug: "impressum" | "datenschutz"): Route => {
    const path = localePrefix ? `${localePrefix}/${slug}` : `/${slug}`;
    return path as Route;
  };

  return (
    <footer className="border-t border-black/5 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-4 md:grid-cols-2 md:items-center">
          <div>
            <h3 className="font-display text-lg font-semibold text-ink">
              {dictionary.nav.brand}
            </h3>
            <p className="mt-2 text-sm text-ink/60">{dictionary.footer.rights}</p>
            <div className="mt-3 flex items-center gap-4 text-sm text-ink/60">
              <Link href={legalHref("impressum")} className="transition hover:text-ink">
                {dictionary.footer.legal.impressum}
              </Link>
              <Link href={legalHref("datenschutz")} className="transition hover:text-ink">
                {dictionary.footer.legal.privacy}
              </Link>
            </div>
          </div>
          <div className="flex flex-col items-start justify-end gap-2 md:items-end">
            <span className="text-sm font-semibold uppercase tracking-wide text-ink/50">
              {dictionary.footer.socialLabel}
            </span>
            <div className="flex items-center gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-ink/70 transition hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <a
              href={`mailto:contact@mahamadicongo.com?subject=${encodeURIComponent(
                "Hello Mahamadi"
              )}`}
              className="text-sm text-ink/60 hover:text-ink"
            >
              contact@mahamadicongo.com
            </a>
            <span className="text-sm text-ink/60">Berlin, Deutschland · {locale.toUpperCase()}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
