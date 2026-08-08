import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "நிர்வாக பலகை — Admin Dashboard | Aruvadai" },
      {
        name: "description",
        content:
          "Approval queues for farmers, buyers, transport partners, crop listings, trust reports and payment disputes.",
      },
      { property: "og:title", content: "Admin Dashboard — Aruvadai" },
      {
        property: "og:description",
        content: "Verification, marketplace monitoring and dispute resolution workflows.",
      },
    ],
  }),
  component: Admin,
});

type Item = { id: string; ta: string; en: string; metaTa: string; metaEn: string };

const queues: { key: string; ta: string; en: string; items: Item[] }[] = [
  {
    key: "farmers",
    ta: "விவசாயிகள்",
    en: "Farmers",
    items: [
      { id: "a1", ta: "எம். பாண்டியன் — சேலம்", en: "M. Pandian — Salem", metaTa: "பட்டா + ஆதார் + OTP", metaEn: "Patta + Aadhaar + OTP" },
      { id: "a2", ta: "ஆர். கவிதா — கரூர்", en: "R. Kavitha — Karur", metaTa: "உழவன் அட்டை + OTP", metaEn: "Uzhavan ID + OTP" },
    ],
  },
  {
    key: "buyers",
    ta: "வாங்குபவர்கள்",
    en: "Buyers",
    items: [
      { id: "b1", ta: "கோகுலம் மெஸ் — திருப்பூர்", en: "Gokulam Mess — Tiruppur", metaTa: "GST + கடை உரிமம்", metaEn: "GST + shop licence" },
    ],
  },
  {
    key: "transport",
    ta: "போக்குவரத்து பங்குதாரர்கள்",
    en: "Transport Partners",
    items: [
      { id: "t1", ta: "குமார் டிரான்ஸ்போர்ட்", en: "Kumar Transport", metaTa: "உரிமம் + RC + காப்பீடு", metaEn: "Licence + RC + insurance" },
    ],
  },
  {
    key: "listings",
    ta: "பயிர் பட்டியல்கள்",
    en: "Crop Listings",
    items: [
      { id: "l1", ta: "தக்காளி 250 கிலோ — முருகன் பண்ணை", en: "Tomato 250 kg — Murugan Farm", metaTa: "ஏலம் 18 நிமிடம்", metaEn: "Auction 18 minutes" },
    ],
  },
  {
    key: "disputes",
    ta: "தகராறுகள்",
    en: "Disputes",
    items: [
      { id: "d1", ta: "எடை குறைவு புகார் — ஆர்டர் #10231", en: "Weight shortfall — Order #10231", metaTa: "பணம் நிறுத்தி வைக்கப்பட்டுள்ளது", metaEn: "Payment on hold" },
    ],
  },
];

function Admin() {
  const { t } = useLang();
  const [done, setDone] = useState<Record<string, string>>({});

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold">👨‍💼 {t("நிர்வாக பலகை", "Admin Dashboard")}</h1>
      <p className="mt-1 text-muted-foreground">
        {t("சரிபார்ப்பு, கண்காணிப்பு மற்றும் தகராறு தீர்வு", "Verification, monitoring and dispute resolution")}
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {queues.map((q) => (
          <section key={q.key} className="card-gov p-5">
            <h2 className="text-xl font-bold">{t(q.ta, q.en)}</h2>
            <ul className="mt-3 grid gap-3">
              {q.items.map((i) => (
                <li key={i.id} className="rounded-lg bg-surface p-3 text-sm">
                  <p className="font-semibold">{t(i.ta, i.en)}</p>
                  <p className="text-muted-foreground">{t(i.metaTa, i.metaEn)}</p>
                  <div className="mt-2 flex gap-2">
                    <Button
                      size="sm"
                      disabled={Boolean(done[i.id])}
                      onClick={() => {
                        setDone({ ...done, [i.id]: "approved" });
                        toast.success(t("அங்கீகரிக்கப்பட்டது", "Approved"));
                      }}
                    >
                      {done[i.id] === "approved" ? t("அங்கீகரிக்கப்பட்டது ✅", "Approved ✅") : t("அங்கீகரி", "Approve")}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={Boolean(done[i.id])}
                      onClick={() => {
                        setDone({ ...done, [i.id]: "rejected" });
                        toast.error(t("நிராகரிக்கப்பட்டது", "Rejected"));
                      }}
                    >
                      {done[i.id] === "rejected" ? t("நிராகரிக்கப்பட்டது", "Rejected") : t("நிராகரி", "Reject")}
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
