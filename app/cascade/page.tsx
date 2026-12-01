import type { Metadata } from "next";

import { Hero, Nav } from "@/components/cascade/Hero";
import { Activity, Comparison, FeatureIndex, FinalCall, PageFooter } from "@/components/cascade/Overview";
import {
  Anywhere,
  Difficulty,
  Files,
  Mapping,
  Playtest,
  ScrollVelocity,
  Skins,
  Together,
  Workspace,
} from "@/components/cascade/Showcases";
import { cascade, featureGroups } from "@/data/cascade";
import { site } from "@/data/site";

const title = "Cascade: free osu!mania editor for browser and desktop";
const description =
  "Cascade is a free osu!mania beatmap editor that runs in your browser and on Windows, macOS and Linux. Chart 1K to 18K, playtest with osu!lazer's rules, shape SV, check maps with AiMod and map with others live.";
const socialImage = "/cascade/og.png";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/cascade/" },
  openGraph: {
    type: "website",
    siteName: "Cascade",
    title,
    description,
    url: "/cascade/",
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        alt: "The Cascade osu!mania editor with a 7K mapset open",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
  robots: { index: true, follow: true },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Cascade",
      alternateName: "Cascade VSRG Editor",
      description,
      url: cascade.appUrl,
      downloadUrl: cascade.downloadUrl,
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Web browser, Windows, macOS, Linux",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      screenshot: new URL("/cascade/hero-1920.webp", site.url).toString(),
      featureList: featureGroups.map((group) => `${group.title}: ${group.items.join("; ")}`),
      inLanguage: ["en", "de", "ru", "zh-CN", "pt-BR"],
      author: { "@type": "Person", name: "sheepex_", url: site.url },
      sameAs: [cascade.githubUrl],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "sheepex_", item: site.url },
        { "@type": "ListItem", position: 2, name: "Cascade", item: cascade.pageUrl },
      ],
    },
  ],
};

export default function CascadePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Static data built above; nothing user-provided reaches it.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Nav />
      <main id="main">
        <Hero />
        <Mapping />
        <Playtest />
        <Difficulty />
        <ScrollVelocity />
        <Skins />
        <Together />
        <Files />
        <Anywhere />
        <Workspace />
        <FeatureIndex />
        <Comparison />
        <Activity />
        <FinalCall />
      </main>
      <PageFooter />
    </>
  );
}
