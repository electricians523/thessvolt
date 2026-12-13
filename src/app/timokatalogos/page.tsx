import type { Metadata } from "next";
import Image from "next/image";
import { Phone, ArrowLeft, FileDown } from "lucide-react";

export const metadata: Metadata = {
  title: "Τιμοκατάλογος Ηλεκτρολόγου Θεσσαλονίκη | ThessVolt",
  description:
    "Ενδεικτικές τιμές ηλεκτρολογικών εργασιών στη Θεσσαλονίκη: καλωδιώσεις, πρίζες, φωτιστικά, πίνακες, συνδέσεις συσκευών και δίκτυα. Τιμές χωρίς ΦΠΑ.",
  alternates: { canonical: "https://www.thessvolt.gr/timokatalogos" },
  openGraph: {
    title: "Τιμοκατάλογος Ηλεκτρολόγου Θεσσαλονίκη | ThessVolt",
    description: "Ενδεικτικές τιμές ηλεκτρολογικών εργασιών στη Θεσσαλονίκη. Τιμές χωρίς ΦΠΑ.",
    url: "https://www.thessvolt.gr/timokatalogos",
    images: [{ url: "https://www.thessvolt.gr/big_logo.png" }],
    type: "website",
  },
};

type Row = [string, string];

const sections: { title: string; rows: Row[] }[] = [
  {
    title: "Καλωδιώσεις",
    rows: [
      ["Πέρασμα καλωδίου 3x1.5 ή 3x2.5 με στηρίγματα στον τοίχο", "1,5–2,5 €/μέτρο"],
      ["Πέρασμα καλωδίου μέσα σε σπιράλ ή σωλήνα", "2,5–3,5 €/μέτρο"],
      ["Επιπλέον χρέωση για δύσκολες διαδρομές", "+0,5–1 €/μέτρο"],
    ],
  },
  {
    title: "Σημεία / Εγκαταστάσεις",
    rows: [
      ["Τοποθέτηση πρίζας / διακόπτη", "10–20 €"],
      ["Τοποθέτηση φωτιστικού (απλό)", "15–25 €"],
      ["Τοποθέτηση φωτιστικού (ψευδοροφής / πολυέλαιος)", "30–50 €"],
      ["Τοποθέτηση ρελέ διαρροής / ασφαλειοδιακόπτη", "20–40 €"],
      ["Επέκταση γραμμής σε άλλη συσκευή", "40–80 €"],
    ],
  },
  {
    title: "Συνδέσεις / Πίνακας",
    rows: [
      ["Άνοιγμα πίνακα & σύνδεση γραμμής", "20–40 €"],
      ["Τοποθέτηση νέας γραμμής στον πίνακα με ασφαλειοδιακόπτη", "40–60 €"],
      ["Μικρή ανακαίνιση πίνακα", "60–120 €"],
    ],
  },
  {
    title: "Ειδικές περιπτώσεις",
    rows: [
      ["Σύνδεση γκαραζόπορτας / μοτέρ ρολού", "50–80 €"],
      ["Σύνδεση θερμοσίφωνα / κουζίνας", "40–60 €"],
      ["Εγκατάσταση κουτιού παροχής σε αυλή / εξωτερικό χώρο", "60–100 €"],
    ],
  },
  {
    title: "Δικτυακές Εγκαταστάσεις",
    rows: [
      ["Πέρασμα καλωδίου δικτύου (Cat5e/Cat6)", "1,5–2,5 €/μέτρο"],
      ["Τερματισμός καλωδίου σε πρίζα RJ45 ή patch panel", "5–10 €/τεμάχιο"],
      ["Τοποθέτηση πρίζας δικτύου", "10–15 €"],
      ["Τοποθέτηση & σύνδεση switch / router / access point", "15–30 €"],
      ["Τοποθέτηση σε rack 10\"/19\"", "30–60 €"],
      ["Βαθμονόμηση & έλεγχος καλωδίων", "20–40 €"],
      ["Επέκταση δικτύου με repeater / mesh", "20–40 €/σημείο"],
    ],
  },
];

export default function TimokatalogosPage() {
  return (
    <div className="min-h-screen text-white bg-[#033941] relative overflow-hidden">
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
              <a
                id="call-button-mobile"
                href="tel:+306982752398"
                className="inline-flex items-center gap-2 text-yellow-400 font-semibold text-sm"
              >
                <Phone className="w-4 h-4" />
                +30 698 275 2398
              </a>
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
            <span className="text-yellow-400">Τιμοκατάλογος</span> Ηλεκτρολογικών Εργασιών
          </h1>
          <p className="text-gray-300">
            Ενδεικτικές τιμές εργασίας για τη Θεσσαλονίκη. Η τελική τιμή εξαρτάται από τον χώρο
            και τα υλικά, και δίνεται μετά από αυτοψία. Στις τιμές δεν περιλαμβάνεται ΦΠΑ.
          </p>
        </section>

        {/* ── TABLES ── */}
        <section className="px-4 sm:px-6 pb-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {sections.map((sec) => (
              <div key={sec.title} className="bg-white/[0.05] border border-white/10 rounded-2xl overflow-hidden">
                <h2 className="bg-yellow-400 text-[#033941] font-bold px-5 py-3">{sec.title}</h2>
                <table className="w-full text-sm">
                  <thead className="sr-only">
                    <tr>
                      <th>Περιγραφή εργασίας</th>
                      <th>Τιμή</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sec.rows.map(([desc, price]) => (
                      <tr key={desc} className="border-t border-white/10">
                        <td className="px-5 py-3 text-gray-200">{desc}</td>
                        <td className="px-5 py-3 text-right font-semibold text-yellow-300 whitespace-nowrap">{price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
            <p className="text-xs text-gray-400 text-center">
              Οι τιμές αφορούν μόνο την εργασία. Στις τιμές δεν περιλαμβάνεται ΦΠΑ.
            </p>
            <div className="text-center">
              <a
                href="/ThessVolt_Timokatalogos.pdf"
                download
                className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-yellow-400 underline"
              >
                <FileDown className="w-4 h-4" />
                Κατεβάστε τον τιμοκατάλογο σε PDF
              </a>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="mx-4 sm:mx-6 my-10 rounded-2xl bg-white text-[#033941] py-12 px-6 text-center">
          <h2 className="text-2xl font-bold mb-1">Θέλετε ακριβή τιμή;</h2>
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
