import { createFileRoute, Outlet, retainSearchParams } from "@tanstack/react-router";
import SiteHeader from "@/components/site/SiteHeader";
import SiteAnalytics from "@/components/site/SiteAnalytics";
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
      <div className="flex min-h-screen flex-col bg-background pb-[60px] sm:pb-0">
        <SiteHeader />
        <main className="flex-1 overflow-x-hidden">
          <Outlet />
        </main>
        <SiteFooter />
        <SiteAnalytics />
        <MobileCtaBar />
      </div>
    </LanguageProvider>
  );
}