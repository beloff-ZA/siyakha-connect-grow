import { MessageCircle } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CONTACT } from "@/lib/contact";
import { WHATSAPP_QUICK_CHOICES, whatsappChoiceUrl } from "@/lib/whatsappQuickChoices";

export const WhatsAppChoiceList = ({ onPick }: { onPick?: () => void }) => (
  <ul className="flex flex-col" aria-label="Quick WhatsApp questions">
    {WHATSAPP_QUICK_CHOICES.map((c) => (
      <li key={c.label}>
        <a
          href={whatsappChoiceUrl(c.message)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onPick}
          className="block px-3 py-2.5 text-sm text-foreground hover:bg-secondary focus-visible:outline-none focus-visible:bg-secondary focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-foreground"
        >
          {c.label}
          <span className="sr-only"> (opens WhatsApp in a new tab)</span>
        </a>
      </li>
    ))}
  </ul>
);

/** Compact accessible chooser of prewritten WhatsApp questions; nothing is sent automatically. */
const WhatsAppChooser = ({ className = "", label, compact = false, side = "bottom" }: {
  className?: string;
  label?: string;
  compact?: boolean;
  side?: "top" | "bottom";
}) => (
  <Popover>
    <PopoverTrigger
      aria-label={`WhatsApp ${CONTACT.whatsappDisplay}: choose a question`}
      className={`inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current rounded-sm ${className}`}
    >
      <MessageCircle className="h-4 w-4 flex-shrink-0" strokeWidth={1.5} aria-hidden="true" />
      <span className={compact ? "hidden lg:inline" : undefined}>{label ?? `WhatsApp ${CONTACT.whatsappDisplay}`}</span>
    </PopoverTrigger>
    <PopoverContent side={side} sideOffset={8} collisionPadding={16} align="center" className="w-[min(20rem,calc(100vw-2rem))] max-h-[var(--radix-popover-content-available-height)] overflow-y-auto p-1 rounded-none">
      <p className="px-3 pt-2 pb-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
        Pick a question · you can edit it in WhatsApp
      </p>
      <WhatsAppChoiceList />
    </PopoverContent>
  </Popover>
);

export default WhatsAppChooser;
