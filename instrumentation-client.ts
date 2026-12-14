// PostHog analytics — loaded by Next.js on the client before hydration, on every page of this app.
// Cookieless: no cookies, no local/session storage, so no consent banner is needed.
// Only the production domain sends events; previews (*.vercel.app) and localhost stay silent.
import posthog from "posthog-js";

// Project token: write-only, safe in public code (PostHog org "Backspace Oddity", EU Cloud, project 399422).
const POSTHOG_TOKEN = "phc_p3kwCdH8JPJc2s35SmN3jkxf2gW45sxMYZ5qKTuiChZM";

const host = window.location.hostname;
const isProduction = host === "backspaceoddity.com" || host.endsWith(".backspaceoddity.com");

if (isProduction) {
  posthog.init(POSTHOG_TOKEN, {
    api_host: "https://eu.i.posthog.com",
    defaults: "2026-08-30",
    cookieless_mode: "always",
    person_profiles: "never",
  });

  // Goal "Book a call": any cal.com link or cal.com pop-up button, on any page.
  document.addEventListener(
    "click",
    (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const cta = target?.closest('a[href*="cal.com"], [data-cal-link]');
      if (!cta) return;
      posthog.capture("book_call_clicked", {
        cta_text: (cta.textContent ?? "").trim().slice(0, 80),
        cal_target: cta.getAttribute("href") ?? cta.getAttribute("data-cal-link"),
      });
    },
    true,
  );
}
