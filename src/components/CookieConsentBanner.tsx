"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const STORAGE_KEY = "tv_consent";

type ConsentValue = "granted" | "denied";

function updateConsent(value: ConsentValue) {
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  // gtag() pushes the arguments object, which is what Google tags expect
  // eslint-disable-next-line prefer-rest-params
  const gtag = function () { w.dataLayer!.push(arguments); } as (...args: unknown[]) => void;
  gtag("consent", "update", {
    ad_storage: value,
    analytics_storage: value,
    ad_user_data: value,
    ad_personalization: value,
  });
  w.dataLayer.push({ event: "consent_update", consent: value });
}

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();
  // Let people read the privacy policy without the dialog covering it
  const onPolicyPage = pathname?.startsWith("/privacy-policy");

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const show = visible && !onPolicyPage;

  // Stop the page behind the dialog from scrolling until a choice is made
  useEffect(() => {
    if (!show) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [show]);

  const choose = (value: ConsentValue) => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* ignore */
    }
    updateConsent(value);
    setVisible(false);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-title"
        className="w-full max-w-md bg-[#022a30] border border-yellow-400/30 rounded-2xl shadow-2xl p-6 text-white text-center"
      >
        <p className="text-3xl mb-3" aria-hidden="true">🍪</p>
        <h2 id="cookie-title" className="text-lg font-bold mb-2">
          Πριν συνεχίσετε
        </h2>
        <p className="text-sm text-gray-300 mb-6 leading-relaxed">
          Χρησιμοποιούμε cookies για στατιστικά επισκεψιμότητας και για να βελτιώνουμε
          τις υπηρεσίες και τις διαφημίσεις μας. Επιλέξτε αν τα αποδέχεστε.{" "}
          <a href="/privacy-policy" className="text-yellow-400 underline">
            Μάθετε περισσότερα
          </a>
        </p>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => choose("denied")}
            className="border border-white/30 hover:bg-white/10 text-white font-semibold py-3 rounded-xl text-sm transition-all"
          >
            Απόρριψη
          </button>
          <button
            type="button"
            onClick={() => choose("granted")}
            className="bg-yellow-400 hover:bg-yellow-300 text-[#033941] font-bold py-3 rounded-xl text-sm transition-all"
          >
            Αποδοχή
          </button>
        </div>
      </div>
    </div>
  );
}
