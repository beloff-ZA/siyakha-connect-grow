import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const NAVY = "#0F1B2D";
const MUSTARD = "#E3B23C";
const TEAL = "#1F6F6B";

const CAPABILITIES = [
  ["Digitise paperwork", "Replace forms and scattered spreadsheets with simple online forms and approvals."],
  ["Automate routine work", "Route requests, send reminders and keep teams updated without chasing by email."],
  ["Use AI where it helps", "Summarise information and help staff find answers, with people reviewing what matters."],
] as const;

const OFFERS = [
  { title: "Microsoft 365 for your team", text: "Plan licensing, email and file migration, and help people settle in afterwards.", to: "/services/managed-it" },
  { title: "Backup internet for busy sites", text: "Configure a second connection so traffic can switch over where coverage and equipment support it.", to: "/services/projects" },
  { title: "VoIP for business calls", text: "Set up extensions, call routing and multi-site telephony.", to: "/case-studies/tcts-autobody-randburg" },
] as const;

/** Homepage editorial band for digital tools, AI and automation; scoped accent colours only. */
const DigitalToolsBand = () => (
  <section aria-labelledby="digital-tools-heading" className="bg-[#FBF8F1] border-b border-foreground/10" style={{ color: NAVY }}>
    <div className="container mx-auto px-6 lg:px-10 py-20 md:py-28">
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <figure className="min-w-0 order-2 lg:order-1">
          <img src="/project-photos/siyakha-typewriter-to-digital.webp" alt="Siyakha concept: a typewriter and laptop side by side"
            width={878} height={878} loading="lazy" decoding="async" className="block w-full max-w-xl mx-auto h-auto aspect-square object-contain" />
        </figure>
        <div className="min-w-0 order-1 lg:order-2">
          <p className="text-[11px] uppercase tracking-[0.28em] font-medium mb-4" style={{ color: TEAL }}>Digital tools, AI &amp; automation</p>
          <h2 id="digital-tools-heading" className="font-display font-light text-3xl md:text-5xl tracking-[-0.02em] leading-[1.05]">
            Less admin. <span className="italic font-extralight">More time for the work that matters.</span>
          </h2>
          <div className="mt-6 h-1 w-16" style={{ backgroundColor: MUSTARD }} aria-hidden="true" />
          <p className="mt-6 text-base md:text-lg leading-relaxed opacity-90">
            Siyakha helps you move paperwork online, automate repetitive steps and put AI to work where it helps, starting with the tasks that slow your team down.
          </p>
          <ul className="mt-8 space-y-5">
            {CAPABILITIES.map(([title, text]) => (
              <li key={title} className="border-l-2 pl-4" style={{ borderColor: TEAL }}>
                <p className="font-medium">{title}</p>
                <p className="mt-1 text-sm md:text-base leading-relaxed opacity-85">{text}</p>
              </li>
            ))}
          </ul>
          <Link to="/services/ai-solutions" className="mt-10 inline-flex items-center gap-2 px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-white hover:opacity-90" style={{ backgroundColor: NAVY }}>
            Explore AI &amp; automation <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="mt-16 grid md:grid-cols-3 gap-px border" style={{ backgroundColor: "rgba(15,27,45,0.15)", borderColor: "rgba(15,27,45,0.15)" }}>
        {OFFERS.map((o) => (
          <Link key={o.title} to={o.to} className="group bg-[#FBF8F1] p-6 md:p-8 hover:bg-white transition-colors flex flex-col">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-xl tracking-tight leading-tight">{o.title}</h3>
              <ArrowUpRight className="h-4 w-4 shrink-0 mt-1" style={{ color: TEAL }} aria-hidden="true" />
            </div>
            <p className="mt-3 text-sm leading-relaxed opacity-85">{o.text}</p>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default DigitalToolsBand;
