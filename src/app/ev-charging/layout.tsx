import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Εγκατάσταση Σταθμών Φόρτισης EV Θεσσαλονίκη | ThessVolt",
  description: "Εγκατάσταση wall charger για ηλεκτρικό αυτοκίνητο σε οικίες και επιχειρήσεις στη Θεσσαλονίκη. Πλήρης εγκατάσταση με πιστοποίηση από αδειούχους ηλεκτρολόγους.",
  alternates: { canonical: "https://www.thessvolt.gr/ev-charging" },
  openGraph: {
    title: "Εγκατάσταση Σταθμών Φόρτισης EV Θεσσαλονίκη | ThessVolt",
    description: "Εγκατάσταση wall charger για ηλεκτρικό αυτοκίνητο σε οικίες και επιχειρήσεις στη Θεσσαλονίκη. Πλήρης εγκατάσταση με πιστοποίηση από αδειούχους ηλεκτρολόγους.",
    url: "https://www.thessvolt.gr/ev-charging",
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
