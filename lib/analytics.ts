export type AnalyticsEventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: string, params: AnalyticsEventParams = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;

  window.gtag("event", name, {
    ...params,
    page_path: window.location.pathname,
  });

  // Google Ads: contact intent via a phone link, not a completed call.
  if (name === "contact_phone_click" || name === "bathroom_call_click") {
    window.gtag("event", "conversion", {
      send_to: "AW-18577386610/gd7KCP_P1ckdEPLYsZpF",
    });
  }
}
