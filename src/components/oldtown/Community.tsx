import { Link } from "react-router-dom";
import { SectionHeader } from "./SectionHeader";
import { MessageSquare, Twitter, ExternalLink, ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Community = () => (
  <section id="community" className="relative py-32">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(154_60%_12%/0.22),transparent_70%)] pointer-events-none" />

    <div className="relative container max-w-6xl">
      <SectionHeader
        eyebrow="الناس"
        title="مجتمعنا"
        description="ادخل غرفة المدينة، تابع الأخبار، وكن جزءاً من القصة."
      />

      <div className="grid lg:grid-cols-[1fr_auto] gap-10 items-start">
        {/* Left column */}
        <div className="space-y-6">
          {/* Discord pitch */}
          <div className="border-metal rounded-md p-7 md:p-8">
            <p className="font-display text-[11px] tracking-[0.4em] text-emerald-bright/80 mb-3">
              JOIN THE CONVERSATION
            </p>
            <h3 className="font-display tracking-widest text-metal text-xl mb-3">
              غرفة المدينة على Discord
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              الإعلانات، التحديثات، فرق الرقابة، وقنوات الفصائل. الانضمام مجاني وفوري.
            </p>

            <div className="flex flex-wrap gap-3">
              <Button asChild variant="hero" size="lg">
                <a href="https://discord.gg/ot9" target="_blank" rel="noreferrer">
                  <MessageSquare className="h-4 w-4" /> ادخل Discord
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                </a>
              </Button>
              <Button asChild variant="metal" size="lg">
                <a href="https://twitter.com/OT9NEWS" target="_blank" rel="noreferrer">
                  <Twitter className="h-4 w-4" /> @OT9NEWS
                </a>
              </Button>
            </div>
          </div>

          {/* Store tile */}
          <Link
            to="/store"
            className="group relative block border-metal rounded-md p-7 md:p-8 overflow-hidden hover:border-gold transition-colors"
          >
            <div
              className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
              aria-hidden
            />
            <div className="relative flex items-center gap-5">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 border border-gold/40 text-gold shrink-0">
                <ShoppingBag className="h-6 w-6" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-display text-[10px] tracking-[0.4em] text-gold/90 mb-1">
                  STORE · COMING SOON
                </p>
                <h3 className="font-display tracking-widest text-metal text-lg mb-1">
                  متجر بلدة القديمة
                </h3>
                <p className="text-xs text-muted-foreground">
                  باقات، مزايا داخل المدينة، وعناصر حصرية — قريباً.
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-gold transition-transform group-hover:-translate-x-1 rtl:group-hover:translate-x-1 shrink-0" />
            </div>
          </Link>
        </div>

        {/* Right column: Discord widget */}
        <div className="relative w-full lg:w-[360px] mx-auto">
          <div
            className="absolute -inset-2 bg-gradient-to-br from-primary/25 via-transparent to-primary/10 blur-xl opacity-50 pointer-events-none"
            aria-hidden
          />
          <div className="relative border-metal rounded-md p-2 bg-card/60">
            <iframe
              src="https://discord.com/widget?id=1496591958808985761&theme=dark"
              width="100%"
              height="500"
              loading="lazy"
              allowTransparency
              frameBorder="0"
              sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
              title="Discord — Old Town RP"
              className="block rounded-sm w-full"
            />
          </div>
          <p className="mt-3 text-center text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-display">
            LIVE · DISCORD WIDGET
          </p>
        </div>
      </div>
    </div>
  </section>
);
