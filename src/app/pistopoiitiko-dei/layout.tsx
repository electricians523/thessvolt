import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Πιστοποιητικά ΔΕΗ (ΥΔΕ) – ThessVolt Θεσσαλονίκη",
  description: "Έκδοση Υπεύθυνης Δήλωσης Εγκαταστάτη (ΥΔΕ) για Πιστοποιητικά ΔΕΗ στη Θεσσαλονίκη. Γρήγορα, αξιόπιστα, από αδειούχους ηλεκτρολόγους.",
  alternates: { canonical: "https://www.thessvolt.gr/pistopoiitiko-dei" },
  openGraph: {
    title: "Πιστοποιητικά ΔΕΗ (ΥΔΕ) – ThessVolt Θεσσαλονίκη",
    description: "Έκδοση Υπεύθυνης Δήλωσης Εγκαταστάτη (ΥΔΕ) για Πιστοποιητικά ΔΕΗ στη Θεσσαλονίκη. Γρήγορα, αξιόπιστα, από αδειούχους ηλεκτρολόγους.",
    url: "https://www.thessvolt.gr/pistopoiitiko-dei",
    images: [{ url: "https://www.thessvolt.gr/big_logo.png" }],
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
    </>
  );
}
