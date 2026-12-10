import { createFileRoute, Outlet, retainSearchParams } from "@tanstack/react-router";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import MobileCtaBar from "@/components/site/MobileCtaBar";
import { LanguageProvider } from "@/lib/i18n";

import { CAMPAIGN_KEYS } from "@/lib/campaign";

export const Route = createFileRoute("/_site")({
  validateSearch: (search) => ({
    ...(search.lang === "fr" && { lang: "fr" }),
    ...Object.fromEntries(CAMPAIGN_KEYS
      .filter((key) => typeof search[key] === "string" && search[key].length <= 150)
      .map((key) => [key, search[key]])),
  }),
  search: { middlewares: [retainSearchParams(["lang", ...CAMPAIGN_KEYS])] },
  component: SiteLayout,
});

function SiteLayout() {
  return (
    <LanguageProvider>
      <div className="flex min-h-screen flex-col bg-background pb-[calc(65px+env(safe-area-inset-bottom))] sm:pb-0">
        <div id="page-top" tabIndex={-1} className="focus:outline-none" />
        <SiteHeader />
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
        <SiteFooter />
        <MobileCtaBar />
      </div>
    </LanguageProvider>
  );
}