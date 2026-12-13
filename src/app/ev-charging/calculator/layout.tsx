import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Υπολογιστής Φορτιστή EV | ThessVolt",
  description: "Δείτε ποιος φορτιστής ηλεκτρικού αυτοκινήτου ταιριάζει στο σπίτι σας και τι χρειάζεται η εγκατάσταση.",
  alternates: { canonical: "https://www.thessvolt.gr/ev-charging/calculator" },
  openGraph: {
    title: "Υπολογιστής Φορτιστή EV | ThessVolt",
    description: "Δείτε ποιος φορτιστής ηλεκτρικού αυτοκινήτου ταιριάζει στο σπίτι σας και τι χρειάζεται η εγκατάσταση.",
    url: "https://www.thessvolt.gr/ev-charging/calculator",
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
