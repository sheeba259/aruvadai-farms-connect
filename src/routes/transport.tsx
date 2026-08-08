import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ComingSoon, Rating, VerifiedBadge } from "@/components/site/Badges";
import { transportPartners } from "@/lib/data";
import { rupees, useLang } from "@/lib/i18n";

export const Route = createFileRoute("/transport")({
  head: () => ({
    meta: [
      { title: "ஸ்மார்ட் போக்குவரத்து — Smart Transportation | Aruvadai" },
      {
        name: "description",
        content:
          "Compare quotations from verified nearby transport partners, pick a vehicle, share a truck with nearby farmers and schedule pickup.",
      },
      { property: "og:title", content: "Smart Transportation — Aruvadai" },
      {
        property: "og:description",
        content: "Transport bidding, shared transport pool and community transport partners.",
      },
    ],
  }),
  component: Transport,
});

const trackSteps = [
  { ta: "பிக்கப் திட்டமிடப்பட்டது", en: "Pickup Scheduled" },
  { ta: "எடுக்கப்பட்டது", en: "Picked Up" },
  { ta: "பயணத்தில்", en: "In Transit" },
  { ta: "விநியோகம் அருகில்", en: "Near Delivery" },
  { ta: "வழங்கப்பட்டது", en: "Delivered" },
];

function Transport() {
  const { t } = useLang();
  const [selected, setSelected] = useState<string | null>(null);
  const [pickup, setPickup] = useState("today");

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold">🚚 {t("ஸ்மார்ட் போக்குவரத்து", "Smart Transportation")}</h1>
      <p className="mt-1 text-muted-foreground">
        {t(
          "சரிபார்க்கப்பட்ட போக்குவரத்து பங்குதாரர்களின் விலைகளை ஒப்பிட்டு தேர்வு செய்யுங்கள்.",
          "Compare quotations from verified transport partners and pick the best one.",
        )}
      </p>

      <section className="mt-6">
        <h2 className="text-2xl font-bold">
          📍 {t("அருகிலுள்ள போக்குவரத்து பங்குதாரர்கள்", "Nearby Transport Providers")}
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {transportPartners.map((p) => (
            <article
              key={p.id}
              className={
                selected === p.id
                  ? "card-gov border-2 border-transport p-5"
                  : "card-gov p-5"
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold">{t(p.nameTa, p.nameEn)}</h3>
                <span className="text-sm text-muted-foreground">
                  📍 {p.distanceKm} {t("கி.மீ", "km")}
                </span>
              </div>
              <VerifiedBadge role="transport" compact className="my-2" />
              <Rating value={p.rating} count={p.reviews} />
              <dl className="mt-3 grid grid-cols-2 gap-2 rounded-lg bg-surface p-3 text-sm">
                <div>
                  <dt className="text-muted-foreground">{t("வாகனம்", "Vehicle")}</dt>
                  <dd className="font-semibold">{t(p.vehicleTa, p.vehicleEn)}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">{t("விலை", "Price")}</dt>
                  <dd className="font-semibold text-primary">{rupees(p.quote)}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">{t("பிக்கப் நேரம்", "Pickup time")}</dt>
                  <dd className="font-semibold">{t(p.pickupTa, p.pickupEn)}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">{t("சேரும் நேரம்", "ETA")}</dt>
                  <dd className="font-semibold">{t(p.etaTa, p.etaEn)}</dd>
                </div>
              </dl>
              <p className="mt-2 text-sm">
                {p.refrigerated
                  ? `❄️ ${t("குளிர்பதன வாகனம்", "Refrigerated vehicle")}`
                  : `🚚 ${t("சாதாரண வாகனம்", "Normal vehicle")}`}{" "}
                ·{" "}
                {p.available
                  ? t("இப்போது கிடைக்கிறது", "Available now")
                  : t("இப்போது கிடைக்கவில்லை", "Not available")}
              </p>
              <Button
                variant="transport"
                size="lg"
                className="mt-3 w-full"
                disabled={!p.available}
                onClick={() => {
                  setSelected(p.id);
                  toast.success(
                    t(
                      `${p.nameTa} தேர்வு செய்யப்பட்டது`,
                      `${p.nameEn} selected for this delivery`,
                    ),
                  );
                }}
              >
                {selected === p.id
                  ? t("தேர்வு செய்யப்பட்டது ✅", "Selected ✅")
                  : t("இந்த விலையை தேர்வு செய்", "Select this quotation")}
              </Button>
            </article>
          ))}
        </div>
      </section>

      <section className="card-gov mt-8 p-5">
        <h2 className="text-xl font-bold">📦 {t("பிக்கப் நேரம்", "Schedule Pickup")}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {(
            [
              ["today", "இன்று", "Today"],
              ["tomorrow", "நாளை", "Tomorrow"],
              ["custom", "தேதி தேர்வு", "Select Date"],
            ] as const
          ).map(([k, ta, en]) => (
            <Button
              key={k}
              size="lg"
              variant={pickup === k ? "default" : "outline"}
              onClick={() => setPickup(k)}
            >
              {t(ta, en)}
            </Button>
          ))}
        </div>
      </section>

      <section className="card-gov mt-6 p-5">
        <h2 className="text-xl font-bold">
          👥 {t("பகிரப்பட்ட வாகனத் தொகுப்பு", "Shared Transport Pool")}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {t(
            "ஒரே சந்தைக்கு அனுப்பும் அருகிலுள்ள விவசாயிகள் ஒரே வாகனத்தை பகிரலாம். செலவு எடையின் அடிப்படையில் பிரிக்கப்படும்.",
            "Nearby farmers sending to the same destination can share one vehicle. Cost is split by weight.",
          )}
        </p>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
          {[
            { ta: "விவசாயி A", en: "Farmer A", kg: 100 },
            { ta: "விவசாயி B", en: "Farmer B", kg: 80 },
            { ta: "விவசாயி C", en: "Farmer C", kg: 120 },
          ].map((f) => (
            <li key={f.en} className="rounded-lg bg-surface p-3">
              <b>{t(f.ta, f.en)}</b> — {f.kg} {t("கிலோ", "kg")} ·{" "}
              {rupees(Math.round((f.kg / 300) * 2450))}
            </li>
          ))}
        </ul>
        <p className="mt-2 text-sm">
          {t("மொத்தம்", "Total")}: 300 {t("கிலோ", "kg")} · 1 {t("லாரி", "lorry")} ·{" "}
          {rupees(2450)}
        </p>
      </section>

      <section className="card-gov mt-6 p-5">
        <h2 className="text-xl font-bold">
          🚜 {t("சமூக போக்குவரத்து பங்குதாரர்கள்", "Community Transport Partners")}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {t(
            "டிராக்டர், மினி லாரி, பிக்கப் வேன் உரிமையாளர்கள் பங்குதாரராக பதிவு செய்யலாம் — ஊரிலேயே வேலைவாய்ப்பு.",
            "Tractor, mini truck and pickup van owners can register as partners, creating local employment.",
          )}
        </p>
        <Button variant="outline" size="lg" className="mt-3">
          {t("பங்குதாரராக பதிவு செய்", "Register as transport partner")}
        </Button>
      </section>

      <section className="card-gov mt-6 p-5">
        <h2 className="text-xl font-bold">
          📍 {t("நேரடி கண்காணிப்பு", "Live Tracking")} <ComingSoon />
        </h2>
        <ol className="mt-3 flex flex-wrap gap-2 text-sm">
          {trackSteps.map((s, i) => (
            <li key={s.en} className="rounded-full bg-surface px-3 py-1.5">
              {i + 1}. {t(s.ta, s.en)}
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">
          🌦 {t("வானிலை போக்குவரத்து எச்சரிக்கை", "Weather Transport Alerts")} ·{" "}
          🚛 {t("திரும்பும் சுமை மேம்பாடு", "Return Load Optimization")} <ComingSoon />
        </p>
      </section>
    </div>
  );
}
