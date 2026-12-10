import { createServerFn } from "@tanstack/react-start";
// Sites authentication headers are not trusted on Vercel.
export const getOwnerAccess = createServerFn({ method: "POST" }).handler(async () => ({ signedIn: false, owner: null }));
