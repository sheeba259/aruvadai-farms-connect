import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Search,
  MapPin,
  Gavel,
  ShoppingCart,
  CalendarDays,
  Megaphone,
  Truck,
  ShieldCheck,
  Users,
  ArrowUp,
  ArrowDown,
  Minus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CropCard } from "@/components/site/CropCard";
import { ComingSoon, Rating, TrustBadge } from "@/components/site/Badges";
import { crops, farmers, heroFarmer, marketPrices } from "@/lib/data";
import { rupees, useLang } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "அறுவடை Aruvadai — தமிழ்நாடு விவசாய சந்தை முன்மாதிரி" },
      {
        name: "description",
        content:
          "Verified Tamil Nadu farmers, live per-kg auctions, instant buy, pre-booking, today's market prices and smart transport — a government-style agriculture marketplace prototype.",
      },
      { property: "og:title", content: "அறுவடை Aruvadai — தமிழ்நாடு விவசாய சந்தை முன்மாதிரி" },
      {
        property: "og:description",
        content:
          "Verified Tamil Nadu farmers, live per-kg auctions, instant buy, pre-booking, today's market prices and smart transport — a government-style agriculture marketplace prototype.",
      },
    ],
  }),
  component: Home,
});

function PriceRow({ p }: { p: (typeof marketPrices)[number] }) {
  const { t } = useLang();
  const diff = p.today - p.yesterday;
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border py-2.5 last:border-0">
      <span className="font-medium">
        {p.emoji} {t(p.cropTa, p.cropEn)}
      </span>
      <span className="flex items-center gap-3 text-sm">
        <span className="font-semibold">
          {rupees(p.today)}/{t("கிலோ", "kg")}
        </span>
        <span className="text-muted-foreground">
          {t("நேற்று", "Yesterday")} {rupees(p.yesterday)}
        </span>
        <span
          className={
            diff > 0
              ? "inline-flex items-center gap-0.5 font-semibold text-success"
              : diff < 0
                ? "inline-flex items-center gap-0.5 font-semibold text-destructive"
                : "inline-flex items-center gap-0.5 font-semibold text-muted-foreground"
          }
        >
          {diff > 0 ? <ArrowUp className="size-4" /> : diff < 0 ? <ArrowDown className="size-4" /> : <Minus className="size-4" />}
          {diff === 0 ? t("மாற்றமில்லை", "No change") : `${diff > 0 ? "+" : "-"}₹${Math.abs(diff)}`}
        </span>
      </span>
    </div>
  );
}

function Home() {
  const { t } = useLang();
  const [q, setQ] = useState("");
  const available = crops.filter((c) => c.status === "available");
  const soon = crops.filter((c) => c.status === "harvesting-soon");
  const nearby = [...farmers].sort((a, b) => a.distanceKm - b.distanceKm).slice(0, 3);

  const services = [
    { to: "/marketplace", icon: ShoppingCart, ta: "பயிர் சந்தை", en: "Crop Marketplace" },
    { to: "/marketplace", icon: Gavel, ta: "நேரடி ஏலம்", en: "Live Auction" },
    { to: "/marketplace", icon: CalendarDays, ta: "முன்பதிவு", en: "Pre-Booking" },
    { to: "/demand", icon: Megaphone, ta: "தேவை பலகை", en: "Demand Board" },
    { to: "/transport", icon: Truck, ta: "போக்குவரத்து", en: "Transport" },
    { to: "/register", icon: ShieldCheck, ta: "விவசாயி பதிவு", en: "Farmer Registration" },
  ] as const;

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img
          src={heroFarmer}
          alt={t(
            "தமிழ்நாட்டு விவசாயி தக்காளி அறுவடை செய்கிறார்",
            "A Tamil Nadu farmer harvesting tomatoes in his field",
          )}
          width={1600}
          height={1008}
          className="absolute inset-0 -z-10 size-full object-cover"
        />
        <div className="hero-veil absolute inset-0 -z-10" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-24">
          <div className="max-w-2xl text-primary-foreground">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold bg-gold/20 px-3 py-1 text-xs font-semibold">
              🏛 {t("தமிழ்நாடு அரசு முன்மாதிரி", "Tamil Nadu Government Prototype")}
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
              {t(
                "அறுவடை — விவசாயியிடமிருந்து நேரடியாக, நியாயமான விலையில்",
                "Aruvadai — straight from the verified farm, at a fair price",
              )}
            </h1>
            <p className="mt-4 text-lg opacity-95">
              {t(
                "ஒரு பண்ணை = ஒரு சரிபார்க்கப்பட்ட கணக்கு. அருகிலுள்ள விவசாயிகள், வெளிப்படையான ஏலம், உடனடி வாங்குதல், முன்பதிவு மற்றும் பாதுகாப்பான பணப் பரிமாற்றம்.",
                "One Farm = One Verified Account. Nearby farmers, transparent auctions, instant buy, pre-booking and secure payment hold.",
              )}
            </p>

            <form
              className="mt-6 flex flex-col gap-2 sm:flex-row"
              onSubmit={(e) => e.preventDefault()}
            >
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t("பயிர் தேடுங்கள் — எ.கா. தக்காளி", "Search a crop — e.g. Tomato")}
                className="h-14 bg-card text-base"
                aria-label={t("பயிர் தேடல்", "Crop search")}
              />
              <Button asChild size="xl" variant="hero">
                <Link to="/marketplace">
                  <Search /> {t("தேடு", "Search")}
                </Link>
              </Button>
            </form>

            <p className="mt-4 text-xs opacity-90">
              {t(
                "இது தமிழ்நாடு அரசு மதிப்பீட்டிற்காக சமர்ப்பிக்கப்பட்ட முன்மாதிரி; அதிகாரப்பூர்வ அரசு இணையதளம் அல்ல.",
                "This is a prototype submitted for Tamil Nadu Government evaluation and is not an official government website.",
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="text-2xl font-bold">{t("விரைவு சேவைகள்", "Quick Services")}</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {services.map((s) => (
            <Link
              key={s.en}
              to={s.to}
              className="card-gov flex flex-col items-center gap-2 p-4 text-center transition-colors hover:bg-accent"
            >
              <s.icon className="size-7 text-primary" />
              <span className="text-sm font-semibold">{t(s.ta, s.en)}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="card-gov p-5 lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-bold">
                📊 {t("இன்றைய சந்தை விலை", "Today's Market Prices")}
              </h2>
              <span className="text-xs text-muted-foreground">
                {t("கடைசியாக புதுப்பிக்கப்பட்டது: இன்று காலை 8:00", "Last updated: today 8:00 AM")}
              </span>
            </div>
            <div className="mt-3">
              {marketPrices.map((p) => (
                <PriceRow key={p.cropEn} p={p} />
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Button asChild variant="gov">
                <Link to="/prices">{t("முழு விலைப் பலகை", "Full price dashboard")}</Link>
              </Button>
              <span className="text-sm">
                🤖 {t("AI விலை கணிப்பு", "AI Price Prediction")} <ComingSoon />
              </span>
            </div>
          </div>

          <div className="card-gov p-5">
            <h2 className="text-xl font-bold">
              📍 {t("அருகிலுள்ள விவசாயிகள் — முன்னுரிமை", "Nearby Farmers — Priority")}
            </h2>
            <ul className="mt-3 space-y-4">
              {nearby.map((f) => (
                <li key={f.id} className="flex gap-3">
                  <img
                    src={f.photo}
                    alt={t(f.nameTa, f.nameEn)}
                    loading="lazy"
                    width={816}
                    height={816}
                    className="size-14 shrink-0 rounded-full object-cover"
                  />
                  <div className="min-w-0">
                    <p className="font-semibold">{t(f.farmNameTa, f.farmNameEn)}</p>
                    <TrustBadge level={f.trust} className="my-1" />
                    <Rating value={f.rating} count={f.reviews} className="block" />
                    <p className="text-xs text-muted-foreground">
                      📍 {t(f.villageTa, f.villageEn)}, {t(f.districtTa, f.districtEn)} ·{" "}
                      {f.distanceKm} {t("கி.மீ", "km")}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <Button asChild variant="outline" className="mt-4 w-full">
              <Link to="/marketplace">
                <MapPin /> {t("தமிழ்நாடு முழுவதும் தேடு", "Search across Tamil Nadu")}
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8">
        <h2 className="text-2xl font-bold">🟢 {t("கிடைக்கும் பயிர்கள்", "Available Crops")}</h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {available.map((c) => (
            <CropCard key={c.id} crop={c} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8">
        <h2 className="text-2xl font-bold">
          🟡 {t("விரைவில் அறுவடை", "Harvesting Soon")}
        </h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {soon.map((c) => (
            <CropCard key={c.id} crop={c} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="card-gov grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, ta: "ஒரு பண்ணை = ஒரு சரிபார்க்கப்பட்ட கணக்கு", en: "One Farm = One Verified Account" },
            { icon: Users, ta: "குடும்ப உறுப்பினர் அணுகல்", en: "Family Member Access" },
            { icon: MapPin, ta: "தனியுரிமை காக்கும் இட விவரம்", en: "Privacy-friendly Farmer Location" },
            { icon: Truck, ta: "பகிரப்பட்ட வாகனத் தொகுப்பு", en: "Shared Transport Pool" },
          ].map((u) => (
            <div key={u.en} className="flex items-start gap-3">
              <u.icon className="mt-0.5 size-6 shrink-0 text-primary" />
              <p className="font-semibold">{t(u.ta, u.en)}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
