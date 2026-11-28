import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import paballoPhoto from "@/assets/paballo-siyakha-team.webp.asset.json";
import { enquiryHref } from "@/lib/leadForm";

/**
 * Homepage hero: ink-navy editorial two-column layout. Paballo is the main
 * photograph (DOM-placed right after the H1 so it shows early on mobile). The
 * Sun International exterior is a separate, labelled project card and is never
 * captioned as Paballo's work.
 */
/** Paballo still shows first; the cable-management clip plays over it only when motion is allowed and playback succeeds. */
const HeroMedia = ({ onPlayingChange }: { onPlayingChange?: (p: boolean) => void }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [allowMotion, setAllowMotion] = useState(false);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAllowMotion(!mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!allowMotion || failed || !v) return;
    v.play().catch(() => setFailed(true));
  }, [allowMotion, failed]);

  const showVideo = allowMotion && !failed;
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => setFailed(true));
    else v.pause();
  };

  return (
    <div className="relative border border-ink-foreground/15 bg-ink-soft p-2 lg:h-full lg:border-0 lg:border-l lg:p-0">
      <svg aria-hidden="true" className="pointer-events-none absolute -left-px top-10 z-10 hidden lg:block h-40 w-24 text-signal" viewBox="0 0 96 160" fill="none">
        <path d="M0 8H40V120H96" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="40" cy="8" r="3" fill="currentColor" />
        <circle cx="40" cy="120" r="3" fill="currentColor" />
      </svg>
      <span aria-hidden="true" className="pointer-events-none absolute right-6 top-6 z-10 hidden lg:block bg-ink/80 px-2 py-1 font-mono text-[10px] tracking-[0.2em] text-signal">
        01 / CABLE ROUTING
      </span>
      <div className="relative lg:h-full">
        <img
          src={paballoPhoto.url}
          alt="Paballo with an in-vehicle display setup"
          width={385}
          height={505}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="block w-full h-auto max-h-[30vh] sm:max-h-[46vh] lg:h-full lg:max-h-none object-cover object-top"
        />
        {showVideo && (
          <video
            ref={ref}
            src="/media/hero-cable-management-loop.mp4"
            poster={paballoPhoto.url}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => { setPlaying(true); onPlayingChange?.(true); }}
            onPause={() => { setPlaying(false); onPlayingChange?.(false); }}
            onError={() => { setFailed(true); onPlayingChange?.(false); }}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${playing ? "opacity-100" : "opacity-0"}`}
          />
        )}
      </div>
      {showVideo && (
        <button
          type="button"
          onClick={toggle}
          aria-pressed={!playing}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className="absolute bottom-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink/80 text-ink-foreground border border-ink-foreground/30 hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
        >
          {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
        </button>
      )}
    </div>
  );
};

const HomeHero = () => {
  const [clipPlaying, setClipPlaying] = useState(false);
  return (
  <section className="relative bg-ink text-ink-foreground overflow-hidden">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(hsl(var(--ink-foreground))_1px,transparent_1px),linear-gradient(90deg,hsl(var(--ink-foreground))_1px,transparent_1px)] [background-size:64px_64px]"
    />
    <div className="relative container mx-auto px-5 sm:px-6 lg:px-10 py-6 md:py-16 lg:py-28 lg:min-h-[40rem] grid gap-5 md:gap-6 lg:gap-y-8 lg:pr-[calc(42vw+2rem)] lg:content-center">
      <p className="min-w-0 flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-signal ">
        <span aria-hidden="true" className="h-px w-8 bg-mustard" />
        South African managed IT &amp; network engineering
      </p>

      <h1 className="min-w-0 font-display font-normal text-[2.15rem] leading-[1.05] sm:text-5xl lg:text-[4.5rem] xl:text-[5rem] tracking-[-0.03em] text-ink-foreground">
        IT infrastructure that keeps your business running.
      </h1>

      <div className="min-w-0 lg:absolute lg:inset-y-0 lg:right-[calc((100%-100vw)/2)] lg:w-[42vw]">
        <figure className="grid grid-cols-[minmax(0,13rem)_minmax(0,1fr)] lg:block lg:relative lg:h-full gap-4 items-start">
          <HeroMedia onPlayingChange={setClipPlaying} />
          <figcaption className="text-[11px] uppercase tracking-[0.2em] text-ink-foreground/70 max-w-[9rem] lg:max-w-none lg:absolute lg:left-8 lg:bottom-6 lg:bg-ink/80 lg:px-3 lg:py-2">
            {clipPlaying ? "Cable management in action" : "Paballo, Siyakha Technology Solutions"}
          </figcaption>
        </figure>

      </div>

      <div className="min-w-0 order-last lg:order-none">
        <p className="max-w-xl text-base md:text-lg leading-relaxed text-ink-foreground/80">
          Managed IT, connectivity, security and digital systems for businesses, schools and multi-site operations.
          From site assessment and installation to ongoing support.
        </p>
      </div>

      <div className="min-w-0 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
        <Link
          to={enquiryHref("Office Networking & Structured Cabling")}
          className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-signal text-ink px-6 py-3 text-[13px] font-medium uppercase tracking-[0.16em] hover:bg-ink-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mustard focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
        >
          Request a site assessment <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          to="/projects"
          className="inline-flex items-center justify-center min-h-[48px] border border-ink-foreground/40 text-ink-foreground px-6 py-3 text-[13px] uppercase tracking-[0.16em] hover:border-ink-foreground hover:bg-ink-foreground/[0.06] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
        >
          View our projects
        </Link>
        <Link
          to={enquiryHref("Managed IT Services")}
          className="text-[13px] text-ink-foreground/75 underline underline-offset-4 decoration-ink-foreground/30 hover:text-ink-foreground sm:ml-2 self-start sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal rounded-sm"
        >
          Need IT help now?
        </Link>
      </div>
    </div>
  </section>
);
};

export default HomeHero;
