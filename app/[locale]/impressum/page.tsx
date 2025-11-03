import type { Metadata } from "next";
import { defaultLocale, getDictionary, isLocale, locales, type Locale } from "@/lib/i18n";

type PageParams = {
  params: {
    locale: string;
  };
};

async function resolveLocale(rawLocale: string): Promise<Locale> {
  return isLocale(rawLocale) ? rawLocale : defaultLocale;
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const locale = await resolveLocale(params.locale);
  const dictionary = await getDictionary(locale);
  const content = dictionary.legalPages.impressum;

  return {
    title: `${content.title} | ${dictionary.nav.brand}`,
    description: content.intro
  };
}

export default async function ImpressumPage({ params }: PageParams) {
  const locale = await resolveLocale(params.locale);
  const dictionary = await getDictionary(locale);
  const content = dictionary.legalPages.impressum;

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <article className="space-y-10">
        <header className="space-y-3">
          <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-ink/60 shadow-md shadow-black/5">
            {dictionary.footer.legal.impressum}
          </span>
          <h1 className="font-display text-4xl text-ink">{content.title}</h1>
          <p className="text-sm text-ink/70">{content.intro}</p>
          {content.lastUpdated && (
            <p className="text-xs uppercase tracking-wide text-ink/40">
              {locale === "de" ? "Letzte Aktualisierung" : "Last updated"}: {content.lastUpdated}
            </p>
          )}
        </header>

        <div className="space-y-8">
          {content.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-xl font-semibold text-ink">{section.heading}</h2>
              <div className="space-y-2">
                {section.body.map((paragraph, index) => (
                  <p
                    key={`${section.heading}-${index}`}
                    className="text-sm leading-relaxed text-ink/70"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="rounded-2xl border border-black/5 bg-white/80 p-6 text-sm leading-relaxed text-ink/70 shadow-card">
          <p>
            {locale === "de"
              ? "Dieses Impressum gilt für alle Inhalte unter mahamadicongo.com sowie die verknüpften Profile."
              : "This legal notice applies to all content under mahamadicongo.com and associated profiles."}
          </p>
        </footer>
      </article>
    </main>
  );
}
