import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ScrollMotion } from "@/components/system/ScrollMotion";
import { LaGrutaCase } from "@/components/sections/LaGrutaCase";

export default function LaGrutaPage() {
  return (
    <LanguageProvider>
      <ScrollMotion />
      <SiteHeader />
      <LaGrutaCase />
      <SiteFooter />
    </LanguageProvider>
  );
}
