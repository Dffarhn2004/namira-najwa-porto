import { siteConfig } from "@/data/portfolio";

export const DEFAULT_SITE_URL = "https://namiranajwa.vercel.app";

export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.NODE_ENV === "development") {
    return "http://localhost:3000";
  }
  return DEFAULT_SITE_URL;
}

export const seoConfig = {
  siteUrl: getSiteUrl(),
  logo: "/logo.png",
  logoAlt: "Logo Putri Namira Najwa — RN",
  author: siteConfig.name,
  locale: "id_ID",
  keywords: [
    "Putri Namira Najwa",
    "UGM",
    "Universitas Gadjah Mada",
    "Ilmu Aktuaria",
    "aktuaria",
    "aktuaris",
    "mahasiswa aktuaria UGM",
    "portfolio aktuaria",
    "olimpiade matematika",
    "American Mathematics Olympiad",
    "personal portfolio",
    "actuarial science",
    "Yogyakarta",
  ],
  id: {
    title: "Putri Namira Najwa | Mahasiswa Ilmu Aktuaria UGM",
    description:
      "Portfolio Putri Namira Najwa — mahasiswa Ilmu Aktuaria Universitas Gadjah Mada (UGM). Prestasi olimpiade matematika nasional & internasional, pengalaman organisasi, dan analisis kuantitatif.",
    ogTitle: "Putri Namira Najwa — Ilmu Aktuaria UGM",
    ogDescription:
      "Kenali perjalanan akademik, prestasi matematika, dan pengalaman organisasi Putri Namira Najwa, calon aktuaris dari UGM.",
  },
  en: {
    title: "Putri Namira Najwa | UGM Actuarial Science Student",
    description:
      "Portfolio of Putri Namira Najwa — Actuarial Science student at Universitas Gadjah Mada (UGM). National & international mathematics olympiad achievements, organizational leadership, and quantitative analysis.",
    ogTitle: "Putri Namira Najwa — UGM Actuarial Science",
    ogDescription:
      "Discover the academic journey, mathematics achievements, and organizational experience of Putri Namira Najwa, an aspiring actuary from UGM.",
  },
};

export function buildMetadata() {
  const { id: meta, siteUrl, logo, logoAlt, keywords, author, locale } =
    seoConfig;
  const imageUrl = `${siteUrl}${logo}`;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: meta.title,
      template: `%s | ${author}`,
    },
    description: meta.description,
    keywords,
    authors: [{ name: author }],
    creator: author,
    publisher: author,
    category: "portfolio",
    alternates: {
      canonical: siteUrl,
    },
    icons: {
      icon: [{ url: logo, type: "image/png" }],
      apple: [{ url: logo, type: "image/png" }],
      shortcut: logo,
    },
    openGraph: {
      type: "website",
      locale,
      alternateLocale: ["en_US"],
      url: siteUrl,
      siteName: author,
      title: meta.ogTitle,
      description: meta.ogDescription,
      images: [
        {
          url: logo,
          width: 512,
          height: 512,
          alt: logoAlt,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.ogTitle,
      description: meta.ogDescription,
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function buildJsonLd() {
  const { siteUrl, logo, author } = seoConfig;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: author,
        description: seoConfig.id.description,
        inLanguage: ["id-ID", "en-US"],
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: author,
        url: siteUrl,
        image: `${siteUrl}${logo}`,
        jobTitle: "Mahasiswa Ilmu Aktuaria",
        description: seoConfig.id.description,
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Universitas Gadjah Mada",
          alternateName: "UGM",
          url: "https://ugm.ac.id",
        },
        knowsAbout: [
          "Ilmu Aktuaria",
          "Actuarial Science",
          "Mathematics Olympiad",
          "Quantitative Analysis",
          "Statistics",
        ],
        sameAs: [
          "https://www.instagram.com/_najwaae",
        ],
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: siteUrl,
        name: `${author} — Portfolio`,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#person` },
        inLanguage: "id-ID",
      },
    ],
  };
}
