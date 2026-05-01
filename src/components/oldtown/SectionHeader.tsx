interface Props {
  eyebrow: string;
  title: string;
  description?: string;
}

export const SectionHeader = ({ eyebrow, title, description }: Props) => (
  <div className="text-center max-w-2xl mx-auto mb-16">
    <p className="font-display text-xs tracking-[0.5em] text-gold/80 mb-4 uppercase">{eyebrow}</p>
    <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-metal tracking-wider">
      {title}
    </h2>
    <div className="mt-6 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
    {description && (
      <p className="mt-6 text-muted-foreground leading-relaxed">{description}</p>
    )}
  </div>
);
