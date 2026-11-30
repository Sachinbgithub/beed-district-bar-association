type SectionHeadingProps = {
  title: string;
  description?: string;
};

export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <div className="mb-8 space-y-3">
      <h1
        className="font-serif text-3xl font-bold tracking-tight text-navy"
        suppressHydrationWarning
      >
        {title}
      </h1>
      <div className="h-0.5 w-16 bg-gold" />
      {description ? (
        <p className="max-w-2xl text-muted" suppressHydrationWarning>
          {description}
        </p>
      ) : null}
    </div>
  );
}
