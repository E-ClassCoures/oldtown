import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import logo from "@/assets/ot-logo.png";

const links = [
  { href: "/#about", label: "عن السيرفر" },
  { href: "/#rules", label: "القوانين" },
  { href: "/#join", label: "طريقة الانضمام" },
  { href: "/#community", label: "المجتمع" },
  { href: "/store", label: "المتجر", isStore: true },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,padding] duration-300 ${
        scrolled ? "bg-ink/85 backdrop-blur-md border-b border-border/60 py-3" : "py-5"
      }`}
    >
      <nav className="container flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src={logo}
            alt="Old Town OT logo"
            width={44}
            height={44}
            className="h-11 w-11 drop-shadow-[0_0_14px_hsl(154_80%_40%/0.6)]"
          />
          <span className="font-display text-lg tracking-[0.3em] text-metal group-hover:text-emerald-bright transition-colors">
            OLD TOWN
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) =>
            l.isStore ? (
              <li key={l.href}>
                <Link
                  to={l.href}
                  className="font-display text-xs tracking-[0.25em] uppercase text-gold/90 hover:text-gold transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ) : (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="font-display text-xs tracking-[0.25em] uppercase text-muted-foreground hover:text-emerald-bright transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ),
          )}
        </ul>

        <Button asChild variant="metal" size="sm">
          <a href="https://discord.gg/ot9" target="_blank" rel="noreferrer">
            Discord
          </a>
        </Button>
      </nav>
    </header>
  );
};
