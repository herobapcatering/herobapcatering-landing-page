/**
 * GA4 / GTM Analytics Events for HEROBAP Landing Page
 * Privacy rule: NEVER send PII (name, instagram_username, address, health data) to GA4.
 * Only use generic event labels and campaign identifiers.
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

type GtagEvent = {
  event_category?: string;
  event_label?: string;
  value?: number;
  [key: string]: string | number | boolean | undefined;
};

function pushEvent(eventName: string, params?: GtagEvent) {
  if (typeof window === "undefined") return;

  // Google Tag Manager dataLayer push
  if (window.dataLayer) {
    window.dataLayer.push({ event: eventName, ...params });
    return;
  }

  // Direct GA4 gtag
  if (window.gtag) {
    window.gtag("event", eventName, params);
  }
}

/** Fired when the pre-launch promotional banner/module is in view */
export function trackViewPromotion(promotionId = "pre_launch_banner") {
  pushEvent("view_promotion", {
    promotion_id: promotionId,
  });
}

/** Fired when the Hero CTA button ("Daftar") is clicked */
export function trackHeroCtaClick(ctaLabel: string) {
  pushEvent("hero_cta_click", {
    event_category: "engagement",
    event_label: ctaLabel,
  });
}

/** Fired when the user first interacts with any form field */
export function trackFormStart() {
  window.fbq?.("trackCustom", "form_start");
  pushEvent("form_start", {
    event_category: "form",
    event_label: "pre_launch_registration",
  });
}

/**
 * Fired ONLY after the backend confirms the lead was successfully saved.
 * Do NOT fire this on form submission — only on successful server response.
 */
export function trackGenerateLead() {
  window.fbq?.("track", "Lead");
  pushEvent("generate_lead", {
    event_category: "conversion",
    event_label: "pre_launch",
  });
}

/** Fired when the pricing section scrolls into view */
export function trackPricingView() {
  pushEvent("pricing_view", {
    event_category: "engagement",
    event_label: "pricing_section",
  });
}

/** Fired when a pricing CTA button is clicked */
export function trackPricingCtaClick(packageId: string) {
  pushEvent("pricing_cta_click", {
    event_category: "engagement",
    event_label: packageId,
  });
}

/** Fired when an FAQ accordion item is expanded */
export function trackFaqOpen(faqId: string) {
  pushEvent("faq_open", {
    event_category: "engagement",
    event_label: faqId,
  });
}
