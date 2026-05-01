import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";

export const CTA = () => (
  <section className="relative py-32 overflow-hidden">
    <div
      className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(154_70%_22%/0.3),transparent_60%)]"
      aria-hidden
    />
    <div
      className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
      aria-hidden
    />
    <div
      className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
      aria-hidden
    />

    <div className="relative container text-center max-w-3xl">
      <p className="font-display text-xs tracking-[0.5em] text-emerald-bright/90 mb-6 uppercase">
        المدينة في الانتظار
      </p>
      <h2 className="font-display text-5xl md:text-7xl text-metal tracking-wider leading-tight">
        جاهز لدخول <br />
        <span className="text-gold text-glow-gold">بلدة القديمة؟</span>
      </h2>
      <p className="mt-8 text-muted-foreground text-lg italic">
        اخرج من المطر. ادخل إلى قصتك.
      </p>
      <div className="mt-12">
        <Button asChild variant="hero" size="xl">
          <a href="https://discord.gg/ot9" target="_blank" rel="noreferrer">
            <MessageSquare /> انضم لـ Discord
          </a>
        </Button>
      </div>
    </div>
  </section>
);
