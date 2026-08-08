import { ShieldCheck, Award, Star } from "lucide-react";
import { useLang } from "@/lib/i18n";
import type { TrustLevel } from "@/lib/data";
import { cn } from "@/lib/utils";

type Role = "farmer" | "buyer" | "transport";

const roleStyles: Record<Role, string> = {
  farmer: "bg-primary/10 text-primary border-gold",
  buyer: "bg-buyer/10 text-buyer border-gold",
  transport: "bg-transport/10 text-transport border-gold",
};

export function VerifiedBadge({
  role = "farmer",
  className,
  compact,
}: {
  role?: Role;
  className?: string;
  compact?: boolean;
}) {
  const { t } = useLang();
  const label =
    role === "farmer"
      ? t("சரிபார்க்கப்பட்ட விவசாயி", "Verified Farmer")
      : role === "buyer"
        ? t("சரிபார்க்கப்பட்ட வாங்குபவர்", "Verified Buyer")
        : t("சரிபார்க்கப்பட்ட போக்குவரத்து", "Verified Transport Partner");

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border-2 px-2.5 py-1 text-xs font-semibold leading-none",
        roleStyles[role],
        className,
      )}
      title={t("அறுவடை மூலம் சரிபார்க்கப்பட்டது", "Verified by Aruvadai")}
    >
      <ShieldCheck className="size-4 shrink-0" aria-hidden />
      <span>{label}</span>
      {!compact && (
        <span className="hidden text-[10px] font-normal opacity-70 sm:inline">
          · {t("அறுவடை சரிபார்ப்பு", "Verified by Aruvadai")}
        </span>
      )}
    </span>
  );
}

export function TrustBadge({ level, className }: { level: TrustLevel; className?: string }) {
  const { t } = useLang();
  if (level === "registered") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border-2 border-warning bg-warning/10 px-2.5 py-1 text-xs font-semibold text-warning-foreground",
          className,
        )}
      >
        🟡 {t("பதிவு செய்த விவசாயி", "Registered Farmer")}
      </span>
    );
  }
  if (level === "trusted") {
    return (
      <span className={cn("inline-flex flex-wrap items-center gap-1.5", className)}>
        <VerifiedBadge role="farmer" compact />
        <span className="inline-flex items-center gap-1 rounded-full border-2 border-gold bg-gold/15 px-2.5 py-1 text-xs font-semibold text-gold-foreground">
          <Award className="size-4" aria-hidden />
          {t("நம்பகமான விவசாயி", "Trusted Farmer")}
        </span>
      </span>
    );
  }
  return <VerifiedBadge role="farmer" compact className={className ?? ""} />;
}

export function Rating({
  value,
  count,
  className,
}: {
  value: number;
  count: number;
  className?: string;
}) {
  const { t } = useLang();
  return (
    <span className={cn("inline-flex items-center gap-1 text-sm font-medium", className)}>
      <span className="flex" aria-hidden>
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            className={cn("size-4", i <= Math.round(value) ? "fill-gold text-gold" : "text-border")}
          />
        ))}
      </span>
      <span className="font-semibold">{value.toFixed(1)}</span>
      <span className="text-muted-foreground">
        ({count} {t("மதிப்புரைகள்", "Reviews")})
      </span>
    </span>
  );
}

export function StatusPill({ status }: { status: "available" | "harvesting-soon" | "sold-out" }) {
  const { t } = useLang();
  const map = {
    available: {
      cls: "bg-success/12 text-success border-success/40",
      label: `🟢 ${t("கிடைக்கிறது", "Available")}`,
    },
    "harvesting-soon": {
      cls: "bg-warning/15 text-warning-foreground border-warning/50",
      label: `🟡 ${t("விரைவில் அறுவடை", "Harvesting Soon")}`,
    },
    "sold-out": {
      cls: "bg-destructive/10 text-destructive border-destructive/35",
      label: `🔴 ${t("விற்பனை முடிந்தது", "Sold Out")}`,
    },
  } as const;
  const s = map[status];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold",
        s.cls,
      )}
    >
      {s.label}
    </span>
  );
}

export function ComingSoon({ className }: { className?: string }) {
  const { t } = useLang();
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-govblue/40 bg-govblue/10 px-2 py-0.5 text-[11px] font-semibold text-govblue",
        className,
      )}
    >
      {t("விரைவில் — எதிர்கால இணைப்பு", "Coming Soon — Future Integration")}
    </span>
  );
}
