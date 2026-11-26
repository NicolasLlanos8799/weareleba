import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ScrollMotion } from "@/components/system/ScrollMotion";
import { AgenteLebaCase } from "@/components/sections/AgenteLebaCase";

export default function AgenteLebaPage() {
  return (
    <LanguageProvider>
      <ScrollMotion />
      <SiteHeader />
      <AgenteLebaCase />
      <SiteFooter />
    </LanguageProvider>
  );
}
