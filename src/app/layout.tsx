import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { QuickContact } from "@/components/layout/QuickContact";
import { Providers } from "@/components/layout/Providers";
import { Intro } from "@/components/layout/Intro";
import { JsonLd, localBusinessSchema, inCity } from "@/lib/seo";

const archivo = localFont({
  src: "../fonts/archivo-var.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Authorised Daikin Dealer${inCity} – AC Installation, AMC & VRV`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Daikin dealer Mumbai", "authorised Daikin dealer", "AC installation Mumbai", "Daikin VRV Mumbai",
    "AC AMC Mumbai", "AC repair Jogeshwari", "cassette AC installation",
    "ductable AC", "air handling unit", "commercial air conditioning Mumbai", "COOLEX",
  ],
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    url: "/",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#153969",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={archivo.variable} suppressHydrationWarning>
      <body>
        <Intro />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-navy focus:shadow-lg"
        >
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main" className="pb-16 md:pb-0">{children}</main>
          <Footer />
          <QuickContact />
        </Providers>
        <JsonLd data={localBusinessSchema()} />
      </body>
    </html>
  );
}
