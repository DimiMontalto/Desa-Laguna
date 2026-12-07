import { useLang } from "@/lib/i18n";

export default function BayOpportunity() {
  const { t } = useLang();

  return (
    <section className="bg-bay-sand-deep">
      <div className="mx-auto w-full max-w-[1680px] px-[4vw] py-[7vh]">
        <div className="border-t border-bay-lagoon/20 pt-[5vh]">
          <p className="bay-coord text-bay-lagoon/60">Desa Laguna · Mushroom Bay</p>
          <h2 className="bay-h2 mt-5 max-w-[26ch] text-bay-lagoon">
            {t(
              "Une opportunité de complexe unique à Nusa Lembongan",
              "Unique Complex Opportunity in Nusa Lembongan"
            )}
          </h2>
        </div>
      </div>
    </section>
  );
}