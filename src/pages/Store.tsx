import { Link } from "react-router-dom";
import { ArrowRight, Hourglass, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/oldtown/Navbar";
import { Footer } from "@/components/oldtown/Footer";

const Store = () => (
  <main className="min-h-screen bg-background text-foreground">
    <Navbar />

    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-32 pb-20">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(154_70%_18%/0.45),transparent_65%)]"
        aria-hidden
      />
      <div
        className="absolute inset-x-0 top-24 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
        aria-hidden
      />
      <div
        className="absolute inset-x-0 bottom-12 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
        aria-hidden
      />

      <div className="relative container max-w-3xl text-center">
        <div className="inline-flex items-center justify-center h-20 w-20 rounded-full border-metal mx-auto mb-8 text-gold">
          <Hourglass className="h-9 w-9" />
        </div>

        <p className="font-display text-[11px] tracking-[0.5em] uppercase text-emerald-bright/85 mb-5">
          OLD TOWN · STORE
        </p>

        <h1 className="font-display text-5xl md:text-7xl text-metal tracking-wider leading-tight mb-6">
          المتجر <span className="text-gold text-glow-gold">قريباً</span>
        </h1>

        <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto mb-10">
          نشتغل على متجر بلدة القديمة. باقات، مزايا داخل المدينة، وأشياء حصرية للأعضاء — كلها قاعدة تتجهز.
          خلك متابع للإعلانات على Discord.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild variant="hero" size="lg">
            <a href="https://discord.gg/ot9" target="_blank" rel="noreferrer">
              <MessageSquare className="h-4 w-4" /> تابع التحديثات
            </a>
          </Button>
          <Button asChild variant="metal" size="lg">
            <Link to="/">
              عودة للموقع <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <p className="mt-12 text-[11px] tracking-[0.4em] uppercase font-display text-muted-foreground/80">
          UNDER CONSTRUCTION · STAY TUNED
        </p>
      </div>
    </section>

    <Footer />
  </main>
);

export default Store;
