export default function FaqAnswer({ item, isEn }) {
  const note = isEn ? item.noteEn : item.noteFr;

  return (
    <div className="pb-6">
      <p className="max-w-2xl text-[14.5px] leading-[1.75] text-muted-foreground">
        {isEn ? item.aEn : item.aFr}
      </p>

      {item.table && (
        <div className="mt-5 max-w-md border border-border bg-background p-5 sm:p-6">
          <p className="text-[9.5px] uppercase tracking-[0.22em] text-muted-foreground">
            {isEn ? item.table.titleEn : item.table.titleFr}
          </p>
          <p className="num mt-2 text-[30px] leading-none text-foreground">
            {isEn ? item.table.headEn : item.table.headFr}
          </p>
          <dl className="mt-5 space-y-2.5 border-t border-border pt-4">
            {item.table.rows.map((row) => (
              <div key={row.le} className="flex items-baseline justify-between gap-6 text-[13px]">
                <dt className="text-muted-foreground">{isEn ? row.le : row.lf}</dt>
                <dd className="num text-foreground">{row.v}</dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-6 border-t border-border pt-2.5 text-[13px] italic text-muted-foreground">
              <dt>{isEn ? item.table.optEn : item.table.optFr}</dt>
              <dd className="num not-italic">{item.table.optValue}</dd>
            </div>
          </dl>
          <div className="mt-4 flex items-baseline justify-between gap-6 border-t border-foreground/20 pt-4">
            <span className="text-[10px] uppercase tracking-[0.18em] text-foreground">
              {isEn ? item.table.totalEn : item.table.totalFr}
            </span>
            <span className="num text-[24px] leading-none text-foreground">{item.table.totalValue}</span>
          </div>
        </div>
      )}

      {item.yields && (
        <div className="mt-5 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-3">
          {item.yields.map((row) => (
            <div key={row.occupancy} className="bg-background p-5">
              <p className="text-[9.5px] uppercase tracking-[0.22em] text-muted-foreground">
                {isEn ? `${row.occupancy}% occupancy` : `${row.occupancy} % d’occupation`}
              </p>
              <p className="num mt-2 text-[22px] leading-none text-foreground">{isEn ? row.valueEn : row.valueFr}</p>
              <p className="mt-2 text-[11.5px] leading-[1.5] text-muted-foreground">
                {isEn ? row.labelEn : row.labelFr}
              </p>
            </div>
          ))}
        </div>
      )}

      {item.facilities && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {item.facilities.map((facility) => (
            <li
              key={facility.en}
              className="border border-border px-3 py-1.5 text-[10.5px] uppercase tracking-[0.14em] text-foreground"
            >
              {isEn ? facility.en : facility.fr}
            </li>
          ))}
        </ul>
      )}

      {note && (
        <p className="mt-4 max-w-xl text-[11.5px] italic leading-[1.6] text-muted-foreground/80">{note}</p>
      )}
    </div>
  );
}
