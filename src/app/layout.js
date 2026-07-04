import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers/Providers";
import { content } from "@/data/portfolio";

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

const { meta } = content.id;

export const metadata = {
  title: meta.title,
  description: meta.description,
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: meta.title,
    description: meta.description,
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${poppins.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-white font-sans text-navy antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
