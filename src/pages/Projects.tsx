import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteSEO from "@/components/site/SiteSEO";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, PROJECT_CATEGORIES, PROJECT_CATEGORY_SLUGS } from "@/content/caseStudies";
import { Button } from "@/components/ui/button";
import ProjectTypeCover from "@/components/site/ProjectTypeCover";
import ProjectServices from "@/components/site/ProjectServices";
import ShareCaseStudy from "@/components/site/ShareCaseStudy";
import { inferClientType, inferRegion } from "@/lib/projectFilters";

const CLIENT_TYPES = ["All", "Estates", "Student Accommodation", "Commercial", "Retail", "Hospitality", "Healthcare", "Education", "Government", "Mining", "Events", "Automotive", "Beauty & Wellness"] as const;
const REGIONS = ["All", "South Africa", "GCC", "UK"] as const;

const Projects = () => {
  const [clientType, setClientType] = useState<string>("All");
  const [region, setRegion] = useState<string>("All");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(
    () =>
      CASE_STUDIES.filter((s) => {
        const ct = inferClientType(s.industry);
        const r = inferRegion(s.location);
        const inCategory = category === "All" || (PROJECT_CATEGORY_SLUGS[category as keyof typeof PROJECT_CATEGORY_SLUGS] ?? []).includes(s.slug);
        return inCategory && (clientType === "All" || ct === clientType) && (region === "All" || r === region);
      }),
    [clientType, region, category],
  );

  return (
    <div className="min-h-screen bg-background">
      <SiteSEO
        title="Cases — Siyakha Technology Solutions"
        description="See how our team has solved technology challenges over 10+ years across businesses, schools and multi-site operations."
        path="/projects"
      />
      <Header />
      <section className="bg-background border-b border-foreground/10">
        <div className="container mx-auto px-6 lg:px-10 py-20 md:py-28">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-foreground/60 hover:text-foreground mb-8"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back home
          </Link>
          <h1 className="font-display font-light text-4xl md:text-6xl tracking-[-0.02em] text-foreground leading-[1.02]">
            Cases.
          </h1>
          <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-foreground/75">
            See how our team has solved technology challenges over 10+ years across businesses, schools and multi-site operations.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.22em]">
            <Link to="/case-studies/specialised-data-cabling" className="inline-flex items-center gap-2 border-b border-foreground/40 pb-1 text-foreground hover:border-foreground">Specialised data cabling & troubleshooting <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            <Link to="/case-studies/projector-installations" className="inline-flex items-center gap-2 border-b border-foreground/40 pb-1 text-foreground hover:border-foreground">Projector installations <ArrowUpRight className="h-3.5 w-3.5" /></Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-6">
            <div role="group" aria-label="Case category">
              <p className="text-[10px] uppercase tracking-[0.24em] text-foreground/50 mb-2">Case category</p>
              <div className="flex flex-wrap gap-2">
                {PROJECT_CATEGORIES.map((c) => (
                  <Button
                    key={c}
                    variant="outline"
                    size="sm"
                    aria-pressed={category === c}
                    onClick={() => setCategory(c)}
                    className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] border ${category === c ? "bg-foreground text-background border-foreground" : "border-foreground/20 text-foreground/70 hover:text-foreground"}`}
                  >
                    {c}
                  </Button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-foreground/50 mb-2">Client type</p>
              <div className="flex flex-wrap gap-2">
                {CLIENT_TYPES.map((c) => (
                  <Button
                    key={c}
                    variant="outline"
                    size="sm"
                    aria-pressed={clientType === c}
                    onClick={() => setClientType(c)}
                    className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] border ${clientType === c ? "bg-foreground text-background border-foreground" : "border-foreground/20 text-foreground/70 hover:text-foreground"}`}
                  >
                    {c}
                  </Button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-foreground/50 mb-2">Region</p>
              <div className="flex flex-wrap gap-2">
                {REGIONS.map((r) => (
                  <Button
                    key={r}
                    variant="outline"
                    size="sm"
                    aria-pressed={region === r}
                    onClick={() => setRegion(r)}
                    className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] border ${region === r ? "bg-foreground text-background border-foreground" : "border-foreground/20 text-foreground/70 hover:text-foreground"}`}
                  >
                    {r}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="container mx-auto px-6 lg:px-10 py-16 md:py-20">
          {filtered.length === 0 ? (
            <p className="text-foreground/60 italic">No projects match that filter yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-foreground/15 border border-foreground/15">
              {filtered.map((s) => (
                <div
                  key={s.slug}
                  className="group relative bg-background hover:bg-foreground/[0.03] transition-colors flex flex-col"
                >
                <Link
                  to={`/case-studies/${s.slug}`}
                  className="flex flex-col flex-1"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-foreground/5">
                    {s.typeCover ? <ProjectTypeCover client={s.client} subtitle={s.typeCover.subtitle} /> : <img src={s.hero} alt={s.title} className="w-full h-full object-cover grayscale group-hover:scale-[1.03] transition-transform duration-500" loading="lazy" />}
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-foreground/50 mb-3">
                      {[inferClientType(s.industry), inferRegion(s.location)].filter(Boolean).join(" · ")}
                    </p>
                    <div className="font-display text-lg text-foreground tracking-tight leading-snug mb-3">
                      {s.client}
                    </div>
                    <p className="text-sm text-foreground/80 leading-snug mb-3">{s.title}</p>
                    <p className="text-[13px] text-foreground/70 leading-relaxed flex-1">{s.summary}</p>
                    <ProjectServices services={s.services} className="mt-4" />
                    {s.status && <p className="mt-3 text-sm font-semibold border-l-2 border-foreground pl-3">{s.status}</p>}
                    <div className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-foreground/70 group-hover:text-foreground">
                      Read case study <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </Link>
                <ShareCaseStudy study={s} className="absolute top-3 right-3 z-10" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Projects;