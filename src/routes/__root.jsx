import { HeadContent, Outlet, Scripts, createRootRoute, useRouterState } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";
import appCss from "@/index.css?url";

const getAnalyticsSettings = createServerFn({ method: "GET" }).handler(async () => {
  const { env } = await import("@/lib/migration-preview.server");
  const ga4 = typeof env.DESA_LAGUNA_GA4_ID === "string" ? env.DESA_LAGUNA_GA4_ID.trim() : "";
  const meta = typeof env.DESA_LAGUNA_META_PIXEL_ID === "string" ? env.DESA_LAGUNA_META_PIXEL_ID.trim() : "";

  return {
    ga4: /^G-[A-Z0-9]+$/.test(ga4) ? ga4 : null,
    meta: /^\d+$/.test(meta) ? meta : null,
  };
});

export const Route = createRootRoute({
  loader: () => getAnalyticsSettings(),
  // Per-page <title>/meta come from each route's head(); this is the shared base.
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "robots", content: "noindex,nofollow" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Desa Laguna" },
      { name: "description", content: "Découvrez les villas de Desa Laguna à Mushroom Bay, Nusa Lembongan." },
    ],
    links: [
      { rel: "icon", href: "/favicon.ico", sizes: "16x16 32x32 48x48 64x64" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..500&family=Inter:wght@300..600&family=DM+Sans:wght@400;500&display=swap",
      },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
  return (
    <>
      <div role="status" className="bg-[#104b42] px-4 py-2 text-center text-xs text-white">Migration preview / Aperçu de migration — no real bookings or private accounts / aucune réservation ni compte réel.</div>
      <Outlet />
      <Toaster />
    </>
  );
}

// The document. There is no index.html: the server renders <html> from here.
function RootDocument({ children }) {
  const lang = useRouterState({ select: (state) => state.location.search.lang === "fr" ? "fr" : "en" });

  return (
    <html lang={lang}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
