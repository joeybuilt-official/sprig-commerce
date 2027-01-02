import type { Metadata } from "next";
import { CartProvider } from "@/lib/cart";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "https://navabloom.com"),
  title: "Nava Bloom | Everyday Herbal for Women's Hormonal Health",
  description:
    "Traditional whole-herb formulas for women navigating perimenopause, cycle changes, stress, and daily wellness. Clear labels, honest pricing, no cure claims.",
  icons: {
    icon: "/images/favicon.svg",
  },
  openGraph: {
    images: ["/images/og-image.png"],
    title: "Nava Bloom | Everyday Herbal for Women's Hormonal Health",
    description:
      "Traditional whole-herb formulas for women navigating perimenopause, cycle changes, stress, and daily wellness.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
