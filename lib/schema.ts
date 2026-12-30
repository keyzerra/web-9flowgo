import type { Doc } from "./docs";
import { to, type Lang } from "./lang";
import { RELEASES, REPO, SITE_URL, homeMetadata, tools } from "./site";

const maker = { "@type": "Organization", "@id": "https://keyzerra.com/#organization", name: "Keyzerra", url: "https://keyzerra.com", sameAs: ["https://github.com/keyzerra"] };
const url = (lang: Lang, path: string) => SITE_URL + to(lang, path);

export function homeGraph(lang: Lang) {
  const description = homeMetadata(lang).description;
  return [
    maker,
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "9FlowGo", url: `${SITE_URL}/`, inLanguage: ["en", "id"], publisher: { "@id": maker["@id"] } },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#app`,
      name: "9FlowGo",
      description,
      url: url(lang, "/"),
      inLanguage: lang,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Linux, Windows, Docker",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
      license: `${REPO}/blob/main/LICENSE`,
      downloadUrl: RELEASES,
      installUrl: url(lang, "/docs/install/"),
      softwareHelp: url(lang, "/docs/"),
      screenshot: `${SITE_URL}/docs/${lang}/providers.webp`,
      image: `${SITE_URL}/og-${lang}.png`,
      keywords: ["AI gateway", "LLM router", ...tools.map((t) => t.name)].join(", "),
      sameAs: [REPO],
      author: { "@id": maker["@id"] },
    },
  ];
}

export function docGraph(lang: Lang, doc: Doc, docs: string) {
  const here = SITE_URL + doc.path;
  const trail = [["9FlowGo", url(lang, "/")], [docs, url(lang, "/docs/")], ...(doc.slug === "index" ? [] : [[doc.title, here]])];
  return [
    doc.slug === "faq"
      ? {
          "@type": "FAQPage",
          "@id": here,
          name: doc.title,
          inLanguage: lang,
          mainEntity: doc.sections.slice(1).map((s) => ({ "@type": "Question", name: s.title, acceptedAnswer: { "@type": "Answer", text: s.text } })),
        }
      : {
          "@type": "TechArticle",
          "@id": here,
          headline: doc.title,
          description: doc.description,
          url: here,
          inLanguage: lang,
          image: `${SITE_URL}/og-${lang}.png`,
          author: maker,
          publisher: maker,
          about: { "@id": `${SITE_URL}/#app` },
        },
    { "@type": "BreadcrumbList", itemListElement: trail.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
  ];
}
