type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  index?: string;
};

export function SectionHeading({ eyebrow, title, description, index }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3">
        {index ? <span className="section-index">{index}</span> : null}
        <span className="eyebrow text-primary">{eyebrow}</span>
      </div>
      <h2 className="editorial-heading mt-4 text-foreground">{title}</h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          {description}
        </p>
      ) : null}
    </div>
  );
}
