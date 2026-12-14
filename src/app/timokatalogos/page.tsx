import type { Metadata } from "next";
import Image from "next/image";
import { Phone, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Τιμές Ηλεκτρολόγου Θεσσαλονίκη – Ενδεικτικό Κόστος | ThessVolt",
  description:
    "Πόσο κοστίζει ένας ηλεκτρολόγος στη Θεσσαλονίκη; Ενδεικτικές τιμές για βλάβες, πιστοποιητικό ΔΕΗ (ΥΔΕ), wall charger EV, θυροτηλεοράσεις, ηλεκτρολογικούς πίνακες και ανακαινίσεις.",
  alternates: { canonical: "https://www.thessvolt.gr/timokatalogos" },
  openGraph: {
    title: "Τιμές Ηλεκτρολόγου Θεσσαλονίκη – Ενδεικτικό Κόστος | ThessVolt",
    description: "Ενδεικτικές τιμές ηλεκτρολογικών εργασιών στη Θεσσαλονίκη. Τιμές χωρίς ΦΠΑ.",
    url: "https://www.thessvolt.gr/timokatalogos",
    images: [{ url: "https://www.thessvolt.gr/big_logo.png" }],
    type: "website",
  },
};

const prices: { title: string; desc: string; price: string; unit?: string; min: number; href?: string }[] = [
  {
    title: "Επίσκεψη για βλάβη / διάγνωση",
    desc: "Έλεγχος και εντοπισμός της βλάβης στον χώρο σας.",
    price: "40",
    min: 40,
  },
  {
    title: "Πιστοποιητικό ΔΕΗ (ΥΔΕ)",
    desc: "Έλεγχος εγκατάστασης και έκδοση Υπεύθυνης Δήλωσης Εγκαταστάτη.",
    price: "60",
    min: 60,
    href: "/pistopoiitiko-dei",
  },
  {
    title: "Εγκατάσταση wall charger EV",
    desc: "Εγκατάσταση σταθμού φόρτισης ηλεκτρικού αυτοκινήτου σε οικία ή επιχείρηση.",
    price: "500",
    min: 500,
    href: "/ev-charging",
  },
  {
    title: "Θυροτηλεόραση μονοκατοικίας",
    desc: "Πλήρης εγκατάσταση, μαζί με τα υλικά.",
    price: "200",
    min: 200,
    href: "/thyrotilefona",
  },
  {
    title: "Θυροτηλέφωνο πολυκατοικίας",
    desc: "Εγκατάσταση ή αντικατάσταση σε πολυκατοικία, μαζί με τα υλικά.",
    price: "70",
    unit: "ανά διαμέρισμα",
    min: 70,
    href: "/thyrotilefona",
  },
  {
    title: "Αντικατάσταση ηλεκτρολογικού πίνακα",
    desc: "Νέος πίνακας με ασφαλειοδιακόπτες και ρελέ διαρροής.",
    price: "250",
    min: 250,
  },
  {
    title: "Ηλεκτρολογική ανακαίνιση διαμερίσματος",
    desc: "Νέα ηλεκτρολογική εγκατάσταση σε ανακαίνιση κατοικίας.",
    price: "40",
    unit: "ανά τ.μ.",
    min: 40,
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "Ενδεικτικές τιμές ηλεκτρολογικών εργασιών – ThessVolt Θεσσαλονίκη",
  itemListElement: prices.map((p) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: p.title,
      description: p.desc,
      areaServed: "Θεσσαλονίκη",
      provider: { "@id": "https://www.thessvolt.gr/#business" },
    },
    priceSpecification: {
      "@type": "PriceSpecification",
      minPrice: p.min,
      priceCurrency: "EUR",
      valueAddedTaxIncluded: false,
    },
  })),
};

export default function TimokatalogosPage() {
  return (
    <div className="min-h-screen text-white bg-[#033941] relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10">
        {/* ── HEADER ── */}
        <header className="px-6 py-5 border-b border-white/10 relative">
          <a
            id="call-button-header"
            href="tel:+306982752398"
            className="hidden sm:flex fixed top-4 right-4 z-50 bg-yellow-400 text-[#033941] font-bold rounded-full shadow-lg hover:bg-yellow-300 transition-all items-center justify-center gap-2 px-5 py-3 animate-breath"
          >
            <Phone className="w-4 h-4" />
            <span>+30 698 275 2398</span>
          </a>
          <a
            href="tel:+306981149233"
            className="hidden sm:flex fixed top-[4.5rem] right-4 z-50 bg-[#022a30]/90 backdrop-blur border border-yellow-400/50 text-yellow-400 font-semibold rounded-full shadow-lg hover:bg-[#044f5a] transition-all items-center justify-center gap-2 px-4 py-2 text-sm"
          >
            <Phone className="w-4 h-4" />
            <span>+30 698 114 9233</span>
          </a>
          <div className="flex flex-col items-center justify-center gap-2">
            <a href="/" className="flex items-center gap-3">
              <Image
                src="/log_png.png"
                alt="ThessVolt Λογότυπο"
                width={52}
                height={52}
                className="rounded-full ring-2 ring-yellow-400/40"
              />
              <span className="text-3xl sm:text-4xl font-bold tracking-widest text-yellow-400">
                THESSVOLT
              </span>
            </a>
            <p className="text-xs text-gray-400 tracking-[0.2em] uppercase">
              Ηλεκτρολογικές Υπηρεσίες · Θεσσαλονίκη
            </p>
            <div className="sm:hidden mt-1">
              <span className="flex flex-col items-center gap-1"><a
                id="call-button-mobile"
                href="tel:+306982752398"
                className="inline-flex items-center gap-2 text-yellow-400 font-semibold text-sm"
              >
                <Phone className="w-4 h-4" />
                +30 698 275 2398
              </a><a href="tel:+306981149233" className="inline-flex items-center gap-2 text-yellow-400 font-semibold text-sm"><Phone className="w-4 h-4" /> +30 698 114 9233</a></span>
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
          <a href="/" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-yellow-400 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Αρχική
          </a>
        </div>

        {/* ── TITLE ── */}
        <section className="py-10 px-6 text-center max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-4">
            Πόσο κοστίζει ένας <span className="text-yellow-400">ηλεκτρολόγος</span> στη Θεσσαλονίκη;
          </h1>
          <p className="text-gray-300">
            Ενδεικτικές τιμές για τις πιο συχνές εργασίες. Κάθε χώρος είναι διαφορετικός, γι&apos; αυτό
            η ακριβής τιμή δίνεται μετά από αυτοψία, χωρίς δέσμευση.
          </p>
        </section>

        {/* ── PRICES ── */}
        <section className="px-4 sm:px-6 pb-6">
          <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prices.map((p) => {
              const inner = (
                <>
                  <div className="flex-1">
                    <h2 className="font-semibold text-white mb-1">{p.title}</h2>
                    <p className="text-sm text-gray-400">{p.desc}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs text-gray-400">από</p>
                    <p className="text-2xl font-bold text-yellow-400 whitespace-nowrap">{p.price} €</p>
                    {p.unit && <p className="text-xs text-gray-400">{p.unit}</p>}
                  </div>
                </>
              );
              const cls =
                "flex items-start gap-4 bg-white/[0.06] border border-white/10 rounded-2xl p-5 transition-colors";
              return p.href ? (
                <a key={p.title} href={p.href} className={`${cls} hover:border-yellow-400/40`}>
                  {inner}
                </a>
              ) : (
                <div key={p.title} className={cls}>
                  {inner}
                </div>
              );
            })}
          </div>
          <p className="max-w-4xl mx-auto text-xs text-gray-400 text-center mt-5">
            Οι τιμές είναι ενδεικτικές, εξαρτώνται από τον χώρο και τα υλικά, και δεν περιλαμβάνουν ΦΠΑ.
          </p>
        </section>

        {/* ── CTA ── */}
        <section className="mx-4 sm:mx-6 my-10 rounded-2xl bg-white text-[#033941] py-12 px-6 text-center">
          <h2 className="text-2xl font-bold mb-1">Θέλετε ακριβή τιμή για τη δική σας δουλειά;</h2>
          <p className="text-gray-500 text-sm mb-6">Καλέστε μας για προσφορά χωρίς δέσμευση, σε όλη τη Θεσσαλονίκη</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="tel:+306982752398"
              className="inline-flex items-center gap-2 bg-[#033941] text-white hover:bg-[#044f5a] rounded-xl px-6 py-3 font-semibold"
            >
              <Phone className="w-4 h-4" />
              698 275 2398
            </a>
            <a
              href="https://wa.me/306982752398"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center border border-[#033941]/20 text-[#033941] hover:bg-[#033941]/5 rounded-xl px-6 py-3 font-semibold"
            >
              WhatsApp
            </a>
          </div>
        </section>

        <footer className="text-center py-5 text-xs text-gray-500 bg-[#022a30] border-t border-white/5">
          &copy; 2025 ThessVolt · Ηλεκτρολογικές Υπηρεσίες Θεσσαλονίκη
          <a href="/privacy-policy" className="underline hover:text-yellow-400 ml-3">
            Πολιτική Απορρήτου
          </a>
        </footer>
      </div>
    </div>
  );
}
