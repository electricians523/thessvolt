"use client";

import { useEffect, useState } from "react";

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

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const choose = (value: ConsentValue) => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* ignore */
    }
    updateConsent(value);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Ρυθμίσεις cookies"
      className="fixed bottom-0 inset-x-0 z-[60] bg-[#022a30] border-t border-yellow-400/30 text-white px-4 py-4 sm:px-6 shadow-2xl"
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center gap-4">
        <p className="text-sm text-gray-300 flex-1 text-center sm:text-left">
          Χρησιμοποιούμε cookies για στατιστικά επισκεψιμότητας και για τη μέτρηση των
          διαφημίσεών μας. Μπορείτε να τα αποδεχτείτε ή να τα απορρίψετε.{" "}
          <a href="/privacy-policy" className="text-yellow-400 underline">
            Μάθετε περισσότερα
          </a>
        </p>
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={() => choose("denied")}
            className="border border-white/25 hover:bg-white/10 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-all"
          >
            Απόρριψη
          </button>
          <button
            onClick={() => choose("granted")}
            className="bg-yellow-400 hover:bg-yellow-300 text-[#033941] font-bold px-5 py-2.5 rounded-xl text-sm transition-all"
          >
            Αποδοχή
          </button>
        </div>
      </div>
    </div>
  );
}
