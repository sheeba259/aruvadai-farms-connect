import { Link } from "@tanstack/react-router";
import { MapPin, Star, Gavel, ShoppingCart, CalendarDays, BellRing, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Rating, StatusPill, TrustBadge } from "./Badges";
import { getFarmer, type Crop } from "@/lib/data";
import { rupees, useLang } from "@/lib/i18n";

export function CropCard({ crop }: { crop: Crop }) {
  const { t } = useLang();
  const farmer = getFarmer(crop.farmerId);
  const unit = t(
    crop.unit === "kg" ? "கிலோ" : crop.unit === "bag" ? "மூட்டை" : "பெட்டி",
    crop.unit,
  );
  const remaining = (crop.estimatedQuantity ?? 0) - (crop.preBooked ?? 0);

  return (
    <article className="card-gov flex h-full flex-col overflow-hidden transition-shadow hover:shadow-[var(--shadow-raised)]">
      <div className="relative">
        <img
          src={crop.image}
          alt={t(crop.nameTa, crop.nameEn)}
          loading="lazy"
          width={768}
          height={512}
          className="h-44 w-full object-cover"
        />
        <div className="absolute left-3 top-3">
          <StatusPill status={crop.status} />
        </div>
        <div className="absolute -bottom-6 right-4 size-14 overflow-hidden rounded-full border-4 border-card shadow-md">
          <img
            src={farmer.photo}
            alt={t(farmer.nameTa, farmer.nameEn)}
            loading="lazy"
            width={816}
            height={816}
            className="size-full object-cover"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4 pt-5">
        <div>
          <h3 className="text-lg font-bold">
            {crop.emoji} {t(crop.nameTa, crop.nameEn)}
          </h3>
          <p className="text-sm text-muted-foreground">
            👨‍🌾 {t(farmer.farmNameTa, farmer.farmNameEn)} · {t(farmer.nameTa, farmer.nameEn)}
          </p>
        </div>

        <TrustBadge level={farmer.trust} />
        <Rating value={farmer.rating} count={farmer.reviews} />

        <p className="text-sm text-muted-foreground">
          📍 {t(farmer.districtTa, farmer.districtEn)} · 📍 {farmer.distanceKm} {t("கி.மீ தொலைவில்", "km away")}
        </p>

        {crop.status === "available" && (
          <dl className="grid grid-cols-2 gap-2 rounded-lg bg-surface p-3 text-sm">
            <div>
              <dt className="text-muted-foreground">{t("அளவு", "Quantity")}</dt>
              <dd className="font-semibold">
                {crop.quantity} {unit}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{t("ஆரம்ப விலை", "Starting Price")}</dt>
              <dd className="font-semibold">
                {rupees(crop.startPrice)}/{unit}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">
                {t("தற்போதைய உயர்ந்த ஏலம்", "Current Highest Bid")}
              </dt>
              <dd className="font-semibold text-primary">
                {rupees(crop.currentBid)}/{unit}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{t("உடனே வாங்க", "Buy Now Price")}</dt>
              <dd className="font-semibold">
                {rupees(crop.buyNowPrice)}/{unit}
              </dd>
            </div>
            <div className="col-span-2 text-xs text-muted-foreground">
              {t("ஏலம் முடிவடைய: இன்னும்", "Bidding Ends In:")} {crop.auctionEndsInMinutes}{" "}
              {t("நிமிடங்கள்", "Minutes")} · {t(crop.harvestDateTa, crop.harvestDateEn)}
            </div>
          </dl>
        )}

        {crop.status === "harvesting-soon" && (
          <dl className="grid grid-cols-2 gap-2 rounded-lg bg-warning/10 p-3 text-sm">
            <div className="col-span-2">
              <dt className="text-muted-foreground">
                {t("எதிர்பார்க்கும் அறுவடை நாள்", "Expected Harvest Date")}
              </dt>
              <dd className="font-semibold">{t(crop.harvestDateTa, crop.harvestDateEn)}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{t("மதிப்பிடப்பட்ட அளவு", "Estimated Quantity")}</dt>
              <dd className="font-semibold">
                {crop.estimatedQuantity} {unit}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{t("ஏற்கனவே முன்பதிவு", "Already Pre-booked")}</dt>
              <dd className="font-semibold">
                {crop.preBooked} {unit}
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="text-muted-foreground">{t("மீதமுள்ள அளவு", "Remaining Quantity")}</dt>
              <dd className="font-semibold text-primary">
                {remaining} {unit}
              </dd>
            </div>
          </dl>
        )}

        {crop.status === "sold-out" && (
          <div className="rounded-lg bg-destructive/8 p-3 text-sm">
            <p className="font-semibold">{t(crop.nextHarvestTa ?? "", crop.nextHarvestEn ?? "")}</p>
          </div>
        )}

        <div className="mt-auto grid grid-cols-2 gap-2 pt-1">
          <Button asChild variant="outline" size="lg">
            <Link to="/crop/$cropId" params={{ cropId: crop.id }} hash="location">
              <MapPin /> {t("இடம் பார்க்க", "View Location")}
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/crop/$cropId" params={{ cropId: crop.id }} hash="reviews">
              <Star /> {t("மதிப்புரைகள்", "Reviews")}
            </Link>
          </Button>

          {crop.status === "available" && (
            <>
              <Button asChild variant="gov" size="lg">
                <Link to="/crop/$cropId" params={{ cropId: crop.id }} hash="auction">
                  <Gavel /> {t("ஏலத்தில் சேர", "Join Auction")}
                </Link>
              </Button>
              <Button asChild size="lg">
                <Link to="/crop/$cropId" params={{ cropId: crop.id }} hash="buy">
                  <ShoppingCart /> {t("உடனே வாங்க", "Buy Now")}
                </Link>
              </Button>
              <Button asChild variant="transport" size="lg" className="col-span-2">
                <Link to="/transport">
                  <Truck /> {t("போக்குவரத்து", "Transportation")}
                </Link>
              </Button>
            </>
          )}

          {crop.status === "harvesting-soon" && (
            <Button asChild size="lg" className="col-span-2">
              <Link to="/crop/$cropId" params={{ cropId: crop.id }} hash="prebook">
                <CalendarDays /> {t("இப்போதே முன்பதிவு செய்", "Pre-Book Now")}
              </Link>
            </Button>
          )}

          {crop.status === "sold-out" && (
            <>
              <Button variant="outline" size="lg">
                <BellRing /> {t("தெரிவிக்கவும்", "Notify Me")}
              </Button>
              <Button asChild variant="gov" size="lg">
                <Link to="/marketplace">
                  {t("விரைவில் அறுவடை பார்", "View Harvesting Soon")}
                </Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
