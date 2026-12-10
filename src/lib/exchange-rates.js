import { createServerFn } from "@tanstack/react-start";
import { loadEuroReferenceRates } from "./exchange-rates.server";

export const getIndicativeRates = createServerFn({ method: "GET" })
  .handler(() => loadEuroReferenceRates());
