import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Contact } from "@/components/sections/Contact";
import { Flagship } from "@/components/sections/Flagship";
import { Hero } from "@/components/sections/Hero";
import { Intersection } from "@/components/sections/Intersection";
import { Systems } from "@/components/sections/Systems";
import { TrackRecord } from "@/components/sections/TrackRecord";

// Re-generate the static page daily so the footer year never goes stale.
export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Intersection />
        <Flagship />
        <Systems />
        <TrackRecord />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
