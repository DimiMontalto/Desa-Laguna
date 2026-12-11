// Pure authorization and data validation; no client-supplied owner selector.
export function ownerRecordFor(identity, rawRecords) {
  if (!identity?.id || !identity?.email) return null;
  const email = identity.email.trim().toLowerCase();
  const records = JSON.parse(rawRecords || "{}");
  if (!records || typeof records !== "object" || Array.isArray(records)) throw new Error("Invalid owner records");
  if (!Object.hasOwn(records, email)) return null;
  const record = records[email];
  if (!record || typeof record !== "object" || Array.isArray(record) || record.active !== true) return null;
  if (record.userId !== identity.id) return null;
  const string = value => typeof value === "string" ? value : "";
  const amount = value => typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : null;
  const date = value => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : "";
  const statuses = new Set(["paid","due","upcoming","pending"]);
  const progress = value => typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 100 ? value : null;
  const items = value => Array.isArray(value) ? value.filter(v => v && typeof v === "object" && !Array.isArray(v)) : [];
  const photoUrl = value => {
    if (typeof value !== "string") return "";
    try { const url = new URL(value); return url.protocol === "https:" && !url.username && !url.password ? value : ""; }
    catch { return ""; }
  };
  const eventDate = value => {
    const day = date(value);
    if (!day) return "";
    const parsed = new Date(day + "T00:00:00Z");
    return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === day ? day : "";
  };
  const villas = (Array.isArray(record.villas) ? record.villas : []).filter(v => v && typeof v === "object").map(v => ({
    name: string(v.name),
    progress: progress(v.progress),
    stage: string(v.stage), updated: date(v.updated),
    currency: /^[A-Z]{3}$/.test(v.currency || "") ? v.currency : "",
    workPackages: items(v.workPackages).map(p => ({
      label: string(p.label), progress: progress(p.progress), information: string(p.information),
      milestones: items(p.milestones).map(m => ({
        label: string(m.label), plannedDate: eventDate(m.plannedDate), actualDate: eventDate(m.actualDate), progress: progress(m.progress), information: string(m.information),
      })).filter(m => m.label),
    })).filter(p => p.label),
    journal: items(v.journal).map(e => ({
      date: eventDate(e.date), post: string(e.post), information: string(e.information),
      photos: (Array.isArray(e.photos) ? e.photos : []).map(photoUrl).filter(Boolean),
    })).filter(e => e.date && e.post && e.information).sort((a,b) => b.date.localeCompare(a.date)),
    payments: (Array.isArray(v.payments) ? v.payments : []).filter(p => p && typeof p === "object").map(p => ({
      label: string(p.label), dueDate: date(p.dueDate), amount: amount(p.amount),
      paidAmount: amount(p.paidAmount), status: statuses.has(p.status) ? p.status : "pending",
    })),
  }));
  return { name: string(record.name), villas };
}
