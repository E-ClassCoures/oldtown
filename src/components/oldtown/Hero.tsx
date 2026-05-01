import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare, ChevronDown } from "lucide-react";
import banner from "@/assets/oldtown/hero-banner.png";
import logo from "@/assets/oldtown/ot-logo-round.png";

export const Hero = () => {
  return (
    <section
      id="top"
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center pt-24 pb-12"
    >
      {/* Static background gradients (no animation) */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(154_70%_15%/0.45),transparent_60%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-20 inset-x-0 h-[40vh] bg-[radial-gradient(ellipse_at_bottom,hsl(154_70%_22%/0.25),transparent_70%)]"
        aria-hidden
      />

      {/* Content */}
      <div className="relative z-10 container px-4">
        <div className="grid lg:grid-cols-[1.6fr_1fr] items-center gap-10 max-w-7xl mx-auto">
          {/* Banner art */}
          <div className="relative animate-fade-in">
            <div
              className="absolute -inset-2 bg-gradient-to-r from-primary/15 via-transparent to-primary/15 blur-xl opacity-60 pointer-events-none"
              aria-hidden
            />
            <img
              src={banner}
              alt="Old Town RP — رجال المافيا في المدينة القوطية"
              width={1600}
              height={600}
              className="relative w-full rounded-md border-metal shadow-cinematic"
            />
            <div
              className="absolute inset-0 rounded-md ring-1 ring-primary/20 pointer-events-none"
              aria-hidden
            />
          </div>

          {/* Logo + tagline */}
          <div className="flex flex-col items-center text-center animate-fade-in [animation-delay:200ms]">
            <img
              src={logo}
              alt="شعار OT - Old Town RP"
              width={320}
              height={320}
              className="w-56 md:w-72 rounded-full drop-shadow-[0_0_36px_hsl(154_80%_35%/0.5)]"
            />
            <p className="mt-6 font-display text-[10px] md:text-xs tracking-[0.6em] text-emerald-bright/90">
              CFW · SERIOUS ROLEPLAY
            </p>
            <h1 className="font-display text-3xl md:text-4xl text-metal mt-3 tracking-[0.15em]">
              بلدة القديمة
            </h1>
            <p className="mt-3 font-display text-xs md:text-sm tracking-[0.35em] text-emerald-bright">
              WHERE POWER RULES THE STREETS
            </p>
            <p className="mt-1 text-xs tracking-[0.25em] text-muted-foreground italic">
              ابنِ قصتك · تحكّم بمصيرك
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button asChild variant="hero" size="lg">
                <a href="https://discord.gg/ot9" target="_blank" rel="noreferrer">
                  <MessageSquare /> Discord
                </a>
              </Button>
              <Button asChild variant="metal" size="lg">
                <a href="#join">
                  ابدأ <ArrowRight />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#sections"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-silver/60 hover:text-emerald-bright transition-colors"
        aria-label="انتقل للأسفل"
      >
        <ChevronDown className="h-7 w-7 motion-safe:animate-bounce" />
      </a>
    </section>
  );
};
