import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export default function NextSteps({ eyebrow, title, items }) {
  const cols = items.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section className="border-t border-border py-16 sm:py-20">
      <div className="container-x">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="h2 mt-4 max-w-2xl">{title}</h2>

        <div className={`mt-10 grid gap-4 ${cols}`}>
          {items.map((item) => (
            <Link
              key={item.title}
              to={item.to}
              hash={item.hash}
              search={item.search}
              className="group flex flex-col justify-between rounded-[10px] border border-border bg-card p-6 transition-colors hover:border-foreground"
            >
              <div>
                <p className="text-[9.5px] uppercase tracking-[0.2em] text-muted-foreground">{item.eyebrow}</p>
                <p className="h3 mt-3 text-[21px] leading-tight">{item.title}</p>
                <p className="mt-2.5 text-[13px] leading-[1.65] text-muted-foreground">{item.text}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-foreground">
                {item.cta}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.6} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}