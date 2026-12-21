import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Tracking from "@/components/Tracking";
import { company } from "@/lib/site";

const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});
const outfit = Outfit({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-outfit", display: "swap" });

const description =
  "প্যাকেজিং বক্স, শপিং ব্যাগ, লেবেল, স্টেশনারি ও কর্পোরেট গিফট প্রিন্ট। ঢাকার গুলশানে অফিস। ১০০০ পিস থেকে অর্ডার।";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${company.domain}`),
  title: { default: "GoPrint Bangladesh | প্যাকেজিং ও প্রিন্টিং", template: "%s | GoPrint Bangladesh" },
  description,
  robots: company.indexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    siteName: "GoPrint Bangladesh",
    title: "GoPrint Bangladesh | প্যাকেজিং ও প্রিন্টিং",
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "GoPrint Bangladesh" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"] },
};

export const viewport: Viewport = { themeColor: "#211e4d" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={`${hind.variable} ${outfit.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
        <Tracking />
      </body>
    </html>
  );
}
