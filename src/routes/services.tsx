import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ComingSoon } from "@/components/site/Badges";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "அரசு சேவைகள் — Government Services | Aruvadai" },
      {
        name: "description",
        content:
          "Government schemes and department services relevant to Tamil Nadu farmers, presented inside the Aruvadai prototype.",
      },
      { property: "og:title", content: "Government Services — Aruvadai" },
      {
        property: "og:description",
        content: "Schemes, farmer welfare services and prototype support information.",
      },
    ],
  }),
  component: Services,
});

const schemes = [
  { ta: "உழவன் செயலி பதிவு", en: "Uzhavan app registration", dTa: "விதை, உரம், சந்தை விவரங்கள்", dEn: "Seed, fertiliser and market details" },
  { ta: "பி.எம்-கிசான் உதவி", en: "PM-KISAN assistance", dTa: "நேரடி பயன் மாற்றம்", dEn: "Direct benefit transfer" },
  { ta: "கிசான் கிரெடிட் கார்டு", en: "Kisan Credit Card", dTa: "பயிர் கடன் வசதி", dEn: "Crop credit facility" },
  { ta: "பயிர் காப்பீடு", en: "Crop insurance", dTa: "இயற்கை சேத பாதுகாப்பு", dEn: "Protection against natural loss" },
  { ta: "நுண்ணீர் பாசன மானியம்", en: "Micro-irrigation subsidy", dTa: "சொட்டு நீர் பாசனம்", dEn: "Drip irrigation support" },
  { ta: "FPO இணைப்பு", en: "FPO integration", dTa: "விவசாய உற்பத்தியாளர் அமைப்பு", dEn: "Farmer producer organisation", soon: true },
];

function Services() {
  const { t } = useLang();
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold">🏛 {t("அரசு சேவைகள்", "Government Services")}</h1>
      <p className="mt-1 text-muted-foreground">
        {t(
          "வேளாண்மை மற்றும் உழவர் நலத்துறை தொடர்பான சேவைகள் (முன்மாதிரி தகவல்).",
          "Agriculture & Farmers Welfare Department services (prototype information).",
        )}
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {schemes.map((s) => (
          <article key={s.en} className="card-gov p-5">
            <h2 className="text-lg font-bold">{t(s.ta, s.en)}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{t(s.dTa, s.dEn)}</p>
            {s.soon && <ComingSoon className="mt-2" />}
          </article>
        ))}
      </div>
      <Button asChild variant="gov" size="lg" className="mt-6">
        <Link to="/roadmap">{t("எதிர்கால தொழில்நுட்பம்", "Future Technology Roadmap")}</Link>
      </Button>
    </div>
  );
}
