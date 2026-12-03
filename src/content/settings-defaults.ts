import type { SiteSettingsData } from "@/lib/types";

/**
 * Restaurant details. Sources are recorded in docs/01-research-and-plan.md.
 *
 * Verified: the English and Arabic names (official logo), the Google Maps listing and its map pin
 * (supplied by the client), and the district (Al Badiah, from the map pin).
 * Phone / WhatsApp: supplied by the owner (3 Dec 2026).
 * Opening hours: placeholder times chosen by the owner's request until the real hours are confirmed
 * (still listed in `unconfirmed`, so the admin overview keeps a reminder).
 * Not found in any public source, so left empty rather than invented: street address, email, social
 * accounts, delivery. Empty values are hidden on the site, and the fields listed in `unconfirmed`
 * show a reminder on the admin overview until they are filled in.
 */
export const settingsDefaults: SiteSettingsData = {
  nameEn: "Bell Pepper Restaurant",
  // Arabic name exactly as printed on the official logo.
  nameAr: "مطعم أبراج المدينة لتقديم الوجبات",
  // Supplied by the owner; used for calls and for WhatsApp orders.
  phone: "+966530084807",
  whatsapp: "+966530084807",
  email: null,
  // District from the listing's map pin (OpenStreetMap: Al Badiah, Shumaisi municipality, Riyadh).
  addressEn: "Al Badiah, Riyadh, Saudi Arabia",
  addressAr: "حي البديعة، الرياض، المملكة العربية السعودية",
  mapsUrl:
    "https://www.google.com/maps/place/Bell+Pepper+Restaurant/@24.620095,46.6852799,17z/data=!3m1!4b1!4m6!3m5!1s0x3e2f05006c718a0b:0x9b1b62683c1a58ce!8m2!3d24.620095!4d46.6852799!16s%2Fg%2F11x2gs11mm",
  // Coordinates of the listing's pin, so the embedded map points at the exact spot.
  mapsEmbedQuery: "24.620095,46.6852799",
  // Placeholder hours (owner asked for typical times until the real ones are confirmed): every day,
  // 6 AM to midnight. Format: 0 = Sunday ... 6 = Saturday, 24h times; a close time earlier than open
  // means after midnight. An empty list makes the site say "hours will be added soon".
  hours: [0, 1, 2, 3, 4, 5, 6].map((day) => ({ day, open: "06:00", close: "00:00", closed: false })),
  socials: {
    facebook: "",
    instagram: "",
    tiktok: "",
    snapchat: "",
    x: "",
  },
  takeawayEnabled: true,
  // Not confirmed, so off until the restaurant says it delivers.
  deliveryEnabled: false,
  deliveryFeeHalalas: null,
  deliveryNoteEn: "",
  deliveryNoteAr: "",
  // The owner confirmed there is no catering or buffet: both sections stay hidden.
  buffetEnabled: false,
  cateringEnabled: false,
  googleRating: null,
  googleReviewCount: null,
  ratingCheckedOn: null,
  unconfirmed: ["hours", "addressEn", "menu", "socials", "deliveryEnabled", "email"],
};
