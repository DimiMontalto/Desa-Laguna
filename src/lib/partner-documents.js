import { createServerFn } from "@tanstack/react-start";
// No identity is trusted on this migration preview.
export const getPartnerDocuments = createServerFn({ method: "POST" }).handler(async () => ({ authorized: false, documents: [] }));
