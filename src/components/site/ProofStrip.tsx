import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import sunExterior from "@/assets/sun-international-head-office.jpg.asset.json";

/** Sun International spotlight figures: per-project scope, never company-wide totals. */
export const SPOTLIGHT_FIGURES = [
  { figure: "1,000+", label: "data points" },
  { figure: "5", label: "floors" },
  { figure: "50", label: "Wi-Fi access points" },
] as const;

/** Secondary real, linked project examples (Sun is featured separately, not repeated here). */
export const PROOF_ITEMS = [
  {
    to: "/case-studies/tiger-brands-boardroom-technology",
    client: "Tiger Brands",
    label: "Tiger Brands · Boardroom technology",
    figure: "AV",
    figureLabel: "Boardroom technology",
  },
  {
    to: "/case-studies/marist-brothers-linmeyer",
    client: "School technology",
    label: "School technology · 22 classrooms connected",
    figure: "22",
    figureLabel: "classrooms connected",
  },
] as const;

const linkFocus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2";

const ProofStrip = () => (
  <section aria-labelledby="featured-work-heading" className="bg-background border-b border-border">
    <div className="container mx-auto px-5 sm:px-6 lg:px-10 py-14 md:py-24">
      <div className="grid gap-8 lg:gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-center">
        <img
          src={sunExterior.url}
          alt="Sun International head office exterior"
          loading="lazy"
          decoding="async"
          className="block w-full aspect-[4/3] object-cover border border-border"
        />
        <div className="min-w-0">
          <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-ink font-medium">
            <span aria-hidden="true" className="h-px w-8 bg-mustard" />
            PROVEN IN THE FIELD
          </p>
          <h2 id="featured-work-heading" className="mt-4 font-display font-normal text-3xl md:text-5xl tracking-[-0.02em] leading-[1.05] text-ink">
            Sun International: a five-floor network rollout
          </h2>
          <p className="mt-5 text-base md:text-lg leading-relaxed text-foreground/80">
            Data-point repositioning and installation across five floors of the Sun International head office.
          </p>
          <dl className="mt-8 grid grid-cols-3 border-y border-border divide-x divide-border">
            {SPOTLIGHT_FIGURES.map((f) => (
              <div key={f.label} className="py-5 px-3 first:pl-0">
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-3xl md:text-4xl tracking-[-0.03em] text-ink leading-none">{f.figure}</dd>
                <dd className="mt-2 text-[12px] md:text-[13px] text-foreground/75">{f.label}</dd>
              </div>
            ))}
          </dl>
          <Link
            to="/case-studies/sun-international-head-office"
            className={`mt-8 inline-flex items-center gap-2 min-h-[44px] bg-ink text-ink-foreground px-6 py-3 text-[12px] uppercase tracking-[0.18em] hover:opacity-90 ${linkFocus}`}
          >
            Read the case study <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <dl className="mt-14 md:mt-20 grid gap-px bg-border border-y border-border sm:grid-cols-2">
        {[
          { figure: "500+", label: "Hikvision cameras installed in 2026 alone" },
          { figure: "20,000 m", label: "of CAT6 cable installed in 2026 across 5 locations in South Africa" },
        ].map((f) => (
          <div key={f.figure} className="bg-background flex flex-wrap items-baseline gap-x-4 gap-y-1 py-6 sm:px-6 sm:first:pl-0">
            <dt className="sr-only">{f.label}</dt>
            <dd className="font-display text-4xl md:text-5xl tracking-[-0.03em] text-ink leading-none">{f.figure}</dd>
            <dd className="text-base md:text-lg text-foreground/80">{f.label}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 md:mt-14 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div>
          <h3 className="text-[11px] uppercase tracking-[0.28em] text-foreground/75 mb-4">More cases</h3>
          <ul className="grid gap-px bg-border border border-border sm:grid-cols-2">
            {PROOF_ITEMS.map((item) => (
              <li key={item.to} className="bg-card">
                <Link
                  to={item.to}
                  aria-label={item.label}
                  className="group flex items-center gap-5 p-5 hover:bg-secondary/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink"
                >
                  <span className="font-display text-3xl tracking-[-0.03em] text-ink leading-none w-14 shrink-0">{item.figure}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] uppercase tracking-[0.22em] text-foreground/70">{item.client}</span>
                    <span className="mt-1 block text-sm text-foreground">{item.figureLabel}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-foreground/50 group-hover:text-foreground shrink-0" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Explore Siyakha" className="flex flex-wrap gap-3">
          <Link to="/services" className={`inline-flex items-center gap-2 min-h-[44px] border border-ink px-5 py-3 text-[12px] uppercase tracking-[0.18em] text-ink hover:bg-ink hover:text-ink-foreground ${linkFocus}`}>
            Our services <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link to="/projects" className={`inline-flex items-center gap-2 min-h-[44px] border border-ink px-5 py-3 text-[12px] uppercase tracking-[0.18em] text-ink hover:bg-ink hover:text-ink-foreground ${linkFocus}`}>
            All cases <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </div>
  </section>
);

export default ProofStrip;
