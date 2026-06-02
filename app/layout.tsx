import type { Metadata } from "next";
import { CartProvider } from "./cart-context";
import "./globals.css";

export const metadata: Metadata = {
  title: "Go Fresh | Fresh-cut produce delivery in Hyderabad",
  description:
    "Order fresh-cut vegetables, fruits, and greens delivered across selected Hyderabad areas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
