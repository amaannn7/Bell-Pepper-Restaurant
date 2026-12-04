/**
 * Services Bell Pepper offers. The owner confirmed on 3 Dec 2026 that there is no catering or buffet
 * (and so no "Book a meeting" page either). While these are false, those pages stay off on the website
 * whatever the database says, and their screens, text groups and switches are hidden in the admin.
 * If the restaurant starts offering one, set it to true here, redeploy, then switch it on in
 * Admin > Restaurant details.
 */
export const services = {
  catering: false,
  buffet: false,
} as const;
