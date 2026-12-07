import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const bookingInput = z.object({
  type: z.enum(["sejour", "visite"]),
  full_name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(6).max(40),
  country: z.string().trim().max(80).optional().default(""),
  villa: z.string().trim().max(120).optional().default(""),
  check_in: z.string().trim().max(20).optional().default(""),
  check_out: z.string().trim().max(20).optional().default(""),
  visit_date: z.string().trim().max(20).optional().default(""),
  visit_slot: z.string().trim().max(40).optional().default(""),
  guests: z.coerce.number().int().min(1).max(10).default(2),
  message: z.string().trim().max(2000).optional().default(""),
});

export const createBooking = createServerFn({ method: "POST" })
  .validator((data) => bookingInput.parse(data))
  .handler(async ({ data, context }) => {
    const reference = `DL-${crypto.randomUUID().replace(/-/g, "").slice(0, 6).toUpperCase()}`;
    const record = await context.getBase44().entities.Booking.create({
      ...data,
      reference,
      status: "nouveau",
    });
    return { reference: record.reference || reference };
  });