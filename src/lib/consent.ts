/** The visitor's saved cookie choice: "granted", "declined" or nothing yet. */
export const CONSENT_KEY = "taish-optional-consent";

/** EEA, UK and Switzerland: analytics cookies wait for a yes. */
const ASK_FIRST = [
  "AT", "BE", "BG", "CH", "CY", "CZ", "DE", "DK", "EE", "ES", "FI", "FR", "GB", "GR", "HR", "HU",
  "IE", "IS", "IT", "LI", "LT", "LU", "LV", "MT", "NL", "NO", "PL", "PT", "RO", "SE", "SI", "SK",
];

/**
 * Google tag setup (Consent Mode). A saved choice always wins. Without one,
 * analytics is off in the countries above and on elsewhere; advertising storage
 * is off everywhere. The default must be set before the first config call.
 */
export function googleTagScript(measurementId: string) {
  return `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    var saved = null;
    try { saved = localStorage.getItem(${JSON.stringify(CONSENT_KEY)}); } catch (e) {}
    var off = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
    if (saved === 'granted' || saved === 'declined') {
      gtag('consent', 'default', Object.assign({ analytics_storage: saved === 'granted' ? 'granted' : 'denied' }, off));
    } else {
      gtag('consent', 'default', Object.assign({ analytics_storage: 'denied', region: ${JSON.stringify(ASK_FIRST)} }, off));
      gtag('consent', 'default', Object.assign({ analytics_storage: 'granted' }, off));
    }
    // The embedded map runs on other people's sites, so it never measures their visitors.
    if (location.pathname.indexOf('/embed') === 0) window['ga-disable-' + ${JSON.stringify(measurementId)}] = true;
    gtag('js', new Date());
    gtag('config', ${JSON.stringify(measurementId)});
  `;
}
