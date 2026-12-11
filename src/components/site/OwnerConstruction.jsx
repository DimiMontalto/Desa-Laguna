import { ChevronDown, CalendarDays, Image as ImageIcon } from "lucide-react";

const border = "border-[#dcd2c0]";
const muted = "text-[#425d56]";
const cell = "px-3 py-3 align-top text-sm";
function Progress({ value, label, t }) {
  const known = typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 100;
  return <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
    <div className="min-w-[2.5rem] flex-1">
      {known ? <progress max="100" value={value} aria-label={label} className="block h-2 w-full accent-[#104b42]"/> : <div className="h-2 rounded-full bg-[#e8e1d5]" aria-hidden="true"/>}
    </div>
    <span className="max-w-full break-words text-right tabular-nums font-medium">{known ? Math.round(value * 10) / 10 + "%" : t("Non renseigné", "Not recorded")}</span>
  </div>;
}

export default function OwnerConstruction({ villa, t, fr, fmt, status }) {
  const packages = villa.workPackages || [];
  const journal = villa.journal || [];
  const payments = villa.payments || [];
  const totalsKnown = payments.length > 0 && payments.every(p => p.amount !== null && p.paidAmount !== null);
  const total = totalsKnown ? payments.reduce((sum, p) => sum + p.amount, 0) : 0;
  const paid = totalsKnown ? payments.reduce((sum, p) => sum + p.paidAmount, 0) : 0;
  const paymentProgress = totalsKnown && total > 0 ? Math.min(100, paid / total * 100) : null;
  const dateLabel = value => {
    if (!value) return "—";
    const day = new Date(value + "T00:00:00Z");
    return Number.isFinite(day.getTime()) ? new Intl.DateTimeFormat(fr ? "fr-FR" : "en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(day) : "—";
  };
  const planning = [
    ...packages.flatMap(p => p.milestones.map(m => ({...m, post: p.label, date: m.plannedDate || m.actualDate, kind: "work"}))),
    ...payments.map(p => ({...p, date: p.dueDate, kind: "payment"})),
  ].sort((a,b) => (a.date || "9999").localeCompare(b.date || "9999"));
  return <div className="mt-6 min-w-0 space-y-7">
    <section aria-label={t("Synthèse de l’avancement", "Progress overview")}>
      <h4 className="font-medium">{t("Synthèse de l’avancement", "Progress overview")}</h4>
      <div className={"mt-3 overflow-hidden rounded-lg border " + border}>
        <table className="w-full table-fixed text-left">
          <thead className="bg-[#e8e1d5] text-xs"><tr><th scope="col" className="w-[42%] px-3 py-2">{t("Poste", "Work package")}</th><th scope="col" className="px-3 py-2">{t("Avancement · 0 à 100 %", "Progress · 0 to 100%")}</th></tr></thead>
          <tbody className={"divide-y " + border}>
            {[{label:t("Construction globale","Overall construction"),progress:villa.progress}, ...packages, {label:t("Paiements effectués","Payments made"),progress:paymentProgress}].map((p,i) => <tr key={i}><th scope="row" className={cell + " break-words font-medium"}>{p.label}</th><td className={cell}><Progress value={p.progress} label={p.label} t={t}/></td></tr>)}
          </tbody>
        </table>
      </div>
      {!packages.length && <p className={"mt-2 text-xs " + muted}>{t("Le détail des postes n’est pas encore renseigné.", "Individual work packages have not been recorded yet.")}</p>}
    </section>
    <section>
      <h4 className="font-medium">{t("Détail des postes de travaux", "Work package details")}</h4>
      <div className="mt-3 space-y-2">
        {packages.map((p,i) => <details key={i} className={"group rounded-lg border " + border}>
          <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-3 px-3 py-4 text-sm [&::-webkit-details-marker]:hidden">
            <span className="break-words font-medium">{p.label}</span><Progress value={p.progress} label={p.label} t={t}/><ChevronDown aria-hidden="true" className="h-4 w-4 transition-transform group-open:rotate-180"/>
          </summary>
          <div className={"border-t px-3 py-3 text-sm " + border}>
            {p.information && <p className="mb-3 whitespace-pre-wrap break-words">{p.information}</p>}
            {p.milestones.length ? <div className={"divide-y " + border}>{p.milestones.map((m,j) => <div key={j} className="grid gap-2 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div><p className="font-medium break-words">{m.label}</p><p className={"text-xs " + muted}>{m.actualDate ? t("Réalisé le","Actual date") + " " + dateLabel(m.actualDate) : t("Prévu le","Planned date") + " " + dateLabel(m.plannedDate)}</p>{m.information && <p className="mt-1 whitespace-pre-wrap break-words">{m.information}</p>}</div>
              <Progress value={m.progress} label={m.label} t={t}/>
            </div>)}</div> : !p.information && <p className={muted}>{t("Aucun détail renseigné.", "No details recorded.")}</p>}
          </div>
        </details>)}
        {!packages.length && <p className={"text-sm " + muted}>{t("Aucun poste renseigné.", "No work packages recorded.")}</p>}
      </div>
    </section>
    <section>
      <h4 className="flex items-center gap-2 font-medium"><CalendarDays className="h-4 w-4"/>{t("Planning des travaux et paiements", "Construction and payment schedule")}</h4>
      <p className={"mt-1 text-xs " + muted}>{t("Dates prévisionnelles, distinctes des événements réalisés.", "Planned dates, separate from recorded events.")}</p>
      {!planning.length ? <p className={"mt-3 text-sm " + muted}>{t("Échéancier non renseigné.", "Schedule not provided.")}</p> : <div className={"mt-3 overflow-x-auto rounded-lg border " + border}>
        <table className="w-full min-w-[520px] text-left"><thead className="bg-[#e8e1d5] text-xs"><tr>{[t("Date prévue","Planned date"),t("Type / Poste","Type / Work package"),t("Information","Information"),t("Statut","Status")].map(h=><th key={h} scope="col" className="px-3 py-2">{h}</th>)}</tr></thead><tbody className={"divide-y " + border}>
          {planning.map((p,i)=><tr key={i}><td className={cell + " whitespace-nowrap"}>{dateLabel(p.kind==="work" ? p.plannedDate : p.dueDate)}</td><td className={cell}>{p.kind==="payment"?t("Paiement","Payment"):p.post}<p className="font-medium">{p.label}</p></td><td className={cell + " break-words"}>{p.kind==="payment"?fmt(p.amount,villa.currency):p.information || "—"}</td><td className={cell}>{p.kind==="payment"?<>{status[p.status]}<p className={"text-xs " + muted}>{t("Versé","Paid")}: {fmt(p.paidAmount,villa.currency)}</p></>:<>{p.actualDate ? t("Réalisé le","Actual date")+" "+dateLabel(p.actualDate) : t("Prévisionnel","Planned")}{p.progress!==null && <p>{p.progress}%</p>}</>}</td></tr>)}
        </tbody></table>
      </div>}
    </section>
    <section>
      <h4 className="font-medium">{t("Journal de chantier", "Construction log")}</h4>
      <p className={"mt-1 text-xs " + muted}>{t("Événements réels enregistrés, avec leur date définitive.", "Recorded events with their actual, fixed date.")}</p>
      {!journal.length ? <p className={"mt-3 text-sm " + muted}>{t("Aucun événement enregistré.", "No events recorded.")}</p> : <div className={"mt-3 overflow-x-auto rounded-lg border " + border}>
        <table className="w-full min-w-[580px] text-left"><thead className="bg-[#e8e1d5] text-xs"><tr>{[t("Date","Date"),t("Poste","Work package"),t("Information","Information"),t("Photo","Photo")].map(h=><th key={h} scope="col" className="px-3 py-2">{h}</th>)}</tr></thead><tbody className={"divide-y " + border}>
          {journal.map((e,i)=><tr key={i}><td className={cell+" whitespace-nowrap"}><time dateTime={e.date}>{dateLabel(e.date)}</time></td><td className={cell+" font-medium break-words"}>{e.post}</td><td className={cell+" whitespace-pre-wrap break-words"}>{e.information}</td><td className={cell}><div className="flex flex-wrap gap-2">{e.photos.length ? e.photos.map((url,j)=><a key={j} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex flex-col items-start gap-1 text-xs underline underline-offset-2 whitespace-nowrap"><img src={url} alt={t("Photo du chantier","Construction photo")+" "+(j+1)} width="80" height="52" loading="lazy" referrerPolicy="no-referrer" className="h-[52px] w-20 rounded object-cover"/><span className="inline-flex items-center gap-1"><ImageIcon className="h-3 w-3"/>{t("Photo","Photo")} {j+1}</span></a>) : "—"}</div></td></tr>)}
        </tbody></table>
      </div>}
    </section>
  </div>;
}
