import logo from "@/assets/ot-logo.png";

export const Footer = () => (
  <footer className="relative border-t border-border/60 py-14 bg-ink/80">
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
    <div className="container flex flex-col items-center gap-6">
      <a href="#top" className="flex items-center gap-3">
        <img src={logo} alt="شعار OT" width={48} height={48} loading="lazy" className="h-12 w-12 drop-shadow-[0_0_14px_hsl(154_80%_40%/0.5)]" />
        <span className="font-display tracking-[0.4em] text-metal text-lg">OLD TOWN <span className="text-emerald-bright">RP</span></span>
      </a>

      <div className="mx-auto h-px w-40 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <p className="font-display text-xs tracking-[0.4em] text-muted-foreground uppercase text-center">
        A CITY OF OPPORTUNITY · A WORLD OF ROLEPLAY
      </p>

      <nav className="flex flex-wrap justify-center gap-6 md:gap-8 text-sm font-display tracking-widest uppercase">
        <a href="#rules" className="text-muted-foreground hover:text-emerald-bright transition-colors">القوانين</a>
        <a href="#join" className="text-muted-foreground hover:text-emerald-bright transition-colors">الانضمام</a>
        <a href="https://discord.gg/ot9" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-emerald-bright transition-colors">Discord</a>
        <a href="https://twitter.com/OT9NEWS" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-emerald-bright transition-colors">Twitter</a>
      </nav>

      <p className="text-xs tracking-widest text-muted-foreground/70">© {new Date().getFullYear()} OLD TOWN RP · oldtown.world</p>
    </div>
  </footer>
);

