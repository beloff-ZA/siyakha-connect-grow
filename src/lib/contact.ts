/**
 * Single source of truth for Siyakha's verified public contact points.
 * These values already existed across the site — do not invent new ones.
 */
export const CONTACT = {
  whatsappE164: "+27815012993",
  whatsappDisplay: "081 501 2993",
  email: "nikita@siyakhatechnology.co.za",
  ownerName: "Nikita Jacobs",
} as const;

export const mailtoHref = `mailto:${CONTACT.email}`;
