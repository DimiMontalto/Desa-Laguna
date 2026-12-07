export default function SectionHead({ eyebrow, title, intro, align = "left", tone = "light", className = "" }) {
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start";
  const introColor = tone === "dark" ? "text-background/70" : "text-muted-foreground";
  const titleColor = tone === "dark" ? "text-background" : "text-foreground";

  return (
    <div className={`flex flex-col ${alignment} ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={`h2 mt-4 max-w-3xl ${titleColor}`}>{title}</h2>
      {intro && <p className={`mt-5 max-w-xl text-[16px] leading-[1.7] ${introColor}`}>{intro}</p>}
    </div>
  );
}