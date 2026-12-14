type BannerProps = {
  title: string;
  description: string;
};

export function Banner({ title, description }: BannerProps) {
  return (
    <div className="hero-glow flex overflow-hidden rounded-panel border border-primary/68 bg-background shadow-hero lg:h-82.5">
      <div className="flex-1 border-r border-primary/68 p-5 md:p-10 lg:p-18.5">
        <p className="pb-2 font-heading text-base tracking-eyebrow text-primary uppercase">Secure cashier</p>
        <h1 className="font-heading text-3xl leading-none uppercase md:text-hero md:tracking-hero">
          {title}
          <span className="text-primary">.</span>
        </h1>
        <p className="pt-4 text-sm leading-6.5 md:text-base">{description}</p>
      </div>
      <div className="w-1/4 shrink-0 bg-linear-to-br from-primary/60 to-background md:w-2/5 lg:w-136.25" />
    </div>
  );
}
