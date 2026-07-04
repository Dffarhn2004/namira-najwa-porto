import { buildJsonLd } from "@/lib/seo";

export default function JsonLd() {
  const jsonLd = buildJsonLd();

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
