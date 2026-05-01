import { SectionHeader } from "./SectionHeader";
import aboutBg from "@/assets/about-bg.jpg";
import otLogo from "@/assets/ot-logo.png";

const features = [
  { title: "واقعية سينمائية", text: "كل شارع، كل ظل، كل موقف بُني من أجل الانغماس الكامل." },
  { title: "رولبلاي", text: "إطار عمل CFW صارم حيث كل فعل له ثمن وكل قرار له عاقبة." },
  { title: "مجتمع حي", text: "مدينة من مواطنين، عصابات وقصص تتنفس ليلاً ونهاراً." },
  { title: "جودة أولاً", text: "سكربتات مخصصة، MLOs وأصول — صُممت لتجربة AAA." },
];

export const About = () => {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <img
          src={aboutBg}
          alt=""
          width={1536}
          height={864}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/85 to-background" />
      </div>

      <div className="relative container">
        <SectionHeader
          eyebrow="المدينة"
          title="عالم له وزن"
          description="بلدة القديمة تجربة رولبلاي واقعية مبنية من أجل الانغماس، الواقعية، والسرد القصصي بأعلى جودة. ادخل عالماً حيث كل خيار تصنعه يشكل من ستصبح."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {features.map((f) => (
            <div
              key={f.title}
              className="border-metal rounded-md p-8 group transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-gold"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-gold/10 border border-gold/30 mb-5 group-hover:bg-gold/20 transition-colors duration-300">
                <img
                  src={otLogo}
                  alt="Old Town"
                  width={48}
                  height={48}
                  loading="lazy"
                  className="h-8 w-8 object-contain drop-shadow-[0_0_8px_hsl(154_80%_40%/0.5)]"
                />
              </div>
              <h3 className="font-display text-lg tracking-wider text-metal mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
