import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "தனியுரிமை — Privacy | Aruvadai" },
      {
        name: "description",
        content: "How Aruvadai protects Aadhaar, bank details, phone numbers and exact farm locations in this prototype.",
      },
      { property: "og:title", content: "Privacy — Aruvadai" },
      { property: "og:description", content: "Privacy-first handling of farmer and buyer information." },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  const { t } = useLang();
  const points = [
    { ta: "ஆதார் எண் பொதுவில் காட்டப்படாது.", en: "Aadhaar numbers are never shown publicly." },
    { ta: "வங்கி கணக்கு விவரம் பொதுவில் காட்டப்படாது.", en: "Bank account details are never shown publicly." },
    { ta: "விவசாயியின் சரியான வீட்டு முகவரி பொதுவில் இல்லை; அண்ணளவான ஊர்/மாவட்டம் மட்டுமே.", en: "Exact home address is never public; only approximate village and district." },
    { ta: "மொபைல் எண் ஆரம்பத்தில் மறைக்கப்படும்; ஆர்டர் உறுதியானதும் மட்டுமே தெரியும்.", en: "Phone numbers are hidden initially and revealed only after a confirmed order." },
    { ta: "பொது 'விவசாயிக்கு செய்தி' வசதி இல்லை.", en: "There is no public farmer direct-message feature." },
    { ta: "பங்கு அடிப்படையிலான அணுகல் — விவசாயி / வாங்குபவர் / போக்குவரத்து / நிர்வாகம்.", en: "Role-based access for farmer, buyer, transport and admin." },
  ];
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-bold">{t("தனியுரிமை", "Privacy")}</h1>
      <ul className="mt-5 grid gap-3">
        {points.map((p) => (
          <li key={p.en} className="card-gov p-4 text-sm">
            {t(p.ta, p.en)}
          </li>
        ))}
      </ul>
    </div>
  );
}
