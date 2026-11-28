import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export const PROOF_ITEMS = [
  { label: "Sun International · 1,000+ data points across five floors", to: "/case-studies/sun-international-head-office" },
  { label: "Tiger Brands · Boardroom technology", to: "/case-studies/tiger-brands-boardroom-technology" },
  { label: "School technology · 22 classrooms connected", to: "/case-studies/marist-brothers-linmeyer" },
] as const;

const ProofStrip = () => (
  <section aria-labelledby="proof-strip-label" className="border-t border-border bg-background">
    <div className="container mx-auto px-6 lg:px-10 py-5 flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-8">
      <p id="proof-strip-label" className="text-[11px] uppercase tracking-[0.28em] text-foreground/70 shrink-0">
        See our work
      </p>
      <ul className="flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-2">
        {PROOF_ITEMS.map((item) => (
          <li key={item.to}>
            <Link
              to={item.to}
              className="inline-flex items-start gap-1.5 text-sm text-foreground hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 rounded-sm"
            >
              <span>{item.label}</span>
              <ArrowUpRight className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ProofStrip;
