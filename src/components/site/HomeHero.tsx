import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import paballoPhoto from "@/assets/paballo-siyakha-team.webp.asset.json";
import { enquiryHref } from "@/lib/leadForm";
import { BRAND } from "@/lib/brand";

/**
 * Master-brand homepage hero. Positioning is business-technology first —
 * specialist security/border capability lives on its own pages.
 *
 * The photograph is a single figure placed in the DOM directly after the H1 so
 * it is visible on arrival on mobile, and is grid-placed beside the copy and
 * CTAs on desktop.
 */
const HomeHero = () => (
  <section className="relative flex flex-col bg-background overflow-hidden">
    <div className="relative z-10 container mx-auto px-6 lg:px-10 pt-10">
      <div className="flex items-center justify-between gap-4 text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-foreground/70">
        <span>Johannesburg · Durban · Business Technology</span>
        <span className="hidden md:inline">{BRAND.name}</span>
      </div>
    </div>

    <div className="relative z-10 flex-1 flex items-center py-10 md:py-20">
      <div className="container mx-auto px-6 lg:px-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:grid-rows-[auto_auto_1fr_auto] lg:gap-y-0 lg:items-start">
        <p className="min-w-0 text-[11px] uppercase tracking-[0.28em] text-foreground/70 mb-6 lg:col-start-1 lg:row-start-1">
          Managed IT · Projects · Security · Digital · AI
        </p>

        <h1 className="min-w-0 max-w-4xl font-display font-light text-[2rem] sm:text-4xl md:text-5xl lg:text-[3.5rem] tracking-[-0.02em] text-foreground leading-[1.06] lg:col-start-1 lg:row-start-2">
          Your technology partner for{" "}
          <span className="italic font-extralight">growing businesses, schools</span> and{" "}
          <span className="italic font-extralight">multi-site properties</span>.
        </h1>

        <figure className="min-w-0 w-full max-w-[22rem] mx-auto lg:mx-0 lg:col-start-2 lg:row-start-1 lg:row-span-4 lg:self-center">
          <img
            src={paballoPhoto.url}
            alt="Paballo with an in-vehicle display setup"
            width={385}
            height={505}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="block w-full h-auto border border-foreground/15"
          />
          <figcaption className="mt-3 text-[11px] uppercase tracking-[0.22em] text-foreground/70">
            Paballo, Siyakha Technology Solutions
          </figcaption>
        </figure>

        <div className="min-w-0 max-w-4xl mt-8 md:mt-10 grid md:grid-cols-[1fr_auto] gap-8 md:items-end lg:col-start-1 lg:row-start-3">
          <div className="max-w-xl bg-background/45 backdrop-blur-md border border-foreground/10 rounded-lg px-5 py-5 md:px-6">
            <p className="text-base md:text-lg text-foreground leading-relaxed">
              Managed IT, networking, CCTV, websites and AI-powered business solutions — delivered by
              one accountable team across Johannesburg and Durban.
            </p>
            <p className="mt-4 text-[13px] text-foreground/70">{BRAND.ownerReplyLine}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to={enquiryHref("Managed IT Services")}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-foreground text-background px-6 py-3 text-[12px] uppercase tracking-[0.24em] hover:bg-foreground/90 transition-colors"
            >
              Get IT help <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to={enquiryHref("Office Networking & Structured Cabling")}
              className="inline-flex items-center justify-center min-h-[48px] border border-foreground/30 text-foreground px-6 py-3 text-[12px] uppercase tracking-[0.24em] hover:bg-foreground/[0.06] transition-colors"
            >
              Request a site assessment
            </Link>
          </div>
        </div>

        <div className="min-w-0 mt-6 lg:col-start-1 lg:row-start-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-foreground/70 hover:text-foreground border-b border-foreground/25 pb-1"
          >
            See our projects <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default HomeHero;
