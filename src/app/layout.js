import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers/Providers";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = buildMetadata();

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${poppins.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-white font-sans text-navy antialiased">
        <JsonLd />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
