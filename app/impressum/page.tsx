import type { Metadata } from "next";
import LocaleImpressumPage, {
  generateMetadata as generateLocaleMetadata
} from "../[locale]/impressum/page";
import { defaultLocale } from "@/lib/i18n";

export { generateLocaleMetadata as generateMetadata };

export default async function ImpressumIndexPage(): Promise<JSX.Element> {
  return LocaleImpressumPage({ params: { locale: defaultLocale } });
}
