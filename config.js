/* Tawasol hub · site configuration. The ONLY file to edit when deploying. */
window.TAWASOL_CONFIG = {
  api: "",                         // e.g. "https://tawasol-hub-api.<your-account>.workers.dev"  (empty = preview mode, no payments or sign-in)
  assistantApi: "https://api.tawasol.me",                                    // the assistant's server, on the clinic domain
  assistantWhatsApp: "96566689362",        // the assistant’s WhatsApp number, digits only (the clinic number, live since Dec 2026) — used by “Open WhatsApp” on /manage/
  siteUrl: "https://tawasol.me",           // canonical site address, used in links the assistant sends
  supportEmail: "hello@tawasol.clinic",
  supportWhatsApp: "96566689362",      // clinic WhatsApp, digits only — used for wa.me links
  // The book is referred to Amazon, not sold here. Paste the exact product links; any left empty is hidden. If all are empty the site shows a neutral Amazon search link.
  amazon: { print: "", kindle: "", audible: "" },
  defaultLang: "en",               // first visit; afterwards the visitor's choice is remembered
};
