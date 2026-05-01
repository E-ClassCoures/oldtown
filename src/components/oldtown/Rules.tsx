import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeader } from "./SectionHeader";
import otLogo from "@/assets/ot-logo.png";

const rules = [
  {
    title: "القوانين العامة",
    content: [
      "يجب أن يكون عمرك 16+ للعب في بلدة القديمة.",
      "مايكروفون يعمل وتواصل واضح أمر إلزامي.",
      "الغش، الاستغلال، والأدوات الخارجية تؤدي إلى حظر دائم.",
      "يجب على جميع اللاعبين احترام قرارات الإدارة أثناء المواقف النشطة.",
    ],
  },
  {
    title: "قوانين الرولبلاي",
    content: [
      "ابقَ داخل شخصيتك داخل المدينة في كل الأوقات. استخدم قنوات OOC للمواضيع خارج الشخصية.",
      "قدّر حياتك — شخصيتك يجب أن تتفاعل واقعياً مع التهديدات والخطر.",
      "قاعدة الحياة الجديدة تنطبق بعد الموت: انسَ الأحداث التي أدت إليه.",
      "ابنِ قصصاً طويلة الأمد ذات معنى بدلاً من مطاردة الانتصارات قصيرة المدى.",
    ],
  },
  {
    title: "فشل الرولبلاي والباورجيمينغ",
    content: [
      "الباورجيمينغ، الميتاجيمينغ، وتسجيل الخروج أثناء المواقف ممنوعة بشدة.",
      "لا أفعال غير واقعية: قيادة خارقة، تجاهل الإصابات، إلخ.",
      "السرقة، الاختطاف، والجرائم الكبرى تتطلب أسباب رولبلاي مشروعة.",
      "RDM و VDM ممنوعة وقابلة للحظر.",
    ],
  },
  {
    title: "الاحترام والسلوك",
    content: [
      "لا عنصرية، لا تمييز جنسي، لا خطاب كراهية ولا تمييز من العالم الحقيقي — أبداً.",
      "احترم كل لاعب، داخل الشخصية وخارجها.",
      "المواضيع الحساسة (الانتحار، الاعتداء الجنسي، الإرهاب) غير مسموح بها.",
      "السمومية والتنمر خارج المدينة سيُعاقب عليها أيضاً.",
    ],
  },
];

export const Rules = () => {
  return (
    <section id="rules" className="relative py-32">
      <div className="container max-w-4xl">
        <SectionHeader
          eyebrow="القانون"
          title="قوانين المدينة"
          description="بلدة القديمة تُدار بالاحترام، الواقعية والعواقب. اقرأ بعناية — دخول المدينة يعني قبول القانون."
        />

        <Accordion type="single" collapsible className="space-y-4">
          {rules.map((r, i) => (
            <AccordionItem
              key={r.title}
              value={`item-${i}`}
              className="border-metal rounded-md px-6 data-[state=open]:shadow-gold transition-shadow duration-300"
            >
              <AccordionTrigger className="hover:no-underline py-6 group">
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-gold/10 border border-gold/30 group-hover:bg-gold/20 transition-colors duration-300">
                    <img
                      src={otLogo}
                      alt="Old Town"
                      width={40}
                      height={40}
                      loading="lazy"
                      className="h-7 w-7 object-contain drop-shadow-[0_0_6px_hsl(154_80%_40%/0.5)]"
                    />
                  </span>
                  <span className="font-display tracking-widest text-base md:text-lg text-metal group-hover:text-gold transition-colors">
                    {r.title}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-3 pt-2 pb-4 ps-14">
                  {r.content.map((c) => (
                    <li key={c} className="flex gap-3 text-muted-foreground">
                      <span className="text-gold mt-1">›</span>
                      <span className="leading-relaxed">{c}</span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
