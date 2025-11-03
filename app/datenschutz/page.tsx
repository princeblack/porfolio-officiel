import type { Metadata } from "next";
import LocalePrivacyPage, {
  generateMetadata as generateLocaleMetadata
} from "../[locale]/datenschutz/page";
import { defaultLocale } from "@/lib/i18n";

export { generateLocaleMetadata as generateMetadata };

export default async function DatenschutzIndexPage(): Promise<JSX.Element> {
  return LocalePrivacyPage({ params: { locale: defaultLocale } });
}
