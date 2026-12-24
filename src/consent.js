// Cookie consent for advertising (Google AdSense).
// The ad script is only loaded after the visitor accepts advertising cookies.
// The choice itself is kept in localStorage, which is strictly necessary to remember it.

const CONSENT_KEY = 'fodpick-ad-consent'; // 'granted' | 'denied'
const ADSENSE_SRC =
  'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5270573117216515';

export function getAdConsent() {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

export function setAdConsent(value) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Storage unavailable: the choice applies to this visit only.
  }
}

export function clearAdConsent() {
  try {
    localStorage.removeItem(CONSENT_KEY);
  } catch {
    // ignore
  }
}

let adScriptRequested = false;

export function loadAdSense() {
  if (adScriptRequested || typeof document === 'undefined') return;
  adScriptRequested = true;
  const script = document.createElement('script');
  script.async = true;
  script.src = ADSENSE_SRC;
  script.crossOrigin = 'anonymous';
  document.head.appendChild(script);
}
