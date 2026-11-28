import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { enquiryHref } from "@/lib/leadForm";

type Marker = { label: string; x: number; y: number; side: "left" | "right" };

/**
 * Illustrative brand scenes (not client deployments or endorsements), shown in
 * this exact order. `focusX` is the horizontal anchor (0–1) kept in view when
 * the 2.4:1 photo is cropped. Marker x/y are percentages of the full photo.
 */
export const HERO_SLIDES = [
  { src: "/media/home/siyakha-hero-train.webp", label: "Connected work", alt: "Professional working on a laptop aboard a train", focusX: 0.62 },
  { src: "/media/home/siyakha-hero-golf.webp", label: "Performance", alt: "Golfer mid-swing on a course at dawn", focusX: 0.66 },
  {
    src: "/media/home/siyakha-hero-fleet.webp", label: "Smart fleet solutions", alt: "Truck driver on a highway with a dash camera and mounted dash tablet", focusX: 0.66,
    markers: [
      { label: "Vehicle camera", x: 66, y: 26, side: "left" },
      { label: "GPS & telematics", x: 57.5, y: 58, side: "right" },
    ] as Marker[],
  },
  { src: "/media/home/siyakha-hero-bus.webp", label: "Safer school transport", alt: "School bus interior with a ceiling dome camera", focusX: 0.72 },
  {
    src: "/media/home/siyakha-hero-mining.webp", label: "Mining AI administration & technology solutions", alt: "Illustrative scene: haul truck in an open-pit mine at dusk", focusX: 0.7,
    note: { title: "Mining AI administration & technology solutions", text: "Digital workflows, reporting and technology support for mining operations.", to: "/services/ai-solutions", cta: "Explore AI & automation" },
  },
] as const;

export const HERO_INTERVAL_MS = 3500;

/** Box that reproduces object-cover inside a size container so markers stay aligned to the photo. */
const coverBox = (focusX: number): CSSProperties => ({
  position: "absolute",
  top: "50%",
  width: "max(100cqw, 240cqh)",
  height: "max(100cqh, 41.667cqw)",
  left: `calc(${focusX} * (100cqw - max(100cqw, 240cqh)))`,
  transform: "translateY(-50%)",
});

const HomeHero = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [restReady, setRestReady] = useState(false);
  const firstRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const u = () => setReduced(mq.matches);
    u();
    mq.addEventListener("change", u);
    return () => mq.removeEventListener("change", u);
  }, []);

  useEffect(() => {
    const img = firstRef.current;
    if (!img || img.complete) { setRestReady(true); return; }
    const done = () => setRestReady(true);
    img.addEventListener("load", done);
    img.addEventListener("error", done);
    return () => { img.removeEventListener("load", done); img.removeEventListener("error", done); };
  }, []);

  const active = HERO_SLIDES[index];
  const note = "note" in active ? active.note : null;
  const rotating = !reduced && !paused && !hovering;
  useEffect(() => {
    if (!rotating) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % HERO_SLIDES.length), HERO_INTERVAL_MS);
    return () => window.clearTimeout(t);
  }, [rotating, index]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Siyakha Technology Solutions"
      className="relative bg-ink text-ink-foreground overflow-clip h-[max(620px,82svh)] md:h-[max(700px,min(41.667vw,760px))] [container-type:size]"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setHovering(false); }}
    >
      {HERO_SLIDES.map((s, i) => {
        if (i > 0 && !restReady) return null;
        const active = i === index;
        return (
          <div
            key={s.src}
            data-testid="hero-slide"
            data-active={active}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none ${active ? "opacity-100" : "opacity-0"}`}
          >
            <div style={coverBox(s.focusX)}>
              <img
                ref={i === 0 ? firstRef : undefined}
                src={s.src}
                alt={active ? s.alt : ""}
                width={1920}
                height={800}
                loading="eager"
                fetchPriority={i === 0 ? "high" : "low"}
                decoding="async"
                className="block h-full w-full object-cover"
              />
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/0 md:bg-gradient-to-r md:from-ink md:via-ink/70 md:to-transparent" />
            {"markers" in s && (
              <div style={coverBox(s.focusX)} className="pointer-events-none">
              {"markers" in s && s.markers?.map((m) => (
                <span key={m.label} data-testid="hero-marker" className="absolute hidden md:flex items-center gap-2" style={{ left: `${m.x}%`, top: `${m.y}%`, transform: m.side === "left" ? "translate(calc(-100% + 6px), -50%)" : "translate(-6px, -50%)", flexDirection: m.side === "left" ? "row" : "row-reverse" }}>
                  <span className="whitespace-nowrap bg-ink/90 border border-signal/60 px-2.5 py-1 text-[11px] uppercase tracking-[0.18em] text-ink-foreground">{m.label}</span>
                  <span aria-hidden="true" className="h-px w-10 bg-signal" />
                  <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full bg-signal ring-4 ring-signal/25" />
                </span>
              ))}
              </div>
            )}
          </div>
        );
      })}


      <div className="relative h-full container mx-auto px-5 sm:px-6 lg:px-10 flex flex-col justify-end md:justify-center pb-24 md:pb-20 pt-10">
        <div className="max-w-2xl">
          <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] md:tracking-[0.24em] text-signal">
            <span aria-hidden="true" className="h-px w-8 shrink-0 bg-mustard" />
            Enterprise ICT · Level 1 B-BBEE
          </p>
          <h1 className="mt-4 font-display font-normal text-[2.15rem] leading-[1.05] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] tracking-normal">
            <span className="block">Your operations can’t stop.</span>{" "}
            <span className="block">Your technology shouldn’t either.</span>
          </h1>
          <p className="mt-4 md:mt-5 max-w-xl text-sm sm:text-base md:text-lg leading-relaxed text-ink-foreground/85">
            Keep your sites connected, your systems secure and your teams productive. Siyakha designs, installs and supports the networks, security and automation your business depends on.
          </p>
          {note && (
            <div data-testid="hero-slide-note" className="mt-3 max-w-xl text-xs md:text-sm leading-relaxed text-ink-foreground/85">
              <p className="text-signal font-medium">{note.title}</p>
              <p className="hidden sm:block">{note.text}{" "}
                <Link to={note.to} className="text-signal underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal rounded-sm">{note.cta}</Link>
              </p>
            </div>
          )}
          <div className="mt-6 md:mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
            <Link
              to={enquiryHref("Office Networking & Structured Cabling")}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-signal text-ink px-4 sm:px-6 py-3 text-xs sm:text-[13px] font-medium uppercase tracking-[0.12em] sm:tracking-[0.16em] hover:bg-ink-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mustard focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              Request a site assessment <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center justify-center min-h-[48px] border border-ink-foreground/50 bg-ink/40 text-ink-foreground px-6 py-3 text-[13px] uppercase tracking-[0.16em] hover:border-ink-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              View our cases
            </Link>
            <Link
              to={enquiryHref("Managed IT Services")}
              className="hidden sm:inline text-[13px] text-ink-foreground/80 underline underline-offset-4 decoration-ink-foreground/40 hover:text-ink-foreground sm:ml-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal rounded-sm"
            >
              Need IT help now?
            </Link>
          </div>
        </div>
      </div>

      {/* Phone-only device labels for the fleet scene (markers are hidden below md). */}
      {index === 2 && (
        <p data-testid="hero-marker-strip" className="md:hidden absolute left-5 right-5 bottom-[4.25rem] flex flex-wrap gap-2 text-[10px] uppercase tracking-[0.16em]" aria-hidden="true">
          {(HERO_SLIDES[2].markers ?? []).map((m) => (
            <span key={m.label} className="inline-flex items-center gap-1.5 bg-ink/85 border border-signal/50 px-2 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-signal" />{m.label}
            </span>
          ))}
        </p>
      )}

      <div className="absolute inset-x-0 bottom-0">
        <div className="container mx-auto px-5 sm:px-6 lg:px-10 pb-4 md:pb-6 flex items-center gap-2 md:gap-3">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            disabled={reduced}
            aria-label={paused || reduced ? "Play slideshow" : "Pause slideshow"}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink-foreground/40 bg-ink/70 hover:border-ink-foreground disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
          >
            {paused || reduced ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
          </button>
          <div role="group" aria-label="Choose a scene" className="flex min-w-0 flex-1 gap-1.5 md:gap-3">
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Scene ${i + 1} of ${HERO_SLIDES.length}: ${s.label}`}
                aria-current={i === index ? "true" : undefined}
                className="group min-w-0 flex-1 text-left py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
              >
                <span className={`block h-0.5 ${i === index ? "bg-signal" : "bg-ink-foreground/35 group-hover:bg-ink-foreground/70"}`} />
                <span className={`mt-2 hidden md:block line-clamp-2 text-[11px] leading-snug uppercase tracking-[0.18em] ${i === index ? "text-ink-foreground" : "text-ink-foreground/60"}`}>{s.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
