import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, ShieldCheck, X } from 'lucide-react';
import {
  OPEN_COOKIE_SETTINGS_EVENT,
  applyConsentPreferences,
  getStoredConsent,
  initGoogleConsentMode,
  saveConsent,
} from '../utils/cookieConsent';

// URL interne de la politique de confidentialité (à adapter si besoin)
const PRIVACY_POLICY_URL = '/politique-confidentialite';

/**
 * Interrupteur accessible (clavier + lecteur d'écran) pour une catégorie de cookies.
 */
function ConsentToggle({ id, checked, disabled = false, label, onChange }) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] focus-visible:ring-offset-2 ${
        disabled
          ? 'cursor-not-allowed border-emerald-600 bg-emerald-600 opacity-85'
          : checked
          ? 'cursor-pointer border-[#FF6B00] bg-[#FF6B00]'
          : 'cursor-pointer border-slate-300 bg-slate-200'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
}

/**
 * Bannière et panneau de personnalisation du consentement aux cookies.
 * Branché une seule fois à la racine de l'application (App.js).
 */
export default function CookieConsent() {
  // Ne pas lire localStorage avant le montage côté client (compatibilité SSR)
  const [mounted, setMounted] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [showPanel, setShowPanel] = useState(false);
  const [hasSavedChoice, setHasSavedChoice] = useState(false);

  // Par défaut : Nécessaires actif, Audience et Marketing désactivés
  const [preferences, setPreferences] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  // Initialisation côté client uniquement
  useEffect(() => {
    setMounted(true);
    initGoogleConsentMode();

    const stored = getStoredConsent();
    if (stored) {
      setHasSavedChoice(true);
      setPreferences({
        necessary: true,
        analytics: stored.analytics,
        marketing: stored.marketing,
      });
      setShowBanner(false);
      applyConsentPreferences(stored);
    } else {
      setHasSavedChoice(false);
      setShowBanner(true);
      applyConsentPreferences({
        necessary: true,
        analytics: false,
        marketing: false,
      });
    }
  }, []);

  // Écoute l'ouverture du panneau depuis le lien « Gérer mes cookies » du footer
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handleOpenSettings = () => {
      const stored = getStoredConsent();
      setPreferences({
        necessary: true,
        analytics: stored ? stored.analytics : false,
        marketing: stored ? stored.marketing : false,
      });
      setShowPanel(true);
    };

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
    return () => {
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
    };
  }, []);

  // Fermeture du panneau via la touche Échap
  useEffect(() => {
    if (!showPanel || typeof window === 'undefined') return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowPanel(false);
        if (!hasSavedChoice) {
          setShowBanner(true);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showPanel, hasSavedChoice]);

  const commitChoice = useCallback((nextChoice) => {
    const saved = saveConsent(nextChoice);
    setPreferences({
      necessary: true,
      analytics: saved.analytics,
      marketing: saved.marketing,
    });
    setHasSavedChoice(true);
    setShowBanner(false);
    setShowPanel(false);
    applyConsentPreferences(saved);
  }, []);

  const handleAcceptAll = () => {
    commitChoice({ necessary: true, analytics: true, marketing: true });
  };

  const handleRejectAll = () => {
    commitChoice({ necessary: true, analytics: false, marketing: false });
  };

  const handleSaveCustom = () => {
    commitChoice(preferences);
  };

  const handleOpenCustomize = () => {
    setShowPanel(true);
  };

  const handleClosePanel = () => {
    setShowPanel(false);
    if (!hasSavedChoice) {
      setShowBanner(true);
    }
  };

  if (!mounted) return null;

  // Style commun garantissant la même importance visuelle pour les 3 boutons principaux
  const equalActionBtnClass =
    'inline-flex min-h-[42px] items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-[#FF6B00] hover:bg-[#FFF3EB] hover:text-[#CC4D00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] focus-visible:ring-offset-2';

  return (
    <>
      {/* =======================================================
          BANNIÈRE EN BAS DE L'ÉCRAN (NON BLOQUANTE)
      ======================================================= */}
      {showBanner && !showPanel && (
        <aside
          aria-label="Consentement aux cookies"
          className="fixed inset-x-0 bottom-0 z-[70] p-3 sm:p-5 pointer-events-none"
        >
          <div className="pointer-events-auto mx-auto max-w-5xl max-h-[85dvh] overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xl">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#FF6B00]">
                  <Cookie size={20} aria-hidden="true" />
                </div>

                <div className="text-sm leading-relaxed text-slate-700">
                  <p className="font-bold text-slate-900">
                    Gestion de vos préférences de cookies
                  </p>
                  <p className="mt-1">
                    Nous utilisons des cookies pour mesurer l&apos;audience afin d&apos;améliorer le site et pour vous proposer des publicités adaptées.{' '}
                    <Link
                      to={PRIVACY_POLICY_URL}
                      className="font-semibold text-[#CC4D00] underline underline-offset-2 hover:text-[#FF6B00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
                    >
                      Politique de confidentialité
                    </Link>
                    .
                  </p>
                </div>
              </div>

              {/* Trois boutons de même importance visuelle */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:shrink-0">
                <button
                  type="button"
                  onClick={handleRejectAll}
                  className={equalActionBtnClass}
                >
                  Tout refuser
                </button>

                <button
                  type="button"
                  onClick={handleOpenCustomize}
                  className={equalActionBtnClass}
                >
                  Personnaliser
                </button>

                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className={equalActionBtnClass}
                >
                  Tout accepter
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* =======================================================
          PANNEAU DE PERSONNALISATION DES COOKIES
      ======================================================= */}
      {showPanel && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center overflow-y-auto bg-slate-950/50 p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-panel-title"
        >
          <div className="flex max-h-[90dvh] w-full max-w-xl flex-col rounded-t-2xl sm:rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
            {/* En-tête du panneau */}
            <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck size={20} className="text-[#FF6B00]" aria-hidden="true" />
                <h2
                  id="cookie-panel-title"
                  className="text-base sm:text-lg font-bold text-slate-900"
                >
                  Paramètres des cookies
                </h2>
              </div>

              <button
                type="button"
                onClick={handleClosePanel}
                aria-label="Fermer le panneau des cookies"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
              >
                <X size={18} />
              </button>
            </div>

            {/* Corps du panneau */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-4 space-y-4">
              <p className="text-sm leading-relaxed text-slate-600">
                Choisissez les catégories de cookies que vous autorisez sur Dango Import. Vous pouvez modifier votre choix à tout moment.{' '}
                <Link
                  to={PRIVACY_POLICY_URL}
                  onClick={() => setShowPanel(false)}
                  className="font-semibold text-[#CC4D00] underline underline-offset-2 hover:text-[#FF6B00]"
                >
                  Consulter la politique de confidentialité
                </Link>
                .
              </p>

              {/* Catégorie 1 : Nécessaires */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <label
                      htmlFor="cookie-necessary"
                      className="text-sm font-bold text-slate-900"
                    >
                      Nécessaires
                    </label>
                    <span className="ml-2 inline-block rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                      Toujours actif
                    </span>
                  </div>
                  <ConsentToggle
                    id="cookie-necessary"
                    checked={true}
                    disabled={true}
                    label="Cookies nécessaires toujours actifs"
                    onChange={() => {}}
                  />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Indispensables au fonctionnement du site : connexion à votre compte, gestion du panier, favoris et sécurisation du paiement.
                </p>
              </div>

              {/* Catégorie 2 : Audience */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between gap-4">
                  <label
                    htmlFor="cookie-analytics"
                    className="text-sm font-bold text-slate-900 cursor-pointer"
                  >
                    Audience
                  </label>
                  <ConsentToggle
                    id="cookie-analytics"
                    checked={preferences.analytics}
                    label="Activer les cookies de mesure d'audience"
                    onChange={(val) =>
                      setPreferences((prev) => ({ ...prev, analytics: val }))
                    }
                  />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Permettent de mesurer la fréquentation et les pages consultées (Google Analytics 4) afin d&apos;améliorer les performances du site.
                </p>
              </div>

              {/* Catégorie 3 : Marketing */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between gap-4">
                  <label
                    htmlFor="cookie-marketing"
                    className="text-sm font-bold text-slate-900 cursor-pointer"
                  >
                    Marketing
                  </label>
                  <ConsentToggle
                    id="cookie-marketing"
                    checked={preferences.marketing}
                    label="Activer les cookies marketing"
                    onChange={(val) =>
                      setPreferences((prev) => ({ ...prev, marketing: val }))
                    }
                  />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Permettent de mesurer l&apos;efficacité de nos campagnes et de vous proposer des publicités adaptées (Meta Pixel, TikTok Pixel).
                </p>
              </div>
            </div>

            {/* Pied du panneau */}
            <div className="grid shrink-0 grid-cols-1 gap-2.5 border-t border-slate-100 bg-slate-50 px-5 py-4 sm:grid-cols-3">
              <button
                type="button"
                onClick={handleRejectAll}
                className={equalActionBtnClass}
              >
                Tout refuser
              </button>

              <button
                type="button"
                onClick={handleSaveCustom}
                className={equalActionBtnClass}
              >
                Enregistrer
              </button>

              <button
                type="button"
                onClick={handleAcceptAll}
                className={equalActionBtnClass}
              >
                Tout accepter
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
