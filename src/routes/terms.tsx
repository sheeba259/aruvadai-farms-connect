import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "விதிமுறைகள் — Terms | Aruvadai" },
      {
        name: "description",
        content: "Prototype terms of use and disclaimer for the Aruvadai Tamil Nadu agriculture marketplace demonstration.",
      },
      { property: "og:title", content: "Terms — Aruvadai" },
      { property: "og:description", content: "Terms of use and prototype disclaimer." },
    ],
  }),
  component: Terms,
});

function Terms() {
  const { t } = useLang();
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-bold">{t("விதிமுறைகள்", "Terms")}</h1>
      <div className="card-gov mt-5 grid gap-3 p-5 text-sm">
        <p>
          {t(
            "இந்த தளத்தில் காட்டப்படும் விலைகள், விவசாயிகள், ஆர்டர்கள் மற்றும் போக்குவரத்து விவரங்கள் ஆர்ப்பாட்ட தரவு ஆகும்.",
            "Prices, farmers, orders and transport details shown here are demonstration data.",
          )}
        </p>
        <p>
          {t(
            "உண்மையான பணம் கையாளப்படவில்லை; கட்டண நிலைகள் உருவகப்படுத்தப்பட்டவை.",
            "No real money is processed; payment states are simulated.",
          )}
        </p>
        <p className="font-semibold">
          {t(
            "இது தமிழ்நாடு அரசு மதிப்பீட்டிற்காக சமர்ப்பிக்கப்பட்ட ஒரு முன்மாதிரி; இது அதிகாரப்பூர்வ அரசு இணையதளம் அல்ல.",
            "This is a prototype submitted for Tamil Nadu Government evaluation and is not an official government website.",
          )}
        </p>
      </div>
    </div>
  );
}
