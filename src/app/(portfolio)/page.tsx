import { ObservatoryHero } from "@/features/observatory/ObservatoryHero";
import { Eclipse } from "@/features/observatory/Eclipse";
import { FeaturedWork } from "@/features/work/FeaturedWork";
import { About } from "@/features/home/About";
import { CrossedStrips } from "@/features/home/CrossedStrips";
import { TechConstellation } from "@/features/home/TechConstellation";
import { DeveloperActivity } from "@/features/activity/DeveloperActivity";
import { Contact } from "@/features/contact/Contact";
import { profileData } from "@/data/profile";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/", "Om Parmar | Full-stack MERN developer", profileData.tagline);

export default function HomePage() {
  return (
    <>
      <Eclipse arriving />
      <ObservatoryHero />
      <CrossedStrips />
      <About />
      <TechConstellation />
      <FeaturedWork />
      <DeveloperActivity />
      <Contact />
    </>
  );
}
