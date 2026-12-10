import { createServerFn } from "@tanstack/react-start";
import { ownerRecordFor } from "./owner-records";

export const getOwnerAccess = createServerFn({ method: "POST" }).handler(async () => {
  const { env } = await import("cloudflare:workers");
  const { getRequest } = await import("@tanstack/react-start/server");
  const headers = getRequest().headers;
  const identity = { id: headers.get("oai-authenticated-user-id"), email: headers.get("oai-authenticated-user-email") };
  if (!identity.id || !identity.email) return { signedIn: false, owner: null };
  return { signedIn: true, owner: ownerRecordFor(identity, String(env.DESA_LAGUNA_OWNER_RECORDS || "{}")) };
});
