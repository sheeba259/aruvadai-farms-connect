import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { demands, districts } from "@/lib/data";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/demand")({
  head: () => ({
    meta: [
      { title: "தேவை பலகை — Demand Board | Aruvadai" },
      {
        name: "description",
        content:
          "Buyers post the crop, quantity, district and date they need; nearby verified Tamil Nadu farmers accept the supply.",
      },
      { property: "og:title", content: "Demand Board — Aruvadai" },
      {
        property: "og:description",
        content: "Connect real buyer demand directly to nearby verified farmers.",
      },
    ],
  }),
  component: DemandBoard,
});

function DemandBoard() {
  const { t } = useLang();
  const [accepted, setAccepted] = useState<string[]>([]);
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold">📢 {t("தேவை பலகை", "Demand Board")}</h1>
      <p className="mt-1 text-muted-foreground">
        {t(
          "வாங்குபவர் தேவையை பதிவிடுகிறார் — அருகிலுள்ள விவசாயிகள் ஏற்கலாம்.",
          "Buyers post a requirement — nearby farmers can accept the supply.",
        )}
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <form
          className="card-gov grid gap-3 p-5"
          onSubmit={(e) => {
            e.preventDefault();
            toast.success(
              t("தேவை பதிவானது. அருகிலுள்ள விவசாயிகளுக்கு அனுப்பப்பட்டது.", "Requirement posted to nearby farmers."),
            );
          }}
        >
          <h2 className="text-xl font-bold">{t("புதிய தேவை பதிவு", "Post a requirement")}</h2>
          <label className="text-sm font-medium" htmlFor="crop">
            {t("தேவையான பயிர்", "Crop Needed")}
          </label>
          <Input id="crop" required className="h-12" maxLength={60} />
          <label className="text-sm font-medium" htmlFor="qty">
            {t("அளவு (கிலோ)", "Quantity (kg)")}
          </label>
          <Input id="qty" type="number" min={1} max={100000} required className="h-12" />
          <label className="text-sm font-medium" htmlFor="dist">
            {t("மாவட்டம்", "District")}
          </label>
          <select id="dist" className="h-12 rounded-md border border-input bg-background px-3">
            {districts.map((d) => (
              <option key={d.en}>{t(d.ta, d.en)}</option>
            ))}
          </select>
          <label className="text-sm font-medium" htmlFor="area">
            {t("வட்டம் / ஊர்", "Taluk / Village")}
          </label>
          <Input id="area" className="h-12" maxLength={60} />
          <label className="text-sm font-medium" htmlFor="date">
            {t("தேவைப்படும் நாள்", "Required Date")}
          </label>
          <Input id="date" type="date" className="h-12" />
          <Button type="submit" size="lg" variant="buyer">
            {t("தேவையை பதிவிடு", "Post Requirement")}
          </Button>
        </form>

        <div className="grid gap-4">
          {demands.map((d) => (
            <article key={d.id} className="card-gov p-5">
              <h2 className="text-lg font-bold">
                {d.quantity} {t("கிலோ", "kg")} {t(d.cropTa, d.cropEn)}
              </h2>
              <p className="text-sm text-muted-foreground">
                🔵 {t(d.buyerTa, d.buyerEn)} · 📍 {t(d.areaTa, d.areaEn)}, {t(d.districtTa, d.districtEn)}
              </p>
              <p className="mt-1 text-sm">
                {t("தேவைப்படும் நாள்", "Required")}: <b>{t(d.neededTa, d.neededEn)}</b>
              </p>
              <Button
                size="lg"
                className="mt-3"
                disabled={accepted.includes(d.id)}
                onClick={() => {
                  setAccepted([...accepted, d.id]);
                  toast.success(t("வழங்க ஒப்புக்கொண்டீர்கள்", "You accepted this supply request"));
                }}
              >
                {accepted.includes(d.id)
                  ? t("ஏற்கப்பட்டது ✅", "Supply Accepted ✅")
                  : t("வழங்க ஒப்புக்கொள்", "Accept Supply")}
              </Button>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
