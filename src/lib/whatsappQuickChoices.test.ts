import { describe, expect, it } from "vitest";
import { WHATSAPP_QUICK_CHOICES, whatsappChoiceUrl } from "./whatsappQuickChoices";

describe("WhatsApp quick choices", () => {
  it("targets only the approved number and prefills each message starting with 'Hi Siyakha,'", () => {
    expect(WHATSAPP_QUICK_CHOICES).toHaveLength(5);
    for (const c of WHATSAPP_QUICK_CHOICES) {
      const url = new URL(whatsappChoiceUrl(c.message));
      expect(url.origin + url.pathname).toBe("https://wa.me/27815012993");
      expect(url.searchParams.get("text")).toBe(c.message);
      expect(c.message.startsWith("Hi Siyakha,")).toBe(true);
    }
  });
});
