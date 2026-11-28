import { CONTACT } from "@/lib/contact";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/** Approved prewritten WhatsApp questions; every link targets only CONTACT.whatsappE164. */
export const WHATSAPP_QUICK_CHOICES = [
  { label: "Can I book a site assessment?", message: "Hi Siyakha, can I book a site assessment?" },
  { label: "Can you quote for Wi-Fi or network cabling?", message: "Hi Siyakha, can you quote for Wi-Fi or network cabling?" },
  { label: "Can you help with CCTV or fleet monitoring?", message: "Hi Siyakha, can you help with CCTV or fleet monitoring?" },
  { label: "Do you offer ongoing IT support?", message: "Hi Siyakha, do you offer ongoing IT support?" },
  { label: "Something else", message: "Hi Siyakha, " },
] as const;

export const whatsappChoiceUrl = (message: string) => buildWhatsAppUrl(CONTACT.whatsappE164, message);
