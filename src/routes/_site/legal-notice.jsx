import { createFileRoute } from "@tanstack/react-router";
import { legalRoute } from "@/lib/legal-route";

export const Route = createFileRoute("/_site/legal-notice")(legalRoute("/legal-notice"));
