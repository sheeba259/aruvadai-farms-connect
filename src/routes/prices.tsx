import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import { ComingSoon } from "@/components/site/Badges";
import { marketPrices } from "@/lib/data";
import { rupees, useLang } from "@/lib/i18n";

export const Route = createFileRoute("/prices")({
  head: () => ({
    meta: [
      { title: "இன்றைய சந்தை விலை — Market Prices | Aruvadai" },
      {
        name: "description",
        content:
          "Today's and yesterday's Tamil Nadu vegetable market prices with rupee change, 7-day trend and best market today.",
      },
      { property: "og:title", content: "Today's Market Prices — Aruvadai" },
      {
        property: "og:description",
        content: "District market prices in rupees per kg, updated daily for Tamil Nadu farmers.",
      },
    ],
  }),
  component: Prices,
});

function Prices() {
  const { t } = useLang();
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold">📊 {t("சந்தை விலைப் பலகை", "Market Price Dashboard")}</h1>
      <p className="mt-1 text-muted-foreground">
        {t("கடைசியாக புதுப்பிக்கப்பட்டது: இன்று காலை 8:00", "Last updated: today 8:00 AM")}
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {marketPrices.map((p) => {
          const diff = p.today - p.yesterday;
          const max = Math.max(...p.trend);
          return (
            <div key={p.cropEn} className="card-gov p-5">
              <h2 className="text-xl font-bold">
                {p.emoji} {t(p.cropTa, p.cropEn)}
              </h2>
              <div className="mt-2 flex flex-wrap items-baseline gap-4">
                <span className="text-3xl font-bold text-primary">
                  {rupees(p.today)}/{t("கிலோ", "kg")}
                </span>
                <span className="text-sm text-muted-foreground">
                  {t("நேற்று", "Yesterday")}: {rupees(p.yesterday)}
                </span>
                <span
                  className={
                    diff > 0
                      ? "inline-flex items-center gap-1 font-semibold text-success"
                      : diff < 0
                        ? "inline-flex items-center gap-1 font-semibold text-destructive"
                        : "inline-flex items-center gap-1 font-semibold text-muted-foreground"
                  }
                >
                  {diff > 0 ? <ArrowUp className="size-4" /> : diff < 0 ? <ArrowDown className="size-4" /> : <Minus className="size-4" />}
                  {diff === 0 ? t("மாற்றமில்லை", "No change") : `${diff > 0 ? "+" : "-"}₹${Math.abs(diff)}`}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {t("இன்று சிறந்த சந்தை", "Best market today")}: {t(p.marketTa, p.marketEn)}
              </p>
              <div className="mt-4 flex h-20 items-end gap-2" aria-hidden>
                {p.trend.map((v, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t bg-primary/70"
                    style={{ height: `${(v / max) * 100}%` }}
                    title={`₹${v}`}
                  />
                ))}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{t("7 நாள் போக்கு", "7-day trend")}</p>
            </div>
          );
        })}
      </div>

      <div className="card-gov mt-6 p-5">
        <h2 className="text-lg font-bold">
          🤖 {t("AI விலை கணிப்பு", "AI Market Price Prediction")} <ComingSoon />
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {t(
            "எதிர்கால விலை கணிப்பு அம்சம் இன்னும் செயல்பாட்டில் இல்லை.",
            "Price forecasting is not active in this prototype.",
          )}
        </p>
      </div>
    </div>
  );
}
