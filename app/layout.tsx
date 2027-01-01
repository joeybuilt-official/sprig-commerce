import type { Metadata } from "next";
import { CartProvider } from "@/lib/cart";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nava Bloom | Everyday Herbal for Women's Hormonal Health",
  description:
    "Clean, botanical supplements for hormonal balance, daily wellness, and calm.",
  icons: {
    icon: "/sprig-commerce/images/favicon.svg",
  },
  openGraph: {
    images: ["/sprig-commerce/images/og-image.png"],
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
