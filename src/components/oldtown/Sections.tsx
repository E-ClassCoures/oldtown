import welcome from "@/assets/oldtown/card-welcome.png";
import rules from "@/assets/oldtown/card-rules.png";
import support from "@/assets/oldtown/card-support.png";
import updates from "@/assets/oldtown/card-updates.png";
import players from "@/assets/oldtown/card-forplayers.png";
import discord from "@/assets/oldtown/card-discord.png";
import { SectionHeader } from "./SectionHeader";

const cards = [
  { img: welcome, alt: "Welcome to Old Town", href: "#about", external: false },
  { img: rules, alt: "Rules — Follow the code", href: "#rules", external: false },
  { img: support, alt: "Support — We're here", href: "https://discord.gg/ot9", external: true },
  { img: updates, alt: "Updates — Stay informed", href: "https://twitter.com/OT9NEWS", external: true },
  { img: players, alt: "For Players — Your journey starts here", href: "#join", external: false },
  { img: discord, alt: "discord.gg/oldtown", href: "https://discord.gg/ot9", external: true, full: true },
];

export const Sections = () => (
  <section id="sections" className="relative py-24">
    <div className="container max-w-6xl">
      <SectionHeader eyebrow="THE CITY" title="أقسام المدينة" />

      {/* Uniform 2-col grid:
          - same column width (1fr 1fr)
          - same row gap, same column gap
          - every card locked to identical aspect ratio so all boxes align */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8 md:gap-x-10 md:gap-y-10 mt-12">
        {cards.map((c) => (
          <a
            key={c.alt}
            href={c.href}
            target={c.external ? "_blank" : undefined}
            rel={c.external ? "noreferrer" : undefined}
            className="group relative block overflow-hidden rounded-md aspect-[2/1] transition-opacity duration-300 ease-out hover:opacity-95"
          >
            <img
              src={c.img}
              alt={c.alt}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              aria-hidden
            />
          </a>
        ))}
      </div>
    </div>
  </section>
);
