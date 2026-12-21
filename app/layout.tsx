import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://goprintbangladesh.com"),
  title: "GoPrint Bangladesh",
  description: "Custom packaging, shopping bags, labels, stationery and corporate gifts, printed in Dhaka.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}