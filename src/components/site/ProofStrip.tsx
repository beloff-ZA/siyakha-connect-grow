import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

/** Three real, linked project examples. Figures are per-project scope, never company-wide totals. */
export const PROOF_ITEMS = [
  {
    to: "/case-studies/sun-international-head-office",
    client: "Sun International",
    label: "Sun International · 1,000+ data points across five floors",
    figure: "1,000+",
    figureLabel: "data points across five floors",
    detail: "50 Wi-Fi access points",
  },
  {
    to: "/case-studies/tiger-brands-boardroom-technology",
    client: "Tiger Brands",
    label: "Tiger Brands · Boardroom technology",
    figure: "AV",
    figureLabel: "Boardroom technology",
    detail: "Smart board, TV & Paradox installation",
  },
  {
    to: "/case-studies/marist-brothers-linmeyer",
    client: "School technology",
    label: "School technology · 22 classrooms connected",
    figure: "22",
    figureLabel: "classrooms connected",
    detail: "Classroom networking",
  },
] as const;

const ProofStrip = () => (
  <section aria-labelledby="proof-strip-label" className="bg-background border-b border-border">
    <div className="container mx-auto px-5 sm:px-6 lg:px-10 py-10 md:py-14">
      <div className="flex items-end justify-between gap-4 mb-6">
        <h2 id="proof-strip-label" className="text-[11px] uppercase tracking-[0.28em] text-foreground/75">
          See our work
        </h2>
        <Link to="/projects" className="text-[12px] text-foreground/75 underline underline-offset-4 hover:text-foreground">
          All projects
        </Link>
      </div>
      <ul className="grid gap-px bg-border border border-border md:grid-cols-3">
        {PROOF_ITEMS.map((item) => (
          <li key={item.to} className="bg-card">
            <Link
              to={item.to}
              aria-label={item.label}
              className="group flex h-full flex-col p-6 md:p-7 hover:bg-secondary/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink"
            >
              <span className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-foreground/70">
                {item.client}
                <ArrowUpRight className="h-4 w-4 text-foreground/50 group-hover:text-foreground" aria-hidden="true" />
              </span>
              <span className="mt-5 font-display text-5xl md:text-6xl tracking-[-0.03em] text-ink leading-none">{item.figure}</span>
              <span className="mt-2 text-base text-foreground">{item.figureLabel}</span>
              <span className="mt-4 pt-4 border-t border-border text-[13px] text-foreground/70">{item.detail}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ProofStrip;
