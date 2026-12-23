import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Craft } from "@/components/sections/Craft";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Standards } from "@/components/sections/Standards";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <Services />
        <Craft />
        <Standards />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
