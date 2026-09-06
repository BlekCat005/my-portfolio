import GamePortfolio from "@/components/game/GamePortfolio";
import { siteConfig } from "./site";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: siteConfig.author,
        url: siteConfig.url,
        email: `mailto:${siteConfig.email}`,
        image: `${siteConfig.url}/opengraph-image`,
        jobTitle: "Full Stack Developer",
        description: siteConfig.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Tasikmalaya",
          addressRegion: "West Java",
          addressCountry: "ID",
        },
        affiliation: {
          "@type": "CollegeOrUniversity",
          name: "Universitas Siliwangi",
        },
        knowsAbout: ["Next.js", "React", "TypeScript", "Node.js", "Web Development"],
        sameAs: [siteConfig.github],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: ["en", "id"],
        author: { "@id": `${siteConfig.url}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteConfig.url}/#webpage`,
        url: siteConfig.url,
        name: siteConfig.title,
        description: siteConfig.description,
        inLanguage: "en",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        mainEntity: { "@id": `${siteConfig.url}/#person` },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <GamePortfolio />
    </>
  );
}
