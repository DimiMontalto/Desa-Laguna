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
  const villas = (Array.isArray(record.villas) ? record.villas : []).filter(v => v && typeof v === "object").map(v => ({
    name: string(v.name),
    progress: typeof v.progress === "number" && Number.isFinite(v.progress) && v.progress >= 0 && v.progress <= 100 ? v.progress : null,
    stage: string(v.stage), updated: date(v.updated),
    currency: /^[A-Z]{3}$/.test(v.currency || "") ? v.currency : "",
    payments: (Array.isArray(v.payments) ? v.payments : []).filter(p => p && typeof p === "object").map(p => ({
      label: string(p.label), dueDate: date(p.dueDate), amount: amount(p.amount),
      paidAmount: amount(p.paidAmount), status: statuses.has(p.status) ? p.status : "pending",
    })),
  }));
  return { name: string(record.name), villas };
}
