import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/site/Badges";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/roadmap")({
  head: () => ({
    meta: [
      { title: "எதிர்கால தொழில்நுட்பம் — Future Roadmap | Aruvadai" },
      {
        name: "description",
        content:
          "Features planned for future integration: AI crop quality, disease detection, price prediction, GPS tracking, cold storage and escrow payments.",
      },
      { property: "og:title", content: "Future Technology Roadmap — Aruvadai" },
      {
        property: "og:description",
        content: "Clearly marked coming-soon capabilities of the Aruvadai prototype.",
      },
    ],
  }),
  component: Roadmap,
});

const items = [
  { ta: "🤖 AI பயிர் தர சரிபார்ப்பு", en: "🤖 AI Crop Quality Verification" },
  { ta: "🌱 ஸ்மார்ட் பயிர் ஸ்கேனர்", en: "🌱 Smart Crop Scanner" },
  { ta: "🦠 AI பயிர் நோய் கண்டறிதல்", en: "🦠 AI Crop Disease Detection" },
  { ta: "📈 AI சந்தை விலை கணிப்பு", en: "📈 AI Market Price Prediction" },
  { ta: "🎙️ குரல் உதவி மேம்பாடு", en: "🎙️ AI Voice Assistant enhancements" },
  { ta: "🚚 அறிவார்ந்த போக்குவரத்து ஏலம்", en: "🚚 Intelligent Transportation Bidding" },
  { ta: "💳 பாதுகாப்பான எஸ்க்ரோ கட்டணம்", en: "💳 Secure Escrow Payment" },
  { ta: "🏪 FPO இணைப்பு", en: "🏪 FPO Integration" },
  { ta: "📦 ஸ்மார்ட் கிடங்கு முன்பதிவு", en: "📦 Smart Warehouse Booking" },
  { ta: "❄️ குளிர் சேமிப்பு முன்பதிவு", en: "❄️ Cold Storage Booking" },
  { ta: "🚚 நேரடி GPS கண்காணிப்பு", en: "🚚 Live GPS Transport Tracking" },
  { ta: "🛰 செயற்கைக்கோள் பயிர் கண்காணிப்பு", en: "🛰 Satellite Crop Monitoring" },
  { ta: "🚁 ட்ரோன் கண்காணிப்பு", en: "🚁 Drone Monitoring" },
  { ta: "🌾 AI அறுவடை கணிப்பு", en: "🌾 AI Harvest Prediction" },
  { ta: "📊 AI மகசூல் கணிப்பு", en: "📊 AI Yield Prediction" },
  { ta: "🖼 AI பயிர் புகைப்பட சரிபார்ப்பு", en: "🖼 AI Crop Image Verification" },
];

function Roadmap() {
  const { t } = useLang();
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-3xl font-bold">🔮 {t("எதிர்கால தொழில்நுட்ப திட்டம்", "Future Technology Roadmap")}</h1>
      <p className="mt-1 text-muted-foreground">
        {t(
          "கீழ்க்கண்ட அம்சங்கள் இன்னும் செயல்பாட்டில் இல்லை.",
          "The following features are not active in this prototype.",
        )}
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {items.map((i) => (
          <li key={i.en} className="card-gov flex items-center justify-between gap-3 p-4">
            <span className="font-medium">{t(i.ta, i.en)}</span>
            <ComingSoon />
          </li>
        ))}
      </ul>
    </div>
  );
}
