import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Clients } from "@/components/Clients";
import { Work } from "@/components/Work";
import { Proud } from "@/components/Proud";
import { Timeline } from "@/components/Timeline";
import { Stack } from "@/components/Stack";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      {/* One narrow column for the whole page — the reference site's proportions. */}
      <div className="mx-auto w-full max-w-4xl px-5 sm:px-6">
        <main>
          <Hero />
          <Clients />
          <Work />
          <Proud />
          <Timeline />
          <Stack />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
