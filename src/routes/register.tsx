import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { VerifiedBadge } from "@/components/site/Badges";
import { districts, farmers } from "@/lib/data";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "விவசாயி பதிவு — Farmer Registration | Aruvadai" },
      {
        name: "description",
        content:
          "One Farm = One Verified Account: mobile OTP, Aadhaar and farmer proof such as Patta, Chitta, PM-KISAN or Uzhavan ID, plus family member access.",
      },
      { property: "og:title", content: "Farmer Registration — Aruvadai" },
      {
        property: "og:description",
        content: "Register your farm, verify it, and give controlled access to family members.",
      },
    ],
  }),
  component: RegisterPage,
});

const proofs = [
  { ta: "பட்டா", en: "Patta" },
  { ta: "சிட்டா", en: "Chitta" },
  { ta: "பி.எம்-கிசான்", en: "PM-KISAN" },
  { ta: "உழவன் அட்டை", en: "Uzhavan ID" },
  { ta: "கே.சி.சி", en: "KCC" },
  { ta: "எஃப்.பி.ஓ", en: "FPO" },
  { ta: "குத்தகை ஒப்பந்தம்", en: "Lease Agreement" },
];

const perms = [
  { ta: "பயிர்களை பார்க்க", en: "View crops" },
  { ta: "பயிர் சேர்க்க", en: "Add crops" },
  { ta: "பயிர் நிர்வாகம்", en: "Manage crops" },
  { ta: "ஆர்டர் நிர்வாகம்", en: "Manage orders" },
  { ta: "முன்பதிவு நிர்வாகம்", en: "Manage bookings" },
];

function RegisterPage() {
  const { t } = useLang();
  const [otpSent, setOtpSent] = useState(false);
  const farm = farmers[0]!;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-3xl font-bold">
        👨‍🌾 {t("விவசாயி பதிவு", "Farmer Registration")}
      </h1>
      <p className="mt-1 text-muted-foreground">
        {t("ஒரு பண்ணை = ஒரு சரிபார்க்கப்பட்ட கணக்கு", "One Farm = One Verified Account")}
      </p>

      <form
        className="card-gov mt-6 grid gap-4 p-5 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          toast.success(
            t(
              "விண்ணப்பம் நிர்வாக சரிபார்ப்புக்கு அனுப்பப்பட்டது.",
              "Application submitted for admin verification.",
            ),
          );
        }}
      >
        <div className="sm:col-span-2">
          <label className="text-sm font-medium" htmlFor="name">
            {t("விவசாயி பெயர்", "Farmer name")}
          </label>
          <Input id="name" required maxLength={80} className="mt-1 h-12" />
        </div>
        <div>
          <label className="text-sm font-medium" htmlFor="mobile">
            {t("மொபைல் எண்", "Mobile number")}
          </label>
          <div className="mt-1 flex gap-2">
            <Input id="mobile" inputMode="numeric" maxLength={10} required className="h-12" />
            <Button type="button" size="lg" variant="gov" onClick={() => setOtpSent(true)}>
              {t("OTP அனுப்பு", "Send OTP")}
            </Button>
          </div>
        </div>
        <div>
          <label className="text-sm font-medium" htmlFor="otp">
            {t("OTP", "OTP")}
          </label>
          <Input
            id="otp"
            inputMode="numeric"
            maxLength={6}
            disabled={!otpSent}
            className="mt-1 h-12"
            placeholder={otpSent ? "123456" : t("முதலில் OTP அனுப்பவும்", "Send OTP first")}
          />
        </div>
        <div>
          <label className="text-sm font-medium" htmlFor="aadhaar">
            {t("ஆதார் எண்", "Aadhaar number")}
          </label>
          <Input id="aadhaar" inputMode="numeric" maxLength={12} className="mt-1 h-12" />
          <p className="mt-1 text-xs text-muted-foreground">
            {t("ஆதார் பொதுவில் காட்டப்படாது.", "Aadhaar is never displayed publicly.")}
          </p>
        </div>
        <div>
          <label className="text-sm font-medium" htmlFor="proof">
            {t("விவசாய ஆவணம்", "Farmer proof")}
          </label>
          <select id="proof" className="mt-1 h-12 w-full rounded-md border border-input bg-background px-3">
            {proofs.map((p) => (
              <option key={p.en}>{t(p.ta, p.en)}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium" htmlFor="dist">
            {t("மாவட்டம்", "District")}
          </label>
          <select id="dist" className="mt-1 h-12 w-full rounded-md border border-input bg-background px-3">
            {districts.map((d) => (
              <option key={d.en}>{t(d.ta, d.en)}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium" htmlFor="taluk">
            {t("வட்டம்", "Taluk")}
          </label>
          <Input id="taluk" maxLength={60} className="mt-1 h-12" />
        </div>
        <div>
          <label className="text-sm font-medium" htmlFor="village">
            {t("ஊர்", "Village")}
          </label>
          <Input id="village" maxLength={60} className="mt-1 h-12" />
        </div>
        <Button type="submit" size="xl" className="sm:col-span-2">
          {t("சரிபார்ப்புக்கு அனுப்பு", "Submit for verification")}
        </Button>
        <p className="text-xs text-muted-foreground sm:col-span-2">
          {t(
            "சாதி, மதம், திருமண நிலை போன்ற தேவையற்ற தகவல்கள் கேட்கப்படுவதில்லை.",
            "We never ask for caste, religion, marital status or other irrelevant personal details.",
          )}
        </p>
      </form>

      <section className="card-gov mt-8 p-5">
        <h2 className="text-xl font-bold">
          👨‍👩‍👧 {t("குடும்ப உறுப்பினர் அணுகல்", "Family Member Access")}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {t(
            "ஒவ்வொரு உறுப்பினரும் தன் மொபைல் எண்ணை OTP மூலம் சரிபார்க்க வேண்டும். அனுமதிகளை முதன்மை விவசாயி கட்டுப்படுத்துகிறார்.",
            "Each member verifies their own mobile number by OTP. The primary farmer controls permissions.",
          )}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <VerifiedBadge role="farmer" />
          <span className="text-sm font-semibold">{t(farm.farmNameTa, farm.farmNameEn)}</span>
        </div>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {farm.members.map((m) => (
            <li key={m.nameEn} className="rounded-lg bg-surface p-3 text-sm">
              <p className="font-semibold">
                {t(m.nameTa, m.nameEn)} · {t(m.relTa, m.relEn)}
              </p>
              <p className="text-muted-foreground">
                {m.perms
                  .map((p) => perms.find((x) => x.en.toLowerCase().replace(/ /g, "-") === p))
                  .filter(Boolean)
                  .map((p) => t(p!.ta, p!.en))
                  .join(" · ")}
              </p>
            </li>
          ))}
        </ul>
        <Button variant="outline" size="lg" className="mt-4">
          {t("குடும்ப உறுப்பினரை சேர்", "Add family member")}
        </Button>
      </section>

      <section className="card-gov mt-6 p-5 text-sm">
        <h2 className="text-xl font-bold">
          🛡️ {t("நம்பிக்கை படிநிலை", "Trust Ladder")}
        </h2>
        <p className="mt-2">
          🟡 {t("பதிவு செய்தவர்", "Registered")} → 🟢 {t("சரிபார்க்கப்பட்டவர்", "Verified")} → 🏅{" "}
          {t("நம்பகமானவர்", "Trusted")}
        </p>
        <p className="mt-2 text-muted-foreground">
          {t(
            "4.8+ மதிப்பீடு, 50+ வெற்றிகரமான விநியோகங்கள், மோசடி புகார் இல்லாதவர்களுக்கு 'நம்பகமான விவசாயி' தானாக வழங்கப்படும்.",
            "Trusted Farmer is awarded automatically at 4.8+ rating, 50+ successful deliveries and no fraud complaints.",
          )}
        </p>
        <p className="mt-2 text-muted-foreground">
          🏛 {t("அரசு சரிபார்ப்பு — எதிர்கால இணைப்பு", "Government Verified — Future Integration")}
        </p>
      </section>
    </div>
  );
}
