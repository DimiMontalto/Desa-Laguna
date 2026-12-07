import { Link } from "@tanstack/react-router";
import { FAQ_SECTIONS } from "@/lib/faq";

export default function FaqIndex({ isEn }) {
  return (
    <nav className="hidden lg:block">
      <div className="sticky top-[124px]">
        <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-foreground">
          {isEn ? "Themes" : "Thèmes"}
        </p>
        <ol className="mt-4 border-t border-foreground/25">
          {FAQ_SECTIONS.map((section, index) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="group flex items-baseline gap-3 border-b border-border py-3 text-[14px] leading-snug text-foreground/80 transition-colors hover:text-foreground"
              >
                <span className="num w-5 shrink-0 text-[11px] text-foreground/50 transition-colors group-hover:text-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="underline-offset-4 group-hover:underline">{isEn ? section.titleEn : section.titleFr}</span>
              </a>
            </li>
          ))}
        </ol>
        <Link
          to="/reserver"
          search={{ type: "visite" }}
          className="mt-6 flex h-[44px] items-center justify-center rounded-[3px] bg-primary px-5 text-[11px] font-medium uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-foreground"
        >
          {isEn ? "Book now" : "Réserver maintenant"}
        </Link>
      </div>
    </nav>
  );
}