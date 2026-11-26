import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ScrollMotion } from "@/components/system/ScrollMotion";
import { VokeaCaseStudy } from "./VokeaCaseStudy";

export default function VokeaPage() {
  return (
    <LanguageProvider>
      <ScrollMotion />
      <SiteHeader />
      <VokeaCaseStudy />
      <SiteFooter />
    </LanguageProvider>
  );
}
