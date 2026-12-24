import PageHero from '../components/sections/PageHero';
import PricingTabs from '../components/sections/PricingTabs';
import OnDemandServices from '../components/sections/OnDemandServices';
import CTASection from '../components/sections/CTASection';
import SectionHeading from '../components/ui/SectionHeading';
import Accordion from '../components/ui/Accordion';
import RevealOnScroll from '../components/ui/RevealOnScroll';
import PageTransition from '../components/layout/PageTransition';
import Seo from '../components/Seo';
import { pricingIntro, pricingFaqs } from '../data/pricing';

export default function Pricing() {
  return (
    <PageTransition>
      <Seo
        title="Pricing"
        description="Transparent pricing for SEO, digital marketing, web design and WordPress packages. No surprise invoices — see exactly what's included, tier by tier."
        path="/pricing"
      />
      <PageHero
        eyebrow={pricingIntro.eyebrow}
        title={pricingIntro.title}
        description={pricingIntro.description}
      />

      <PricingTabs />

      <OnDemandServices />

      <section className="section-pad border-b border-charcoal/15 py-10 dark:border-ivory/10">
        <SectionHeading eyebrow="FAQ" title="FAQs" className="mb-8 sm:mb-10" />
        <RevealOnScroll>
          <Accordion items={pricingFaqs} />
        </RevealOnScroll>
      </section>

      <CTASection />
    </PageTransition>
  );
}
