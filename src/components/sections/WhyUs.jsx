import { Check, Minus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import RevealOnScroll from '../ui/RevealOnScroll';
import SectionHeading from '../ui/SectionHeading';

const KPIS = [
  { value: '24h', label: 'Response Guarantee' },
  { value: '7+', label: 'Verified Accounts' },
  { value: '0', label: 'Long Lock-Ins' },
  { value: '100%', label: 'Transparent Data' },
];

const COMPARISON_ROWS = [
  {
    feature: 'Strategy & Plan',
    typical: 'Generic templates copied across clients',
    novarav: 'Custom growth roadmap built for your market',
  },
  {
    feature: 'Team Access',
    typical: 'Passed to junior account managers',
    novarav: 'Direct senior team led by the founder',
  },
  {
    feature: 'Reporting',
    typical: 'Confusing spreadsheets & vanity clicks',
    novarav: 'Simple monthly reports tied to calls & leads',
  },
  {
    feature: 'Contracts',
    typical: '6–12 month strict lock-in agreements',
    novarav: 'Flexible monthly work earned by results',
  },
  {
    feature: 'Account Ownership',
    typical: 'Agency holds ad accounts & assets',
    novarav: 'You always own 100% of your data & ads',
  },
];

export default function WhyUs() {
  return (
    <section className="border-b border-black/15 bg-paper/80 text-charcoal dark:border-ivory/10 dark:bg-[#F6F0E6]/90 dark:text-black">
      <div className="section-pad py-5">
        <SectionHeading
          eyebrow="The Novarav Advantage"
          title="Why Choose Us"
          description="Clear work, direct ownership, and real growth numbers — side by side."
          align="center"
          lightSurface
          className="mb-5"
        />

        {/* 4-Column Sharp KPI Strip */}
        <RevealOnScroll>
          <div className="mb-5 grid grid-cols-2 border border-black/20 bg-white lg:grid-cols-4">
            {KPIS.map((kpi, idx) => (
              <div
                key={kpi.label}
                className={`flex flex-col items-center justify-center px-4 py-5 text-center ${
                  idx % 2 === 1 ? 'border-l border-black/15' : ''
                } ${idx >= 2 ? 'border-t border-black/15 lg:border-t-0 lg:border-l' : ''}`}
              >
                <span className="font-display text-[32px] leading-none text-[#7D5822] sm:text-[38px]">
                  {kpi.value}
                </span>
                <span className="mt-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-black/65">
                  {kpi.label}
                </span>
              </div>
            ))}
          </div>
        </RevealOnScroll>

        {/* Maviinci-style 3-Column Comparison Table */}
        <RevealOnScroll delay={0.08}>
          <div className="overflow-x-auto border border-black/20 bg-white">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-black/15 text-[10.5px] font-bold uppercase tracking-[0.2em]">
                  <th className="w-[24%] px-5 py-4 text-black/55">What Matters</th>
                  <th className="w-[38%] border-l border-black/10 px-5 py-4 text-black/55">
                    Typical Agency
                  </th>
                  <th className="w-[38%] bg-black px-5 py-4 text-white">
                    With Novarav
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="border-b border-black/10 last:border-b-0">
                    <td className="px-5 py-4 font-display text-[16px] text-black">
                      {row.feature}
                    </td>
                    <td className="border-l border-black/10 px-5 py-4 text-[13px] text-black/65">
                      <span className="inline-flex items-start gap-2">
                        <Minus size={14} className="mt-0.5 shrink-0 text-black/40" />
                        {row.typical}
                      </span>
                    </td>
                    <td className="bg-black px-5 py-4 text-[13px] font-medium text-ivory">
                      <span className="inline-flex items-start gap-2">
                        <Check size={14} className="mt-0.5 shrink-0 text-gold-400" />
                        {row.novarav}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RevealOnScroll>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/contact"
            className="inline-flex h-[50px] items-center gap-2.5 bg-black px-7 text-[13px] font-semibold tracking-[0.04em] text-ivory transition-colors hover:bg-[#1A1816]"
          >
            Start your growth plan
            <ArrowRight size={15} className="text-gold-400" />
          </Link>
          <Link
            to="/results"
            className="btn h-[50px] border border-dashed border-[#5A3D02]/80 px-7 text-[13px] font-semibold text-black transition-colors hover:bg-black/5 hover:text-[#5A3D02]"
          >
            View verified results
          </Link>
        </div>
      </div>
    </section>
  );
}
