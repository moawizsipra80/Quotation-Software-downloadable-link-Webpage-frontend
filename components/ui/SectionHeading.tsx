type SectionHeadingProps = {
  label: string;
  title: string;
  description?: string;
  centered?: boolean;
};

export default function SectionHeading({
  label,
  title,
  description,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={centered ? "text-center" : ""}>
      <span className="brutal-section-label mb-4 inline-block">{label}</span>

      <h2 className="brutal-heading mt-4 max-w-3xl text-3xl sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 max-w-2xl text-lg font-medium leading-8 ${centered ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
