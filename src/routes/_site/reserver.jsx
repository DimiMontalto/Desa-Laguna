import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { createBooking } from "@/lib/server-fns";
import BookingForm from "@/components/booking/BookingForm";
import BookingAside from "@/components/booking/BookingAside";
import BookingSuccess from "@/components/booking/BookingSuccess";
import { useLang } from "@/lib/i18n";
import { PHASE3_COUNT, PHASE3_OPTION_COUNT } from "@/lib/villas";

export const Route = createFileRoute("/_site/reserver")({
  validateSearch: (search) => ({ type: search.type, plot: search.plot }),
  head: () => ({
    meta: [
      { title: "Réserver une visite privée — Desa Laguna phase 3" },
      {
        name: "description",
        content:
          "Réservez une visite privée de Desa Laguna et de la phase 3 : villa livrée, domaine, plans et parcelles disponibles à Nusa Lembongan, Bali.",
      },
    ],
  }),
  component: ReserverPage,
});

function ReserverPage() {
  const search = Route.useSearch();
  const { t } = useLang();
  const [values, setValues] = useState({
    full_name: "",
    email: "",
    phone: "",
    country: "",
    villa: search.plot ? `Villa ${search.plot}` : "toutes",
    visit_date: "",
    visit_slot: "matin",
    guests: "2",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState("");
  const [today, setToday] = useState("");
  const submit = useServerFn(createBooking);

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
  }, []);

  function setField(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined, form: undefined }));
  }

  function validate() {
    const next = {};
    if (values.full_name.trim().length < 2) next.full_name = t("Indiquez votre nom.", "Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      next.email = t("Indiquez un email valide.", "Please enter a valid email address.");
    if (values.phone.trim().length < 6)
      next.phone = t("Indiquez un numéro joignable.", "Please enter a phone number we can reach you on.");
    if (!values.visit_date) next.visit_date = t("Choisissez une date de visite.", "Choose a viewing date.");
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(event) {
    event.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const result = await submit({
        data: {
          type: "visite",
          full_name: values.full_name,
          email: values.email,
          phone: values.phone,
          country: values.country,
          villa: values.villa,
          check_in: "",
          check_out: "",
          visit_date: values.visit_date,
          visit_slot: values.visit_slot,
          guests: Number(values.guests),
          message: values.message,
        },
      });
      setReference(result.reference);
    } catch (error) {
      setErrors({
        form: t(
          "L'envoi a échoué. Vérifiez vos informations et réessayez, ou écrivez-nous sur WhatsApp.",
          "Sending failed. Check your details and try again, or message us on WhatsApp."
        ),
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="py-14 sm:py-20">
      <div className="container-x">
        {reference ? (
          <BookingSuccess reference={reference} mode="visite" values={values} />
        ) : (
          <>
            <div className="max-w-2xl">
              <p className="eyebrow">{t("Visite privée", "Private viewing")}</p>
              <h1 className="h2 mt-4">
                {t("Venez voir la phase 3.", "Come and see phase 3.")}
              </h1>
              <p className="mt-5 text-[15.5px] leading-[1.75] text-muted-foreground">
                {t(
                  `Une heure sur place : une villa livrée, le domaine, le terrain de padel et le terrain de pétanque, puis les plans, les rendements et les ${PHASE3_COUNT} villas de la phase 3, dont ${PHASE3_OPTION_COUNT} sous option. Nous confirmons sous 24 heures.`,
                  `One hour on site: a delivered villa, the estate, the padel court and the pétanque court, then the plans, the returns and the ${PHASE3_COUNT} phase 3 villas, ${PHASE3_OPTION_COUNT} of them under option. We confirm within 24 hours.`
                )}
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-10">
              <BookingForm
                values={values}
                setField={setField}
                errors={errors}
                submitting={submitting}
                onSubmit={onSubmit}
                today={today}
              />
              <BookingAside />
            </div>
          </>
        )}
      </div>
    </section>
  );
}