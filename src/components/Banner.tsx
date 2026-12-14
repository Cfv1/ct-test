type BannerProps = {
  title: string;
  description: string;
};

export function Banner({ title, description }: BannerProps) {
  return (
    <div className="flex overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex-1 p-5 md:p-10">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">Secure cashier</p>
        <h1 className="font-heading font-extrabold text-3xl uppercase md:text-4xl">
          {title}
          <span className="text-primary">.</span>
        </h1>
        <p className="mt-2 text-sm text-muted">{description}</p>
      </div>
      <div className="w-1/4 bg-linear-to-br from-primary/60 to-surface md:w-2/5" />
    </div>
  );
}
