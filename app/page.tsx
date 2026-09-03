import {
  SiteHeader,
  HeroSection,
  BrandBandSection,
  ProofSection,
  ShowcaseSection,
  HowItWorksSection,
  VerifiesSection,
  PlansSection,
  BlogSection,
  FaqSection,
  ExperiencesSection,
  AgendaSection,
  SiteFooter,
  CurtainStage,
} from "@/components/sections";
import { SectionShell } from "@/components/ui/section-shell";
import { ScrollDepthTracker } from "@/components/analytics/scroll-depth-tracker";
import { getAllPosts } from "@/lib/blog";
import { faqItems } from "@/lib/faq";
import { site } from "@/config/site";

function JsonLd() {
  const softwareApplication = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Filtra",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: site.url,
    description:
      "IA que califica leads inmobiliarios por WhatsApp para corredores y agentes en Perú: verifica presupuesto, ingresos y urgencia, y entrega solo prospectos listos para agendar visita.",
    offers: [
      {
        "@type": "Offer",
        name: "Plan Agente",
        price: site.agentePrice,
        priceCurrency: "PEN",
      },
      {
        "@type": "Offer",
        name: "Plan Cartera",
        price: site.carteraPrice,
        priceCurrency: "PEN",
      },
    ],
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplication) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
      />
    </>
  );
}

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <>
      <JsonLd />
      <CurtainStage footer={<SiteFooter />}>
        <SiteHeader />
        <main className="space-y-3 px-3 pt-3 sm:space-y-4 sm:px-4 sm:pt-4">
          <SectionShell tone="mist">
            <HeroSection />
          </SectionShell>
          <SectionShell tone="mist">
            <BrandBandSection />
            <ProofSection />
          </SectionShell>
          <SectionShell tone="white">
            <ShowcaseSection />
          </SectionShell>
          <SectionShell tone="dark">
            <HowItWorksSection />
          </SectionShell>
          <SectionShell tone="paper">
            <VerifiesSection />
          </SectionShell>
          <SectionShell tone="paper">
            <PlansSection />
          </SectionShell>
          <SectionShell tone="dark">
            <ExperiencesSection />
          </SectionShell>
          <SectionShell tone="white">
            <AgendaSection />
          </SectionShell>
          <SectionShell tone="paper">
            <BlogSection posts={posts} />
          </SectionShell>
          <SectionShell tone="white">
            <FaqSection />
          </SectionShell>
        </main>
      </CurtainStage>
      <ScrollDepthTracker />
    </>
  );
}
