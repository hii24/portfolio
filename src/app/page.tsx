import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Pipeline } from "@/components/sections/Pipeline";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Timeline } from "@/components/sections/Timeline";
import { Stack } from "@/components/sections/Stack";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Pipeline />
        <CaseStudies />
        <Timeline />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
