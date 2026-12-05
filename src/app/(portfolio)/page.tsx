import { Hero } from "@/features/home/Hero";
import { FeaturedWork } from "@/features/work/FeaturedWork";
import { About } from "@/features/home/About";
import { DeveloperActivity } from "@/features/activity/DeveloperActivity";
import { Contact } from "@/features/contact/Contact";
import { StudioBot } from "@/features/home/StudioBot";
import { Playground } from "@/features/playground/Playground";
import { profileData } from "@/data/profile";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/", "Om Parmar | Full-stack MERN developer", profileData.tagline);

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <About />
      <DeveloperActivity />
      <Playground />
      <Contact />
      <StudioBot />
    </>
  );
}
