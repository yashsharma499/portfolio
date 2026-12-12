import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/data/company-work";
import { growthHighlight, highlightCards, leadHighlight } from "@/data/highlights";
import SectionHeading from "@/components/SectionHeading";
import SpotlightCard from "@/components/SpotlightCard";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import GrowthBars from "@/components/GrowthBars";

const study = (slug: string) => {
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) throw new Error(`No case study "${slug}" for a highlight card`);
  return cs;
};

/** the pane picks up a trace of the card's accent, most of it on hover */
const tint = (accent: string) =>
  ({ "--glass-hairline": `0 0 0 1px ${accent}24` }) as CSSProperties;

function Kicker({ accent, children }: { accent: string; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
      <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accent }} aria-hidden />
      {children}
    </p>
  );
}

function Arrow({ accent }: { accent: string }) {
  return (
    <span
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45"
      style={{
        background: `${accent}12`,
        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.6), 0 0 0 1px ${accent}26`,
      }}
      aria-hidden
    >
      <ArrowUpRight size={16} style={{ color: accent }} />
    </span>
  );
}

/** a hairline that fills with the accent while the card is hovered */
function Rule({ accent }: { accent: string }) {
  return (
    <div className="relative h-px bg-border-soft" aria-hidden>
      <span className="flow-rule absolute inset-0" style={{ background: accent }} />
    </div>
  );
}

export default function Highlights() {
  const lead = study(leadHighlight.slug);
  const site = study(growthHighlight.slug);

  return (
    <section id="results" className="relative mx-auto max-w-6xl px-6 pt-16 pb-4 sm:pt-24">
      <SectionHeading
        eyebrow="Delivered in production"
        title="The numbers behind the work"
        description="Live figures from the systems I built and run at Hagerstone International. Every card opens its case study."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {/* procurement — the largest figure */}
        <Reveal className="sm:col-span-2 lg:col-span-4">
          <Link href={`/work/${lead.slug}`} data-cursor="view" className="group block h-full">
            <SpotlightCard className="flex h-full flex-col p-6 sm:p-7" style={tint(lead.accent)}>
              <div className="flex items-start justify-between gap-4">
                <Kicker accent={lead.accent}>{leadHighlight.kicker}</Kicker>
                <Arrow accent={lead.accent} />
              </div>
              <p
                className="mt-6 font-display text-5xl font-bold tracking-tight sm:text-6xl lg:text-5xl xl:text-6xl"
                style={{ color: lead.accent }}
              >
                <CountUp text={leadHighlight.value} />
              </p>
              <p className="mt-2 text-sm font-medium text-foreground">{leadHighlight.label}</p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                {leadHighlight.body}
              </p>
              <div className="min-h-7 flex-1" />
              <Rule accent={lead.accent} />
              <dl className="divide-y divide-border-soft">
                {leadHighlight.stats.map((s) => (
                  <div key={s.label} className="flex items-baseline justify-between gap-4 py-3 last:pb-0">
                    <dt className="text-sm text-muted-foreground">{s.label}</dt>
                    <dd className="font-display text-2xl font-semibold text-foreground">
                      <CountUp text={s.value} delay={0.2} />
                    </dd>
                  </div>
                ))}
              </dl>
            </SpotlightCard>
          </Link>
        </Reveal>

        {/* the website — the one result with a before and an after */}
        <Reveal delay={0.08} className="sm:col-span-2 lg:col-span-8">
          <Link href={`/work/${site.slug}`} data-cursor="view" className="group block h-full">
            <SpotlightCard className="flex h-full flex-col p-6 sm:p-7" style={tint(site.accent)}>
              <div className="flex items-start justify-between gap-4">
                <Kicker accent={site.accent}>{growthHighlight.kicker}</Kicker>
                <Arrow accent={site.accent} />
              </div>
              <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-10">
                <div>
                  <p
                    className="font-display text-6xl font-bold tracking-tight sm:text-7xl"
                    style={{ color: site.accent }}
                  >
                    <CountUp text={growthHighlight.value} />
                  </p>
                  <p className="mt-2 text-sm font-medium text-foreground">{growthHighlight.label}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {growthHighlight.body}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {growthHighlight.facts.map((f) => (
                      <li
                        key={f}
                        className="glass-chip rounded-full px-2.5 py-1 font-mono text-[10px] text-muted-foreground"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                {site.growth && <GrowthBars growth={site.growth} accent={site.accent} />}
              </div>
              <div className="min-h-6 flex-1" />
              <Rule accent={site.accent} />
              <p className="pt-4 font-mono text-[10px] leading-relaxed text-subtle-foreground">
                {site.growth?.source}
              </p>
            </SpotlightCard>
          </Link>
        </Reveal>

        {highlightCards.map((card, i) => {
          const { accent, slug } = study(card.slug);
          return (
            <Reveal key={card.slug} delay={0.05 * i} className="lg:col-span-3">
              <Link href={`/work/${slug}`} data-cursor="view" className="group block h-full">
                <SpotlightCard className="flex h-full flex-col p-6" style={tint(accent)}>
                  <div className="flex items-start justify-between gap-3">
                    <Kicker accent={accent}>{card.kicker}</Kicker>
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-subtle-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden
                    />
                  </div>
                  <p
                    className="mt-5 font-display text-4xl font-bold tracking-tight"
                    style={{ color: accent }}
                  >
                    <CountUp text={card.value} />
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-foreground">{card.label}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{card.body}</p>
                  <div className="min-h-5 flex-1" />
                  <Rule accent={accent} />
                  <ul className="flex flex-wrap content-start gap-x-3 gap-y-0.5 pt-3 font-mono text-[10px] leading-relaxed text-subtle-foreground lg:min-h-11.5">
                    {card.facts.map((f) => (
                      <li key={f} className="whitespace-nowrap">
                        {f}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
