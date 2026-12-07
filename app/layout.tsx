import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://aeonic.space"),
  title: "Aeonic | Orbital Launch Brokerage (100kg+ to 5 ton+ LEO/SSO/GEO) & Ultra-Long-Range Air Charter",
  description:
    "Institutional brokerage for 100kg+ to 5 ton+ satellite launch capacity (LEO, SSO, GEO) and ultra-long-range private jet charter & jet shares (Gulfstream G700, Bombardier Global 7500). Accepts USDT, USDC, BTC, ETH, SOL, XMR, ZEC and fiat USD via Fedwire ACH routing number with an NYC bank and SWIFT.",
  keywords: [
    "satellite launch broker",
    "100kg to 5 ton payload launch LEO SSO GEO",
    "rideshare and dedicated launch brokerage",
    "Gulfstream G700 charter",
    "Bombardier Global 7500 charter",
    "ultra long range private jet shares",
    "crypto private jet charter USDT BTC USDC XMR ZEC",
    "space launch crypto payment",
  ],
  openGraph: {
    title: "Aeonic | Orbital Launch (100kg+ to 5 ton+) & Ultra-Long-Range Air Charter Brokerage",
    description:
      "Book 100kg+ to 5 ton+ LEO, SSO & GEO launch slots and Gulfstream G700 / Global 7500 charters. Settle in USDT, USDC, BTC, ETH, SOL, XMR, ZEC, or fiat USD via NYC Fedwire/ACH and SWIFT.",
    url: "https://aeonic.space",
    siteName: "Aeonic",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Aeonic",
    url: "https://aeonic.space",
    email: "sales@spacenet.network",
    description:
      "Orbital satellite launch brokerage (100kg+ to 5 ton+ LEO, SSO, GEO) and ultra-long-range business aviation charter and jet-share desk.",
    areaServed: "Worldwide",
    knowsAbout: [
      "Orbital Launch Services",
      "LEO SSO GEO Satellite Deployment",
      "Ultra-Long-Range Private Jet Charter",
      "Gulfstream G700",
      "Bombardier Global 7500",
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-slate-950 text-slate-100 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
