import { Navbar } from "@/components/oldtown/Navbar";
import { Hero } from "@/components/oldtown/Hero";
import { Sections } from "@/components/oldtown/Sections";
import { About } from "@/components/oldtown/About";
import { Rules } from "@/components/oldtown/Rules";
import { Join } from "@/components/oldtown/Join";
import { Community } from "@/components/oldtown/Community";
import { CTA } from "@/components/oldtown/CTA";
import { Footer } from "@/components/oldtown/Footer";

const Index = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Old Town RP",
    url: "https://oldtown.world",
    description: "سيرفر CFW رولبلاي واقعي على FiveM.",
    sameAs: ["https://discord.gg/ot9", "https://twitter.com/OT9NEWS"],
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <Hero />
      <Sections />
      <About />
      <Rules />
      <Join />
      <Community />
      <CTA />
      <Footer />
    </main>
  );
};

export default Index;

