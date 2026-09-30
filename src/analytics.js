const GA_MEASUREMENT_ID = "G-P0LV3KCX31";
const CONSENT_KEY = "analytics_consent";

export const CONSENT_GRANTED = "granted";
export const CONSENT_DENIED = "denied";

const readConsent = () => {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
};

let loaded = false;

// Google Analytics is only loaded after the user explicitly accepts it (GDPR)
const loadAnalytics = () => {
  if (loaded) return;
  loaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, { anonymize_ip: true });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
};

export const getConsent = readConsent;

export const setConsent = (value) => {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // storage unavailable, the choice only lasts for this page load
  }
  if (value === CONSENT_GRANTED) loadAnalytics();
};

// Forget the stored choice and drop GA cookies so the banner asks again
export const resetConsent = () => {
  try {
    localStorage.removeItem(CONSENT_KEY);
  } catch {
    // ignore
  }
  const domain = window.location.hostname.split(".").slice(-2).join(".");
  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0].trim();
    if (name === "_ga" || name.startsWith("_ga_")) {
      for (const d of ["", `; domain=.${domain}`, `; domain=${window.location.hostname}`]) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
      }
    }
  });
};

export const initAnalytics = () => {
  if (readConsent() === CONSENT_GRANTED) loadAnalytics();
};
