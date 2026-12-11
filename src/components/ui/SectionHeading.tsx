interface SectionHeadingProps {
  index: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  index,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-3xl md:mb-16">
      <p className="mb-3 font-mono text-xs font-medium tracking-[0.18em] text-[#C6F432] uppercase">
        {index}
      </p>
      <h2
        className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
