import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";

export const metadata: Metadata = {
  title: {
    default: "CAKE DELIGHT | 100% Eggless Homemade Cakes in Haridwar",
    template: "%s | CAKE DELIGHT Haridwar",
  },
  description:
    "Celebrate every moment with freshly homemade, 100% eggless designer, birthday, anniversary, wedding, festival and Bhog cakes from Cake Delight in Haridwar, Uttarakhand.",
  keywords: [
    "Eggless cake Haridwar",
    "Homemade cake Haridwar",
    "Cake Delight Haridwar",
    "Custom birthday cake Haridwar",
    "Bhog cake Haridwar",
    "Wedding cake Haridwar",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FFF8F0] text-[#24140F] antialiased">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
