import { createFileRoute, Outlet } from "@tanstack/react-router";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import MobileCtaBar from "@/components/site/MobileCtaBar";
import { LanguageProvider } from "@/lib/i18n";

export const Route = createFileRoute("/_site")({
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
        <MobileCtaBar />
      </div>
    </LanguageProvider>
  );
}