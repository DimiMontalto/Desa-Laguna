import { createFileRoute } from "@tanstack/react-router";
import { legalRoute } from "@/lib/legal-route";

export const Route = createFileRoute("/_site/terms-and-conditions")(legalRoute("/terms-and-conditions"));
