import type { CollectionPage, WebPage, WebSite } from "schema-dts";

import { GITHUB_PROFILE, LINKED_IN, ORIGIN, PATH } from "@/constants";

import { bandsMetaData, homeMetaData } from "./meta";
import { source } from "./sources";

const id = {
  website: `${PATH.home.href}#website`,
  author: `${PATH.home.href}#author`,
  home: `${PATH.home.href}#webpage`,
  bands: `${PATH.bands.href}#webpage`,
};

export const siteSchema: WebSite = {
  "@type": "WebSite",
  "@id": id.website,
  url: PATH.home.href,
  name: homeMetaData.title,
  description: homeMetaData.description,
  inLanguage: "en",
  author: {
    "@type": "Person",
    "@id": id.author,
    name: homeMetaData.author.name,
    url: ORIGIN.author,
    sameAs: [GITHUB_PROFILE, LINKED_IN],
  },
  publisher: { "@id": id.author },
  owner: { "@id": id.author },
  copyrightYear: 2026,
  copyrightHolder: { "@id": id.author },
  keywords: "antifascist, black metal, metal, death metal, anti-oppression",
};

export const homeSchema: WebPage = {
  "@type": "WebPage",
  "@id": id.home,
  url: PATH.home.href,
  name: homeMetaData.title,
  description: homeMetaData.description,
  isPartOf: { "@id": id.website },
  about: { "@type": "Thing", name: "Antifascist Music" },
  keywords: "antifascist, black metal, metal, death metal, anti-oppression",
  mentions: [
    {
      "@type": "Organization",
      name: source.s8n.name,
      description: source.s8n.description,
      sameAs: [source.s8n.url],
      parentOrganization: { "@type": "Organization", name: source.s8n.parent },
    },
    {
      "@type": "Organization",
      name: source.abmn.name,
      alternateName: source.abmn.abbr,
      description: source.abmn.description,
      sameAs: [source.abmn.url],
    },
  ],
};

export const bandsSchema: CollectionPage = {
  "@type": "CollectionPage",
  "@id": id.bands,
  url: PATH.bands.href,
  name: bandsMetaData.title,
  description: bandsMetaData.description,
  isPartOf: { "@id": id.website },
};
