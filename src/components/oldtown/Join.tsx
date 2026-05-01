import { SectionHeader } from "./SectionHeader";
import { Crown, ShieldCheck, Swords, ArrowRight, Eye, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const paths = [
  {
    icon: Crown,
    eyebrow: "ADMINISTRATION",
    title: "الإدارة",
    text:
      "قيادة المدينة، صياغة القوانين، إدارة المواقف الحساسة وضمان توازن السرد القصصي. تطلب نزاهة، خبرة سابقة وحضور دائم.",
    cta: "قدّم للإدارة",
  },
  {
    icon: ShieldCheck,
    eyebrow: "OVERSIGHT",
    title: "الرقابة",
    text:
      "العين التي لا تنام. الرقابة هي العمود الفقري للسيرفر — تراقب الجودة، تتدخل في التجاوزات، وتُحاسب بصرامة. لا مجاملات.",
    cta: "انضم للرقابة",
    accent: true,
  },
  {
    icon: Swords,
    eyebrow: "MILITARY",
    title: "العسكرية",
    text:
      "وحدات منظمة بهيكل قيادي، تدريب جاد، وعمليات داخل المدينة بقواعد اشتباك واضحة. الانضباط أولاً.",
    cta: "قدّم للعسكرية",
  },
];

export const Join = () => (
  <section id="join" className="relative py-32 overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,hsl(154_70%_22%/0.18),transparent_60%)]" />
    <div className="relative container max-w-6xl">
      <SectionHeader
        eyebrow="المسار"
        title="طرق الانضمام"
        description="ثلاثة مسارات، هدف واحد: مدينة تحترم نفسها."
      />

      {/* Open-but-strict banner */}
      <div className="relative max-w-3xl mx-auto mb-14 border-metal rounded-md p-6 md:p-7 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 pointer-events-none" />
        <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="flex items-center gap-3 shrink-0">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-bright">
              <Users className="h-5 w-5" />
            </span>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 border border-gold/40 text-gold">
              <Eye className="h-5 w-5" />
            </span>
          </div>
          <div className="flex-1">
            <p className="font-display text-[11px] tracking-[0.4em] text-emerald-bright/80 mb-1">
              OPEN ENTRY · STRICT WATCH
            </p>
            <p className="text-sm md:text-base text-foreground/90 leading-relaxed">
              السيرفر <span className="text-emerald-bright font-semibold">بدون وايتليست</span>
              <span className="text-muted-foreground"> — أي شخص يقدر يدخل ويبدأ يلعب.</span>
              <br className="hidden sm:block" />
              لكن <span className="text-gold font-semibold">الرقابة صارمة</span>
              <span className="text-muted-foreground">: كل تجاوز يُرصد، كل مخالفة لها عاقبة، وما في مجاملات.</span>
            </p>
          </div>
        </div>
      </div>

      {/* Three paths */}
      <div className="grid md:grid-cols-3 gap-6 md:gap-7">
        {paths.map((p, i) => (
          <article
            key={p.title}
            className={`group relative border-metal rounded-md p-7 md:p-8 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-gold ${
              p.accent ? "ring-1 ring-gold/30" : ""
            }`}
          >
            {p.accent && (
              <span className="absolute top-4 left-4 text-[10px] font-display tracking-[0.3em] text-gold/90 px-2 py-1 rounded-sm border border-gold/40 bg-gold/10">
                CORE
              </span>
            )}

            <div className="relative mx-auto mb-6 h-20 w-20">
              <div
                className="absolute inset-0 rounded-full bg-gradient-gold opacity-20 blur-md group-hover:opacity-50 transition-opacity duration-300"
                aria-hidden
              />
              <div className="relative h-20 w-20 rounded-full border-metal flex items-center justify-center bg-card group-hover:border-gold transition-colors duration-300">
                <p.icon className="h-8 w-8 text-gold" />
                <span className="absolute -top-2 -right-2 h-7 w-7 rounded-full bg-gradient-gold text-ink font-display text-xs flex items-center justify-center shadow-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            </div>

            <p className="text-center font-display text-[10px] tracking-[0.4em] text-emerald-bright/80 mb-2">
              {p.eyebrow}
            </p>
            <h3 className="text-center font-display tracking-widest text-metal text-xl mb-3">
              {p.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed text-center mb-6">
              {p.text}
            </p>

            <div className="flex justify-center">
              <Button asChild variant={p.accent ? "hero" : "metal"} size="sm">
                <a href="https://discord.gg/ot9" target="_blank" rel="noreferrer">
                  {p.cta} <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-10 text-center text-xs tracking-[0.3em] text-muted-foreground font-display">
        الانضمام عبر Discord · المراجعة من قبل فريق الرقابة
      </p>
    </div>
  </section>
);
