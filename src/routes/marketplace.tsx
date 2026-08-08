import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CropCard } from "@/components/site/CropCard";
import { crops, districts, farmers, getFarmer } from "@/lib/data";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/marketplace")({
  head: () => ({
    meta: [
      { title: "பயிர் சந்தை — Crop Marketplace | Aruvadai" },
      {
        name: "description",
        content:
          "Browse verified Tamil Nadu farmers' crops: available, harvesting soon and sold out, with nearby farmers shown first.",
      },
      { property: "og:title", content: "Crop Marketplace — Aruvadai" },
      {
        property: "og:description",
        content: "Nearby verified farmers first, then district-wide and Tamil Nadu-wide search.",
      },
    ],
  }),
  component: Marketplace,
});

const distances = [10, 25, 50, 100];

function Marketplace() {
  const { t } = useLang();
  const [q, setQ] = useState("");
  const [district, setDistrict] = useState("all");
  const [radius, setRadius] = useState(100);
  const [status, setStatus] = useState<"all" | "available" | "harvesting-soon" | "sold-out">("all");

  const filtered = useMemo(() => {
    return crops
      .filter((c) => {
        const f = getFarmer(c.farmerId);
        const text = (c.nameTa + c.nameEn + f.nameEn + f.districtEn).toLowerCase();
        if (q && !text.includes(q.toLowerCase())) return false;
        if (district !== "all" && f.districtEn !== district) return false;
        if (f.distanceKm > radius) return false;
        if (status !== "all" && c.status !== status) return false;
        return true;
      })
      .sort((a, b) => getFarmer(a.farmerId).distanceKm - getFarmer(b.farmerId).distanceKm);
  }, [q, district, radius, status]);

  const nearbyLimit = 25;
  const near = filtered.filter((c) => getFarmer(c.farmerId).distanceKm <= nearbyLimit);
  const far = filtered.filter((c) => getFarmer(c.farmerId).distanceKm > nearbyLimit);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-bold">🌾 {t("பயிர் சந்தை", "Crop Marketplace")}</h1>
      <p className="mt-1 text-muted-foreground">
        {t(
          "அருகிலுள்ள சரிபார்க்கப்பட்ட விவசாயிகள் முதலில் காட்டப்படுவார்கள்.",
          "Nearby verified farmers are always shown first.",
        )}
      </p>

      <div className="card-gov mt-5 grid gap-3 p-4 md:grid-cols-4">
        <div className="md:col-span-2">
          <label className="text-sm font-medium" htmlFor="q">
            {t("பயிர் / விவசாயி தேடல்", "Search crop / farmer")}
          </label>
          <div className="mt-1 flex gap-2">
            <Input id="q" value={q} onChange={(e) => setQ(e.target.value)} className="h-12" />
            <Button size="lg" variant="gov" aria-label={t("தேடு", "Search")}>
              <Search />
            </Button>
          </div>
        </div>
        <div>
          <label className="text-sm font-medium" htmlFor="district">
            {t("மாவட்டம்", "District")}
          </label>
          <select
            id="district"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="mt-1 h-12 w-full rounded-md border border-input bg-background px-3"
          >
            <option value="all">{t("அனைத்து மாவட்டங்கள்", "All districts")}</option>
            {districts.map((d) => (
              <option key={d.en} value={d.en}>
                {t(d.ta, d.en)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium" htmlFor="radius">
            {t("தூரம்", "Distance")}
          </label>
          <select
            id="radius"
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="mt-1 h-12 w-full rounded-md border border-input bg-background px-3"
          >
            {distances.map((d) => (
              <option key={d} value={d}>
                {d} {t("கி.மீ", "km")}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-4 flex flex-wrap gap-2">
          {(
            [
              ["all", "அனைத்தும்", "All"],
              ["available", "🟢 கிடைக்கிறது", "🟢 Available"],
              ["harvesting-soon", "🟡 விரைவில் அறுவடை", "🟡 Harvesting Soon"],
              ["sold-out", "🔴 விற்பனை முடிந்தது", "🔴 Sold Out"],
            ] as const
          ).map(([key, ta, en]) => (
            <Button
              key={key}
              size="lg"
              variant={status === key ? "default" : "outline"}
              onClick={() => setStatus(key)}
            >
              {t(ta, en)}
            </Button>
          ))}
        </div>
      </div>

      <section className="mt-8">
        <h2 className="text-2xl font-bold">
          📍 {t("அருகிலுள்ள விவசாயிகள் — முன்னுரிமை", "Nearby Farmers — Priority")}
        </h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {near.map((c) => (
            <CropCard key={c.id} crop={c} />
          ))}
          {near.length === 0 && (
            <p className="text-muted-foreground">
              {t("அருகில் பயிர் இல்லை.", "No crops nearby right now.")}
            </p>
          )}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">
          🌾 {t("பிற மாவட்ட விவசாயிகள்", "Other District Farmers")}
        </h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {far.map((c) => (
            <CropCard key={c.id} crop={c} />
          ))}
          {far.length === 0 && (
            <p className="text-muted-foreground">
              {t("பிற மாவட்டங்களில் முடிவுகள் இல்லை.", "No results in other districts.")}
            </p>
          )}
        </div>
      </section>

      <p className="mt-10 text-sm text-muted-foreground">
        {t(
          `தமிழ்நாடு முழுவதும் ${farmers.length} சரிபார்க்கப்பட்ட பண்ணைகள் இந்த முன்மாதிரியில் உள்ளன.`,
          `${farmers.length} verified farms are included in this prototype dataset.`,
        )}
      </p>
    </div>
  );
}
