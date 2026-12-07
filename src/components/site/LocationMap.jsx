import { Suspense, lazy } from "react";
import { ClientOnly } from "@tanstack/react-router";

const LocationMapInner = lazy(() => import("@/components/site/LocationMapInner"));

const Placeholder = () => <div className="h-full w-full bg-secondary" aria-hidden="true" />;

export default function LocationMap({ label }) {
  return (
    <ClientOnly fallback={<Placeholder />}>
      <Suspense fallback={<Placeholder />}>
        <LocationMapInner label={label} />
      </Suspense>
    </ClientOnly>
  );
}