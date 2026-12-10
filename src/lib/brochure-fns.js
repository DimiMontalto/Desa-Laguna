import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { BROCHURE_ATTRIBUTION_KEYS, BROCHURE_INTERESTS, isBrochurePhone } from "./brochure-data";
import { listBrochureLeads, saveBrochureLead, updateBrochureLead } from "./brochures.server";

const brochureInput = z.object({
  id: z.string().uuid(),
  full_name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().refine(isBrochurePhone),
  interest: z.enum(Object.keys(BROCHURE_INTERESTS)),
  locale: z.enum(["en", "fr"]),
  attribution: z.object(Object.fromEntries(
    BROCHURE_ATTRIBUTION_KEYS.map((key) => [key, z.string().trim().max(120).optional()])
  )),
});

const brochureCursor = z.object({ id: z.string().uuid(), created_date: z.iso.datetime() }).nullable();

export const createBrochureLead = createServerFn({ method: "POST" })
  .validator((data) => brochureInput.parse(data))
  .handler(({ data }) => saveBrochureLead(data));

export const getBrochureLeads = createServerFn({ method: "GET" })
  .validator((data) => brochureCursor.parse(data))
  .handler(({ data }) => listBrochureLeads(data));

export const changeBrochureStatus = createServerFn({ method: "POST" })
  .validator((data) => z.object({ id: z.string().uuid(), status: z.enum(["nouveau", "envoye"]) }).parse(data))
  .handler(({ data }) => updateBrochureLead(data));
