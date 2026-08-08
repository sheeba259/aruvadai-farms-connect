import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { MapPin, Gavel, ShoppingCart, CalendarDays, Truck, ShieldCheck, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Rating, StatusPill, TrustBadge, ComingSoon } from "@/components/site/Badges";
import { getCrop, getFarmer } from "@/lib/data";
import { rupees, useLang } from "@/lib/i18n";

export const Route = createFileRoute("/crop/$cropId")({
  loader: ({ params }) => {
    const crop = getCrop(params.cropId);
    if (!crop) throw notFound();
    return { crop };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Crop unavailable — Aruvadai" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.crop.nameTa} · ${loaderData.crop.nameEn} — Aruvadai`;
    return {
      meta: [
        { title },
        {
          name: "description",
          content: `Auction, instant buy and pre-booking for ${loaderData.crop.nameEn} from a verified Tamil Nadu farm.`,
        },
        { property: "og:title", content: title },
        {
          property: "og:description",
          content: `Verified farm listing with per-kg bidding, partial quantity buying and transport options.`,
        },
      ],
    };
  },
  component: CropDetail,
});

const paymentSteps = [
  { ta: "ஆர்டர் / ஏலம் வென்றது", en: "Order / Auction won" },
  { ta: "விவசாயி ஏற்றுக்கொண்டார்", en: "Farmer accepted" },
  { ta: "🟡 பணம் பாதுகாப்பாக நிறுத்தப்பட்டது", en: "🟡 Payment held securely" },
  { ta: "போக்குவரத்து", en: "Transportation" },
  { ta: "விநியோகம்", en: "Delivery" },
  { ta: "வாங்குபவர் உறுதி செய்தார்", en: "Buyer confirms delivery" },
  { ta: "✅ பணம் விடுவிக்கப்பட்டது", en: "✅ Payment released" },
];

const reviewsFarmer = [
  { ta: "பயிர் தரம்", en: "Crop Quality", v: 5 },
  { ta: "புத்துணர்ச்சி", en: "Freshness", v: 5 },
  { ta: "எடை சரியானது", en: "Weight Accuracy", v: 5 },
  { ta: "பேக்கிங்", en: "Packaging", v: 4 },
  { ta: "நடத்தை", en: "Behaviour", v: 5 },
];

function CropDetail() {
  const { crop } = Route.useLoaderData();
  const { t } = useLang();
  const farmer = getFarmer(crop.farmerId);
  const unitLabel = t(crop.unit === "kg" ? "கிலோ" : crop.unit === "bag" ? "மூட்டை" : "பெட்டி", crop.unit);

  const [stock, setStock] = useState(crop.quantity);
  const [bid, setBid] = useState(crop.currentBid + 2);
  const [highest, setHighest] = useState(crop.currentBid);
  const [buyQty, setBuyQty] = useState(50);
  const [preBooked, setPreBooked] = useState(crop.preBooked ?? 0);
  const [preQty, setPreQty] = useState(50);
  const [paymentStep, setPaymentStep] = useState(0);

  const remaining = (crop.estimatedQuantity ?? 0) - preBooked;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <img
            src={crop.image}
            alt={t(crop.nameTa, crop.nameEn)}
            width={768}
            height={512}
            className="w-full rounded-xl object-cover"
          />
          <div className="card-gov mt-4 flex items-start gap-4 p-4">
            <img
              src={farmer.photo}
              alt={t(farmer.nameTa, farmer.nameEn)}
              loading="lazy"
              width={816}
              height={816}
              className="size-20 rounded-full object-cover"
            />
            <div>
              <p className="text-lg font-bold">{t(farmer.farmNameTa, farmer.farmNameEn)}</p>
              <p className="text-sm text-muted-foreground">👨‍🌾 {t(farmer.nameTa, farmer.nameEn)}</p>
              <TrustBadge level={farmer.trust} className="my-1" />
              <Rating value={farmer.rating} count={farmer.reviews} />
            </div>
          </div>
        </div>

        <div>
          <StatusPill status={crop.status} />
          <h1 className="mt-2 text-3xl font-bold">
            {crop.emoji} {t(crop.nameTa, crop.nameEn)}
          </h1>
          <p className="mt-1 text-muted-foreground">{t(crop.harvestDateTa, crop.harvestDateEn)}</p>

          <dl className="card-gov mt-4 grid grid-cols-2 gap-3 p-4 text-sm">
            <div>
              <dt className="text-muted-foreground">{t("அளவு", "Quantity")}</dt>
              <dd className="text-lg font-semibold">
                {crop.status === "available" ? stock : (crop.estimatedQuantity ?? 0)} {unitLabel}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{t("ஆரம்ப விலை", "Starting Price")}</dt>
              <dd className="text-lg font-semibold">
                {rupees(crop.startPrice)}/{unitLabel}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{t("தற்போதைய உயர்ந்த ஏலம்", "Current Highest Bid")}</dt>
              <dd className="text-lg font-semibold text-primary">
                {rupees(highest)}/{unitLabel}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{t("ஏலம் முடிவடைய", "Bidding Ends In")}</dt>
              <dd className="text-lg font-semibold">
                {t(
                  `இன்னும் ${crop.auctionEndsInMinutes} நிமிடங்கள்`,
                  `${crop.auctionEndsInMinutes} Minutes`,
                )}
              </dd>
            </div>
          </dl>

          <section id="location" className="card-gov mt-4 p-4">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <MapPin className="size-5 text-primary" /> {t("அருகிலுள்ள இடம்", "View Nearby Location")}
            </h2>
            <p className="mt-2 text-sm">
              {t(farmer.villageTa, farmer.villageEn)} ({t("அண்ணளவாக", "approximate")}) ·{" "}
              {farmer.taluk} · {t(farmer.districtTa, farmer.districtEn)} · {farmer.distanceKm}{" "}
              {t("கி.மீ தொலைவில்", "km away")}
            </p>
            <div className="mt-3 grid h-32 place-items-center rounded-lg border border-dashed border-border bg-surface text-sm text-muted-foreground">
              📍 {t("அண்ணளவான வரைபட இடம்", "Approximate map pin")}
            </div>
            <p className="mt-2 flex items-start gap-2 text-xs text-muted-foreground">
              <Lock className="mt-0.5 size-4 shrink-0" />
              {t(
                "விவசாயியின் சரியான முகவரி பொதுவில் காட்டப்படாது. ஆர்டர் / ஏலம் / முன்பதிவு உறுதியானதும் மட்டுமே சரியான பிக்கப் விவரம் பகிரப்படும்.",
                "The farmer's exact address is never public. Exact pickup details are shared only after an order, auction or pre-booking is confirmed.",
              )}
            </p>
          </section>
        </div>
      </div>

      {crop.status === "available" && (
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section id="auction" className="card-gov p-5">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <Gavel className="size-5 text-govblue" /> {t("நேரடி ஏலம்", "Live Auction")}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("கிலோ அடிப்படையில் ஏலம்", "Per-kg transparent bidding")}
            </p>
            <label className="mt-3 block text-sm font-medium" htmlFor="bid">
              {t("உங்கள் ஏலம்", "Your Bid")} ({t("கிலோ ஒன்றுக்கு", "per kg")})
            </label>
            <Input
              id="bid"
              type="number"
              value={bid}
              min={highest + 1}
              onChange={(e) => setBid(Number(e.target.value))}
              className="mt-1 h-12"
            />
            <p className="mt-2 text-sm">
              {stock} × {rupees(bid)} ={" "}
              <span className="text-lg font-bold text-primary">{rupees(stock * bid)}</span>
            </p>
            <Button
              size="lg"
              variant="gov"
              className="mt-3 w-full"
              onClick={() => {
                if (bid <= highest) {
                  toast.error(t("ஏலம் அதிகமாக இருக்க வேண்டும்", "Bid must be higher"));
                  return;
                }
                setHighest(bid);
                setPaymentStep(1);
                toast.success(
                  t(
                    `உங்கள் ஏலம் ₹${bid}/கிலோ பதிவானது`,
                    `Your bid of ₹${bid}/kg has been placed`,
                  ),
                );
              }}
            >
              {t("ஏலம் இடுங்கள்", "Place Bid")}
            </Button>
          </section>

          <section id="buy" className="card-gov p-5">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <ShoppingCart className="size-5 text-primary" /> {t("உடனே வாங்க", "Instant Buy")}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("பகுதி அளவும் வாங்கலாம்", "Partial quantity buying is allowed")}
            </p>
            <p className="mt-2 text-sm">
              {t("கிடைக்கும் அளவு", "Available")}: <b>{stock} {unitLabel}</b> ·{" "}
              {t("விலை", "Price")}: <b>{rupees(crop.buyNowPrice)}/{unitLabel}</b>
            </p>
            <label className="mt-3 block text-sm font-medium" htmlFor="qty">
              {t("தேவையான அளவு", "Required quantity")}
            </label>
            <Input
              id="qty"
              type="number"
              min={1}
              max={stock}
              value={buyQty}
              onChange={(e) => setBuyQty(Number(e.target.value))}
              className="mt-1 h-12"
            />
            <p className="mt-2 text-sm">
              {buyQty} × {rupees(crop.buyNowPrice)} ={" "}
              <span className="text-lg font-bold text-primary">
                {rupees(buyQty * crop.buyNowPrice)}
              </span>
            </p>
            <Button
              size="lg"
              className="mt-3 w-full"
              disabled={stock === 0}
              onClick={() => {
                if (buyQty < 1 || buyQty > stock) {
                  toast.error(t("சரியான அளவை உள்ளிடுங்கள்", "Enter a valid quantity"));
                  return;
                }
                setStock(stock - buyQty);
                setPaymentStep(2);
                toast.success(
                  t(
                    `${buyQty} கிலோ ஆர்டர் செய்யப்பட்டது. பணம் பாதுகாப்பாக நிறுத்தப்பட்டது.`,
                    `Ordered ${buyQty} kg. Payment is held securely.`,
                  ),
                );
              }}
            >
              {t("ஆர்டர் செய்", "Place Order")}
            </Button>
          </section>
        </div>
      )}

      {crop.status === "harvesting-soon" && (
        <section id="prebook" className="card-gov mt-8 p-5">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <CalendarDays className="size-5 text-primary" /> {t("முன்பதிவு", "Pre-Booking")}
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-4 text-sm">
            <p>
              {t("எதிர்பார்க்கும் அறுவடை", "Expected harvest")}:{" "}
              <b>{t(crop.harvestDateTa, crop.harvestDateEn)}</b>
            </p>
            <p>
              {t("மதிப்பிடப்பட்ட அளவு", "Estimated")}: <b>{crop.estimatedQuantity} {unitLabel}</b>
            </p>
            <p>
              {t("ஏற்கனவே முன்பதிவு", "Already reserved")}: <b>{preBooked} {unitLabel}</b>
            </p>
            <p>
              {t("மீதம்", "Remaining")}: <b className="text-primary">{remaining} {unitLabel}</b>
            </p>
          </div>
          <div className="mt-4 flex flex-wrap items-end gap-3">
            {[50, 100, 200].map((n) => (
              <Button key={n} variant="outline" size="lg" onClick={() => setPreQty(n)}>
                {n} {unitLabel}
              </Button>
            ))}
            <div>
              <label className="block text-sm font-medium" htmlFor="preqty">
                {t("சொந்த அளவு", "Custom quantity")}
              </label>
              <Input
                id="preqty"
                type="number"
                value={preQty}
                min={1}
                max={remaining}
                onChange={(e) => setPreQty(Number(e.target.value))}
                className="mt-1 h-12 w-40"
              />
            </div>
          </div>
          <p className="mt-3 text-sm">
            {preQty} × {rupees(crop.buyNowPrice)} ={" "}
            <span className="text-lg font-bold text-primary">
              {rupees(preQty * crop.buyNowPrice)}
            </span>
          </p>
          <Button
            size="lg"
            className="mt-3"
            onClick={() => {
              if (preQty < 1 || preQty > remaining) {
                toast.error(t("மீதமுள்ள அளவைவிட அதிகம்", "More than the remaining quantity"));
                return;
              }
              setPreBooked(preBooked + preQty);
              setPaymentStep(2);
              toast.success(
                t(
                  `${preQty} கிலோ முன்பதிவு கோரிக்கை அனுப்பப்பட்டது. விவசாயி ஏற்றதும் உறுதியாகும்.`,
                  `Pre-booking request for ${preQty} kg sent. It is confirmed once the farmer accepts.`,
                ),
              );
            }}
          >
            📅 {t("இப்போதே முன்பதிவு செய்", "Pre-Book Now")}
          </Button>
        </section>
      )}

      <section className="card-gov mt-8 p-5">
        <h2 className="flex items-center gap-2 text-xl font-bold">
          <Truck className="size-5 text-transport" />{" "}
          {t("பரிந்துரைக்கப்பட்ட வாகனம்", "Smart Vehicle Recommendation")}
        </h2>
        <p className="mt-2 text-sm">
          <b>{t(crop.vehicleTa, crop.vehicleEn)}</b> — {t(crop.vehicleReasonTa, crop.vehicleReasonEn)}
        </p>
        <p className="text-sm text-muted-foreground">
          {t("மதிப்பிடப்பட்ட செலவு", "Estimated cost")}: {rupees(1250)} – {rupees(2450)}
        </p>
        <Button asChild variant="transport" size="lg" className="mt-3">
          <Link to="/transport">{t("போக்குவரத்து ஏலம் பெறு", "Get transport quotations")}</Link>
        </Button>
      </section>

      <section className="card-gov mt-8 p-5">
        <h2 className="text-xl font-bold">
          💳 {t("பாதுகாப்பான பணம் நிலை", "Secure Payment Hold Status")}
        </h2>
        <ol className="mt-4 grid gap-2">
          {paymentSteps.map((s, i) => (
            <li key={s.en} className="flex items-center gap-3">
              <span
                className={
                  i <= paymentStep
                    ? "grid size-7 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground"
                    : "grid size-7 shrink-0 place-items-center rounded-full bg-muted text-xs font-bold text-muted-foreground"
                }
              >
                {i + 1}
              </span>
              <span className={i <= paymentStep ? "font-semibold" : "text-muted-foreground"}>
                {t(s.ta, s.en)}
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button variant="outline" size="lg" onClick={() => setPaymentStep(Math.min(paymentStep + 1, 6))}>
            {t("அடுத்த நிலை (உருவகப்படுத்தல்)", "Advance step (simulation)")}
          </Button>
          <Button variant="ghost" size="lg" onClick={() => setPaymentStep(0)}>
            {t("மீட்டமை", "Reset")}
          </Button>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          {t(
            "தகராறு ஏற்பட்டால் — தவறான அளவு, மோசமான தரம், விநியோகம் இல்லை — நிர்வாகம் தீர்க்கும் வரை பணம் நிறுத்தி வைக்கப்படும். இந்த முன்மாதிரியில் உண்மையான பணம் கையாளப்படவில்லை.",
            "In a dispute — wrong quantity, poor quality, non-delivery — payment stays on hold until admin resolves it. No real money is processed in this prototype.",
          )}{" "}
          <ComingSoon />
        </p>
      </section>

      <section id="reviews" className="card-gov mt-8 p-5">
        <h2 className="text-xl font-bold">⭐ {t("மதிப்புரைகள்", "Ratings & Reviews")}</h2>
        <Rating value={farmer.rating} count={farmer.reviews} className="mt-2" />
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {reviewsFarmer.map((r) => (
            <li key={r.en} className="flex items-center justify-between rounded-lg bg-surface p-3 text-sm">
              <span>{t(r.ta, r.en)}</span>
              <Rating value={r.v} count={farmer.reviews} />
            </li>
          ))}
        </ul>
        <div className="mt-4 space-y-3 text-sm">
          <blockquote className="rounded-lg border border-border p-3">
            <p className="font-semibold">
              ஸ்ரீ அன்னபூரணா ஹோட்டல் · <ShieldCheck className="inline size-4 text-buyer" />{" "}
              {t("சரிபார்க்கப்பட்ட வாங்குபவர்", "Verified Buyer")}
            </p>
            <p className="mt-1 text-muted-foreground">
              {t(
                "தக்காளி மிகவும் புதிதாக இருந்தது, எடையும் சரியாக இருந்தது. நேரத்திற்கு வந்தது.",
                "Tomatoes were very fresh, weight was accurate and delivery was on time.",
              )}
            </p>
          </blockquote>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          {t(
            "பாதுகாப்பிற்காக பொது 'விவசாயிக்கு செய்தி' வசதி இல்லை. ஆர்டர் உறுதியானதும் மட்டுமே பரிவர்த்தனை தொடர்பு திறக்கப்படும்.",
            "For safety there is no public farmer messaging. Transaction communication opens only after the order is confirmed.",
          )}
        </p>
      </section>
    </div>
  );
}
