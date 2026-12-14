import type { Metadata } from "next";
import Image from "next/image";
import {
  Phone,
  ArrowLeft,
  Video,
  Wrench,
  Wifi,
  Building2,
  KeyRound,
  RefreshCw,
  MapPin,
  Clock,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Θυροτηλέφωνα & Θυροτηλεοράσεις Θεσσαλονίκη | ThessVolt",
  description:
    "Εγκατάσταση, επισκευή και αντικατάσταση θυροτηλεφώνων και θυροτηλεοράσεων στη Θεσσαλονίκη. Μονοκατοικίες & πολυκατοικίες, WiFi θυροτηλεόραση. Καλέστε 698 275 2398.",
  alternates: { canonical: "https://www.thessvolt.gr/thyrotilefona" },
  openGraph: {
    title: "Θυροτηλέφωνα & Θυροτηλεοράσεις Θεσσαλονίκη | ThessVolt",
    description:
      "Εγκατάσταση, επισκευή και αντικατάσταση θυροτηλεφώνων και θυροτηλεοράσεων στη Θεσσαλονίκη.",
    url: "https://www.thessvolt.gr/thyrotilefona",
    images: [{ url: "https://www.thessvolt.gr/big_logo.png" }],
    type: "website",
  },
};

const services = [
  {
    icon: Video,
    title: "Εγκατάσταση Θυροτηλεόρασης",
    text: "Νέα εγκατάσταση με οθόνη στο διαμέρισμα και κάμερα στην είσοδο, με καθαρή και τακτοποιημένη καλωδίωση.",
  },
  {
    icon: RefreshCw,
    title: "Αναβάθμιση από Θυροτηλέφωνο",
    text: "Αντικαθιστούμε το παλιό θυροτηλέφωνο με θυροτηλεόραση, αξιοποιώντας όπου γίνεται την υπάρχουσα καλωδίωση.",
  },
  {
    icon: Wrench,
    title: "Επισκευή Βλαβών",
    text: "Δεν χτυπάει, δεν ακούγεται, δεν ανοίγει η πόρτα; Εντοπίζουμε και αποκαθιστούμε τη βλάβη.",
  },
  {
    icon: Wifi,
    title: "WiFi Θυροτηλεόραση",
    text: "Απαντήστε στην πόρτα και ανοίξτε από το κινητό σας, ακόμα κι όταν λείπετε από το σπίτι.",
  },
  {
    icon: Building2,
    title: "Πολυκατοικίες & Μονοκατοικίες",
    text: "Λύσεις για κάθε κτίριο, από ένα διαμέρισμα μέχρι ολόκληρη πολυκατοικία με κεντρική μπουτονιέρα.",
  },
  {
    icon: KeyRound,
    title: "Μπουτονιέρες & Ηλεκτρικές Κλειδαριές",
    text: "Αντικατάσταση μπουτονιέρας εισόδου, ηλεκτρικής κλειδαριάς και τροφοδοτικού.",
  },
];

const problems = [
  "Το κουδούνι δεν χτυπάει σε ένα ή περισσότερα διαμερίσματα",
  "Δεν ακούγεται ή ακούγεται με θόρυβο η συνομιλία",
  "Το κουμπί δεν ανοίγει την πόρτα της εισόδου",
  "Η οθόνη δεν δείχνει εικόνα ή η εικόνα είναι θολή",
  "Φθαρμένη ή σπασμένη μπουτονιέρα εισόδου",
];

const steps = [
  { n: "1", title: "Επικοινωνία", text: "Μας καλείτε ή μας στέλνετε μήνυμα με αυτό που χρειάζεστε." },
  { n: "2", title: "Αυτοψία & Προσφορά", text: "Ελέγχουμε την υπάρχουσα εγκατάσταση και σας δίνουμε καθαρή προσφορά." },
  { n: "3", title: "Εγκατάσταση", text: "Ολοκληρώνουμε την εργασία και σας δείχνουμε πώς λειτουργεί το σύστημα." },
];

const faqs = [
  {
    q: "Μπορώ να βάλω θυροτηλεόραση στη θέση του παλιού θυροτηλεφώνου;",
    a: "Στις περισσότερες περιπτώσεις ναι. Ανάλογα με την υπάρχουσα καλωδίωση, η αναβάθμιση γίνεται συχνά χωρίς νέα καλώδια.",
  },
  {
    q: "Αναλαμβάνετε ολόκληρη πολυκατοικία;",
    a: "Ναι, αναλαμβάνουμε εγκατάσταση ή αντικατάσταση για όλα τα διαμερίσματα μαζί με τη μπουτονιέρα εισόδου.",
  },
  {
    q: "Τι είναι η WiFi θυροτηλεόραση;",
    a: "Είναι θυροτηλεόραση που συνδέεται στο WiFi του σπιτιού, ώστε να βλέπετε ποιος χτυπάει και να ανοίγετε την πόρτα από το κινητό σας.",
  },
  {
    q: "Πόσο κοστίζει;",
    a: "Το κόστος εξαρτάται από το σύστημα και τον αριθμό των διαμερισμάτων. Καλέστε μας για προσφορά χωρίς δέσμευση.",
  },
];

const whatsappText = encodeURIComponent(
  "Γεια σας! Θα ήθελα πληροφορίες για θυροτηλέφωνο / θυροτηλεόραση."
);

export default function ThyrotilefonaPage() {
  return (
    <div className="min-h-screen text-white bg-[#033941] relative overflow-hidden">
      {/* Subtle grid texture overlay */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* FAQ structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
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

        {/* ── BACK LINK ── */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-yellow-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Αρχική
          </a>
        </div>

        {/* ── HERO ── */}
        <section className="py-12 sm:py-16 px-6 text-center max-w-3xl mx-auto">
          <span className="inline-block bg-yellow-400/15 border border-yellow-400/30 text-yellow-300 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            Θυροτηλέφωνα · Θυροτηλεοράσεις
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-5">
            Θυροτηλέφωνα &{" "}
            <span className="text-yellow-400">Θυροτηλεοράσεις</span> στη Θεσσαλονίκη
          </h1>
          <p className="text-gray-300 text-lg mb-8 max-w-xl mx-auto">
            Εγκατάσταση, επισκευή και αντικατάσταση σε μονοκατοικίες και
            πολυκατοικίες. Δείτε ποιος χτυπάει, ακόμα και από το κινητό σας.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              id="call-button-hero"
              href="tel:+306982752398"
              className="inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-[#033941] font-bold px-7 py-3.5 rounded-xl shadow-lg transition-all text-base"
            >
              <Phone className="w-4 h-4" />
              Καλέστε Τώρα
            </a>
            <a
              href={`https://wa.me/306982752398?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-yellow-400/50 hover:bg-white/5 text-white font-semibold px-7 py-3.5 rounded-xl transition-all text-base"
            >
              WhatsApp
            </a>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section className="py-10 px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-yellow-400 mb-8 text-center">
            Τι αναλαμβάνουμε
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {services.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="bg-white/[0.07] border border-white/10 hover:border-yellow-400/40 transition-colors rounded-2xl p-6"
              >
                <div className="w-12 h-12 rounded-2xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-yellow-400" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold mb-2">{title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── ΣΥΧΝΕΣ ΒΛΑΒΕΣ ── */}
        <section className="py-10 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#022d33] to-[#044f5a] border border-yellow-400/25 rounded-2xl p-7 sm:p-10">
            <h2 className="text-2xl font-bold text-white mb-2">Έχετε κάποιο από αυτά τα προβλήματα;</h2>
            <p className="text-gray-400 text-sm mb-6">Τα επισκευάζουμε γρήγορα, χωρίς να χρειάζεται πάντα αλλαγή όλου του συστήματος.</p>
            <ul className="space-y-3">
              {problems.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm text-gray-200">
                  <CheckCircle2 className="w-5 h-5 text-yellow-400 flex-shrink-0" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <a
              href="tel:+306982752398"
              className="mt-8 inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-[#033941] font-bold px-6 py-3 rounded-xl transition-all text-sm"
            >
              <Phone className="w-4 h-4" />
              Καλέστε για επισκευή
            </a>
          </div>
        </section>

        {/* ── ΠΩΣ ΔΟΥΛΕΥΟΥΜΕ ── */}
        <section className="py-12 px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-yellow-400 mb-8 text-center">Πώς δουλεύουμε</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {steps.map((s) => (
              <div key={s.n} className="text-center bg-white/[0.04] border border-white/10 rounded-2xl p-6">
                <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-yellow-400 text-[#033941] font-bold flex items-center justify-center">
                  {s.n}
                </div>
                <h3 className="font-semibold mb-1">{s.title}</h3>
                <p className="text-sm text-gray-400">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="py-12 px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-yellow-400 mb-8 text-center">Συχνές Ερωτήσεις</h2>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group bg-white/[0.05] border border-white/10 rounded-xl p-5 open:border-yellow-400/40"
              >
                <summary className="cursor-pointer font-semibold text-sm sm:text-base list-none flex justify-between items-center gap-4">
                  {f.q}
                  <span className="text-yellow-400 text-xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-sm text-gray-400 mt-3 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ── CTA / ΕΠΙΚΟΙΝΩΝΙΑ ── */}
        <section className="mx-4 sm:mx-6 my-10 rounded-2xl bg-white text-[#033941] py-12 px-6 text-center">
          <h2 className="text-2xl font-bold mb-1">Ζητήστε προσφορά χωρίς δέσμευση</h2>
          <p className="text-gray-500 text-sm mb-8">Για θυροτηλέφωνο ή θυροτηλεόραση σε όλη τη Θεσσαλονίκη</p>
          <div className="flex flex-col items-center gap-3 mb-8">
            <p className="flex items-center gap-2 font-medium">
              <Phone className="w-4 h-4 text-yellow-500" aria-hidden="true" />
              <a href="tel:+306982752398" className="hover:underline">698 275 2398</a>
              <span className="text-gray-300">/</span>
              <a href="tel:+306981149233" className="hover:underline">698 114 9233</a>
            </p>
            <p className="flex items-center gap-2 text-sm text-gray-500">
              <Clock className="w-4 h-4" />
              Δευτέρα–Σάββατο, 08:00–20:00
            </p>
            <p className="flex items-center gap-2 text-sm text-gray-500 max-w-md">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              Θεσσαλονίκη, Καλαμαριά, Συκιές, Εύοσμος, Σταυρούπολη, Πολίχνη, Νεάπολη και περίχωρα
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="tel:+306982752398"
              className="inline-flex items-center gap-2 bg-[#033941] text-white hover:bg-[#044f5a] rounded-xl px-6 py-3 font-semibold"
            >
              <Phone className="w-4 h-4" />
              Καλέστε Τώρα
            </a>
            <a
              href={`https://wa.me/306982752398?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center border border-[#033941]/20 text-[#033941] hover:bg-[#033941]/5 rounded-xl px-6 py-3 font-semibold"
            >
              WhatsApp
            </a>
            <a
              href="viber://chat?number=+306982752398"
              className="inline-flex items-center border border-[#033941]/20 text-[#033941] hover:bg-[#033941]/5 rounded-xl px-6 py-3 font-semibold"
            >
              Viber
            </a>
          </div>
        </section>

        {/* ── FOOTER ── */}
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
