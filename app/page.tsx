import { SiteChrome } from "@/components/commerce/SiteChrome";
import { StickyBottleCanvas } from "@/components/three/StickyBottleCanvas";
import { HeroSection } from "@/components/sections/Hero";
import { TemperatureSection } from "@/components/sections/Temperature";
import { BuildSection } from "@/components/sections/Build";
import { EverydaySection } from "@/components/sections/Everyday";
import { CollectionSection } from "@/components/sections/Collection";
import { FounderSection } from "@/components/sections/Founder";
import { SiteFooter } from "@/components/sections/Footer";
import { STORY_SCROLL_ID } from "@/lib/scroll-timeline";

export default function Home() {
  return (
    <>
      <SiteChrome />
      {/* Pinned R3F layer — pointer-events none so HTML UI stays interactive */}
      <StickyBottleCanvas />
      <main className="relative z-10 flex-1">
        <div id={STORY_SCROLL_ID}>
          <HeroSection />
          <TemperatureSection />
          <BuildSection />
          <EverydaySection />
          <CollectionSection />
          <FounderSection />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
