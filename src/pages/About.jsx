import { Heart, Eye, ShieldCheck, Zap } from "lucide-react";
import PageHero from "../components/sections/PageHero";
import FounderSpotlight from "../components/sections/FounderSpotlight";
import CTASection from "../components/sections/CTASection";
import RevealOnScroll from "../components/ui/RevealOnScroll";
import SectionHeading from "../components/ui/SectionHeading";
import PageTransition from "../components/layout/PageTransition";
import Seo from "../components/Seo";

const values = [
  {
    icon: Eye,
    title: "Keep it simple",
    desc: "Good plans are easy to understand. We explain everything clearly with no confusing jargon.",
  },
  {
    icon: ShieldCheck,
    title: "Always honest",
    desc: "If an idea won\u2019t help your business, we tell you upfront so you never waste your budget.",
  },
  {
    icon: Zap,
    title: "Built just for you",
    desc: "We don\u2019t copy-paste the same plan for everyone. Every project is made to fit your goals.",
  },
  {
    icon: Heart,
    title: "Full responsibility",
    desc: "A senior team member looks after your work like their own business from day one.",
  },
];

export default function About() {
  return (
    <PageTransition>
      <Seo
        title="About Us"
        description="Novarav is a small studio built to think like a growth team — led by founder Dhruv Verma, judged on outcomes, not activity."
        path="/about"
      />
      <PageHero
        eyebrow="About Novarav"
        title="A small studio, built to think like a growth team."
        description="Novarav exists because most marketing work is judged on activity — posts published, ads launched — instead of outcomes. We built the studio around the opposite standard."
      />
      <FounderSpotlight />
      <section className="section-pad border-b border-charcoal/15 py-5 dark:border-ivory/10">
        <SectionHeading
          eyebrow="Our values"
          title="Our Values"
          className="mb-5"
        />
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {values.map((v, i) => (
            <RevealOnScroll key={v.title} delay={i * 0.08}>
              <div className="card flex h-full items-center gap-2.5 p-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-500/30 text-gold-500">
                  <v.icon size={16} strokeWidth={1.75} />
                </span>
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-display text-[15.5px] leading-snug text-charcoal dark:text-ivory">
                    {v.title}
                  </h3>
                  <p className="text-[12.5px] leading-snug text-charcoal-muted dark:text-ivory-muted">
                    {v.desc}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>
      <CTASection />
    </PageTransition>
  );
}
