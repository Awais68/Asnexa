export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  tone = "ink",
  align = "left",
}: {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  tone?: "ink" | "light";
  align?: "left" | "center";
}) {
  const light = tone === "light";
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p
        className={`font-mono text-xs font-medium uppercase tracking-[0.24em] ${light ? "text-lilac-2" : "text-violet"}`}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-3 font-display text-[2.1rem] font-medium leading-[1.05] tracking-[-0.02em] text-balance sm:text-5xl ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-lg leading-relaxed text-pretty ${light ? "text-white/80" : "text-ink-2"}`}>{intro}</p>
      )}
    </div>
  );
}
