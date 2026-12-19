import { createFileRoute } from "@tanstack/react-router";

import {
  About,
  Coverage,
  Faq,
  FinalCta,
  Resources,
  SiteFooter,
  WhyUs,
} from "@/components/home/sections-bottom";
import {
  Applications,
  Customers,
  Process,
  Services,
  WhatWeMake,
} from "@/components/home/sections-mid";
import { FactsTape, Hero, Products, WaysToBuy } from "@/components/home/sections-top";
import { SiteHeader } from "@/components/home/site-header";

const title = "Manhattan Decals — Custom Decals & Vinyl Lettering, Made in the NYC Area";
const description =
  "Custom vinyl decals, lettering, and stickers printed in the NYC area. Order online with a free proof and nationwide shipping, or get a quote for installed work in NYC and NJ.";

// No og:image here: the photos are bundled assets, so hosting supplies the share preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <FactsTape />
        <Products />
        <WaysToBuy />
        <Process />
        <WhatWeMake />
        <Applications />
        <Services />
        <Customers />
        <About />
        <Coverage />
        <WhyUs />
        <Faq />
        <Resources />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}
