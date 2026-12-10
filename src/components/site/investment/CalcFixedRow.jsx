export default function CalcFixedRow({ label, value, tag, note }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border/70 pb-3">
      <span className="flex min-w-0 flex-1 basis-40 flex-col gap-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
        <span className="flex items-center gap-2">
          {label}
          {tag && (
            <span className="rounded-full border border-border px-2 py-[2px] text-[8px] uppercase tracking-[0.14em]">
              {tag}
            </span>
          )}
        </span>
        {note && (
          <span className="text-[11px] normal-case tracking-[0.04em] text-muted-foreground/80">{note}</span>
        )}
      </span>
      <span className="num ml-auto shrink-0 text-[14px] whitespace-nowrap">{value}</span>
    </div>
  );
}