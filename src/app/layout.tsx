import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import CookieConsentBanner from "@/components/CookieConsentBanner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ThessVolt – Ηλεκτρολογικές Υπηρεσίες Θεσσαλονίκη",
  description:
    "Άμεση εξυπηρέτηση και αξιόπιστες ηλεκτρολογικές λύσεις από την ThessVolt στη Θεσσαλονίκη.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "ThessVolt – Ηλεκτρολογικές Υπηρεσίες Θεσσαλονίκη",
    description:
      "Άμεση εξυπηρέτηση και αξιόπιστες ηλεκτρολογικές λύσεις από την ThessVolt στη Θεσσαλονίκη.",
    url: "https://www.thessvolt.gr/",
    images: [
      {
        url: "https://www.thessvolt.gr/big_logo.png",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="el">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>

        {/* Consent Mode v2 — defaults must run before GTM */}
        <Script
          id="consent-default"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  analytics_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  wait_for_update: 500
});
gtag('set', 'ads_data_redaction', true);
gtag('set', 'url_passthrough', true);
try {
  if (localStorage.getItem('tv_consent') === 'granted') {
    gtag('consent', 'update', {
      ad_storage: 'granted',
      analytics_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted'
    });
  }
} catch (e) {}
            `,
          }}
        />

        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-NK6VSDQF');
            `,
          }}
        />

        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NK6VSDQF"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* Cookie Consent Banner */}
        <CookieConsentBanner />

        {/* Structured Data */}
        <Script
          id="structured-data"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Electrician",
              "@id": "https://www.thessvolt.gr/#business",
              name: "ThessVolt",
              description:
                "Ομάδα αδειούχων ηλεκτρολόγων στη Θεσσαλονίκη: ηλεκτρολογικές βλάβες, εγκαταστάσεις, πίνακες, πιστοποιητικά ΔΕΗ (ΥΔΕ), σταθμοί φόρτισης EV, θυροτηλέφωνα, κάμερες και δίκτυα.",
              url: "https://www.thessvolt.gr/",
              logo: "https://www.thessvolt.gr/big_logo.png",
              image: "https://www.thessvolt.gr/big_logo.png",
              telephone: "+30 698 275 2398",
              email: "thessvolt@gmail.com",
              priceRange: "€€",
              currenciesAccepted: "EUR",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Θεσσαλονίκη",
                addressRegion: "Κεντρική Μακεδονία",
                addressCountry: "GR",
              },
              contactPoint: [
                { "@type": "ContactPoint", telephone: "+30 698 275 2398", contactType: "customer service", availableLanguage: ["el", "en"] },
                { "@type": "ContactPoint", telephone: "+30 698 114 9233", contactType: "customer service", availableLanguage: ["el"] },
              ],
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                  opens: "08:00",
                  closes: "20:00",
                },
              ],
              areaServed: [
                "Θεσσαλονίκη", "Καλαμαριά", "Πυλαία", "Πανόραμα", "Συκιές", "Νεάπολη",
                "Εύοσμος", "Σταυρούπολη", "Πολίχνη", "Αμπελόκηποι", "Μενεμένη", "Ωραιόκαστρο",
                "Θέρμη", "Περαία", "Καλοχώρι",
              ].map((name) => ({ "@type": "Place", name })),
              sameAs: ["https://g.co/kgs/3dbLYwo"],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Ηλεκτρολογικές Υπηρεσίες",
                itemListElement: [
                  ["Ηλεκτρολογικές βλάβες", "https://www.thessvolt.gr/"],
                  ["Πρίζες, διακόπτες και φωτιστικά", "https://www.thessvolt.gr/"],
                  ["Ηλεκτρολογικοί πίνακες", "https://www.thessvolt.gr/"],
                  ["Πιστοποιητικά ΔΕΗ (ΥΔΕ)", "https://www.thessvolt.gr/pistopoiitiko-dei"],
                  ["Εγκατάσταση σταθμών φόρτισης EV", "https://www.thessvolt.gr/ev-charging"],
                  ["Θυροτηλέφωνα και θυροτηλεοράσεις", "https://www.thessvolt.gr/thyrotilefona"],
                  ["Κάμερες και συναγερμοί", "https://www.thessvolt.gr/"],
                  ["Δικτυώσεις και WiFi", "https://www.thessvolt.gr/"],
                ].map(([name, url]) => ({
                  "@type": "Offer",
                  itemOffered: { "@type": "Service", name, url, areaServed: "Θεσσαλονίκη" },
                })),
              },
            }),
          }}
        />



        {children}

      </body>
    </html>
  );
}