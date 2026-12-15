/**
 * Module de gestion du consentement aux cookies pour Dango Import.
 * - Aucun script ni cookie d'audience/marketing n'est chargé avant consentement.
 * - Intègre Google Consent Mode v2 (tout à "denied" par défaut).
 * - Compatible SSR (aucun accès direct à window/document/localStorage hors client).
 */

export const CONSENT_STORAGE_KEY = 'dangoCookieConsent';
export const CONSENT_DURATION_MS = 180 * 24 * 60 * 60 * 1000; // 6 mois (180 jours)
export const OPEN_COOKIE_SETTINGS_EVENT = 'dango:open-cookie-settings';

// ============================================================================
// IDENTIFIANTS DES OUTILS DE MESURE ET MARKETING (À METTRE À JOUR SI BESOIN)
// ============================================================================
export const TRACKING_CONFIG = {
  // Google Analytics 4 (laisser vide '' pour désactiver)
  ga4MeasurementId: 'G-4WJHVRY9KK',
  // Meta Pixel / Facebook (laisser vide '' pour désactiver)
  metaPixelId: '2250509115737837',
  // TikTok Pixel (remplacer '' par votre ID ex: 'CXXXXXXXXXXXXXXX' quand disponible)
  tiktokPixelId: '',
};

const DEFAULT_CONSENT = {
  necessary: true,
  analytics: false,
  marketing: false,
};

// Cookies connus à supprimer en cas de retrait du consentement
const ANALYTICS_COOKIE_PREFIXES = ['_ga', '_gid', '_gat'];
const MARKETING_COOKIE_PREFIXES = ['_fbp', '_fbc', 'fr', '_ttp', '_tt_enable_cookie', '_gcl_au'];

/**
 * Vérifie si le code s'exécute côté navigateur.
 */
const isBrowser = () => typeof window !== 'undefined' && typeof document !== 'undefined';

/**
 * Initialise Google Consent Mode v2 avec tous les états de mesure/pub à "denied".
 */
export function initGoogleConsentMode() {
  if (!isBrowser()) return;

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
  }

  if (!window.__dangoConsentDefaultSet) {
    window.gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
      functionality_storage: 'granted',
      security_storage: 'granted',
      wait_for_update: 500,
    });
    window.__dangoConsentDefaultSet = true;
  }
}

/**
 * Met à jour les signaux Google Consent Mode v2 selon les préférences choisies.
 */
function updateGoogleConsentMode(consent) {
  if (!isBrowser()) return;
  initGoogleConsentMode();

  window.gtag('consent', 'update', {
    analytics_storage: consent.analytics ? 'granted' : 'denied',
    ad_storage: consent.marketing ? 'granted' : 'denied',
    ad_user_data: consent.marketing ? 'granted' : 'denied',
    ad_personalization: consent.marketing ? 'granted' : 'denied',
  });
}

/**
 * Lit le consentement enregistré dans localStorage s'il est encore valide (< 6 mois).
 * Retourne null si aucun choix n'a été fait ou s'il a expiré.
 */
export function getStoredConsent() {
  if (!isBrowser()) return null;

  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.updatedAt !== 'number') {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
      return null;
    }

    const isExpired = Date.now() - parsed.updatedAt > CONSENT_DURATION_MS;
    if (isExpired) {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
      return null;
    }

    return {
      necessary: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      updatedAt: parsed.updatedAt,
    };
  } catch {
    return null;
  }
}

/**
 * Enregistre le choix de consentement pour 6 mois dans localStorage.
 */
export function saveConsent(consent) {
  if (!isBrowser()) return DEFAULT_CONSENT;

  const normalized = {
    necessary: true,
    analytics: Boolean(consent?.analytics),
    marketing: Boolean(consent?.marketing),
    updatedAt: Date.now(),
  };

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(normalized));
  } catch {
    // Ignore les erreurs de quota ou de navigation privée
  }

  return normalized;
}

/**
 * Supprime les cookies dont le nom correspond aux préfixes fournis.
 */
function deleteCookiesByPrefixes(prefixes) {
  if (!isBrowser() || !document.cookie) return;

  const cookieNames = document.cookie
    .split(';')
    .map((entry) => entry.split('=')[0].trim())
    .filter(Boolean);

  const hostname = window.location.hostname;
  const hostParts = hostname.split('.');
  const candidateDomains = [undefined, hostname, `.${hostname}`];

  if (hostParts.length >= 2) {
    const rootDomain = hostParts.slice(-2).join('.');
    candidateDomains.push(rootDomain, `.${rootDomain}`);
  }

  cookieNames.forEach((name) => {
    const shouldDelete = prefixes.some(
      (prefix) => name === prefix || name.startsWith(prefix)
    );
    if (!shouldDelete) return;

    candidateDomains.forEach((domain) => {
      const domainPart = domain ? `; domain=${domain}` : '';
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainPart}`;
    });
  });
}

/**
 * Retire un script injecté dynamiquement par son attribut data-cookie-script.
 */
function removeInjectedScript(scriptId) {
  if (!isBrowser()) return;
  const existing = document.getElementById(scriptId);
  if (existing && existing.parentNode) {
    existing.parentNode.removeChild(existing);
  }
}

/**
 * Charge les outils de mesure d'audience (Google Analytics 4) uniquement si acceptés.
 */
export function loadAnalytics(consent = getStoredConsent()) {
  if (!isBrowser()) return false;
  if (!consent?.analytics) return false;

  const gaId = TRACKING_CONFIG.ga4MeasurementId?.trim();
  if (!gaId || gaId === 'G-XXXXXXXXXX') return false;

  initGoogleConsentMode();
  window[`ga-disable-${gaId}`] = false;
  updateGoogleConsentMode(consent);

  const scriptId = 'dango-ga4-script';
  if (!document.getElementById(scriptId)) {
    const script = document.createElement('script');
    script.id = scriptId;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);
  }

  if (!window.__dangoGa4Configured) {
    window.gtag('js', new Date());
    window.gtag('config', gaId, { anonymize_ip: true });
    window.__dangoGa4Configured = true;
  }

  return true;
}

/**
 * Charge les outils marketing (Meta Pixel, TikTok Pixel) uniquement si acceptés.
 */
export function loadMarketing(consent = getStoredConsent()) {
  if (!isBrowser()) return false;
  if (!consent?.marketing) return false;

  initGoogleConsentMode();
  updateGoogleConsentMode(consent);

  // 1. Meta Pixel (Facebook)
  const metaId = TRACKING_CONFIG.metaPixelId?.trim();
  if (metaId) {
    if (typeof window.fbq !== 'function') {
      (function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = true;
        n.version = '2.0';
        n.queue = [];
        t = b.createElement(e);
        t.id = 'dango-meta-pixel-script';
        t.async = true;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    }

    if (typeof window.fbq === 'function') {
      window.fbq('consent', 'grant');
      if (!window.__dangoMetaPixelInitialized) {
        window.fbq('init', metaId);
        window.fbq('track', 'PageView');
        window.__dangoMetaPixelInitialized = true;
      }
    }
  }

  // 2. TikTok Pixel (chargé uniquement si un ID valide est renseigné)
  const tiktokId = TRACKING_CONFIG.tiktokPixelId?.trim();
  if (tiktokId && tiktokId !== 'TIKTOK_PIXEL_ID') {
    if (!window.ttq) {
      (function (w, d, t) {
        w.TiktokAnalyticsObject = t;
        const ttq = (w[t] = w[t] || []);
        ttq.methods = [
          'page',
          'track',
          'identify',
          'instances',
          'debug',
          'on',
          'off',
          'once',
          'ready',
          'alias',
          'group',
          'enableCookie',
          'disableCookie',
        ];
        ttq.setAndDefer = function (obj, method) {
          obj[method] = function () {
            obj.push([method].concat(Array.prototype.slice.call(arguments, 0)));
          };
        };
        for (let i = 0; i < ttq.methods.length; i++) {
          ttq.setAndDefer(ttq, ttq.methods[i]);
        }
        ttq.load = function (e) {
          const s = d.createElement('script');
          s.id = 'dango-tiktok-pixel-script';
          s.type = 'text/javascript';
          s.async = true;
          s.src = `https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=${encodeURIComponent(e)}&lib=${t}`;
          const first = d.getElementsByTagName('script')[0];
          first.parentNode.insertBefore(s, first);
        };
      })(window, document, 'ttq');
    }

    if (window.ttq && !window.__dangoTiktokPixelInitialized) {
      window.ttq.load(tiktokId);
      window.ttq.page();
      window.__dangoTiktokPixelInitialized = true;
    } else if (window.ttq?.enableCookie) {
      window.ttq.enableCookie();
    }
  }

  return true;
}

/**
 * Désactive l'audience et supprime les cookies associés en cas de retrait.
 */
function disableAnalytics() {
  if (!isBrowser()) return;

  const gaId = TRACKING_CONFIG.ga4MeasurementId?.trim();
  if (gaId) {
    window[`ga-disable-${gaId}`] = true;
  }
  removeInjectedScript('dango-ga4-script');
  deleteCookiesByPrefixes(ANALYTICS_COOKIE_PREFIXES);
}

/**
 * Désactive le marketing et supprime les cookies associés en cas de retrait.
 */
function disableMarketing() {
  if (!isBrowser()) return;

  if (typeof window.fbq === 'function') {
    window.fbq('consent', 'revoke');
  }
  if (window.ttq?.disableCookie) {
    window.ttq.disableCookie();
  }
  removeInjectedScript('dango-meta-pixel-script');
  removeInjectedScript('dango-tiktok-pixel-script');
  deleteCookiesByPrefixes(MARKETING_COOKIE_PREFIXES);
}

/**
 * Applique immédiatement les choix utilisateur sans recharger la page.
 */
export function applyConsentPreferences(consent) {
  if (!isBrowser()) return;

  initGoogleConsentMode();
  updateGoogleConsentMode(consent);

  if (consent.analytics) {
    loadAnalytics(consent);
  } else {
    disableAnalytics();
  }

  if (consent.marketing) {
    loadMarketing(consent);
  } else {
    disableMarketing();
  }
}

/**
 * Ouvre le panneau de gestion des cookies depuis n'importe quel composant (ex. Footer).
 */
export function openCookiePreferences() {
  if (!isBrowser()) return;
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT));
}
