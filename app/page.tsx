import LocaleHome, { generateMetadata as generateLocaleMetadata } from "./[locale]/page";
import { defaultLocale } from "@/lib/i18n";

export { generateLocaleMetadata as generateMetadata };

export default function IndexPage({
  searchParams
}: {
  searchParams?: { persona?: string };
}) {
  return LocaleHome({
    params: { locale: defaultLocale },
    searchParams
  });
}
