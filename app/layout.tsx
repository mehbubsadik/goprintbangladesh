import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://goprintbangladesh.com"),
  title: "GoPrint Bangladesh",
  description: "Custom packaging, shopping bags, labels, stationery and corporate gifts, printed in Dhaka.",
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    siteName: "GoPrint Bangladesh",
    title: "GoPrint Bangladesh",
    description: "Custom packaging, shopping bags, labels, stationery and corporate gifts, printed in Dhaka.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "GoPrint Bangladesh" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"] },
};

export const viewport: Viewport = { themeColor: "#211e4d" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}