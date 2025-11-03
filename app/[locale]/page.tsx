import type { Metadata } from "next";
import HomeShell from "@/components/home/home-shell";
import SiteFooter from "@/components/layout/site-footer";
import SiteHeader from "@/components/layout/site-header";
import { defaultLocale, getDictionary, isLocale, locales, type Locale } from "@/lib/i18n";
import type { PersonaKey } from "@/content/types";

const personas: PersonaKey[] = ["developer", "cyber"];

type PageProps = {
  params: {
    locale: string;
  };
  searchParams?: {
    persona?: string;
  };
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const baseUrl = "https://www.mahamadicongo.com";

  return {
    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: {
        en: `${baseUrl}/en`,
        de: `${baseUrl}/de`
      }
    },
    openGraph: {
      locale: locale === "de" ? "de_DE" : "en_US"
    }
  };
}

export default async function LocaleHome({ params, searchParams }: PageProps) {
  const { locale: localeParam } = params;
  const locale: Locale = isLocale(localeParam) ? localeParam : defaultLocale;
  const dictionary = await getDictionary(locale);

  const queryPersona = searchParams?.persona;
  const initialPersona = personas.includes(queryPersona as PersonaKey)
    ? (queryPersona as PersonaKey)
    : "developer";

  return (
    <>
      <SiteHeader dictionary={dictionary} locale={locale} currentPersona={initialPersona} />
      <HomeShell dictionary={dictionary} locale={locale} initialPersona={initialPersona} />
      <SiteFooter dictionary={dictionary} locale={locale} />
    </>
  );
}
