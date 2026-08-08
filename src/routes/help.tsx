import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/help")({
  head: () => ({
    meta: [
      { title: "உதவி மற்றும் தொடர்பு — Help & Contact | Aruvadai" },
      {
        name: "description",
        content: "District service contacts and help for farmers, buyers and transport partners using the Aruvadai prototype.",
      },
      { property: "og:title", content: "Help & Contact — Aruvadai" },
      { property: "og:description", content: "District services and support contacts." },
    ],
  }),
  component: Help,
});

function Help() {
  const { t } = useLang();
  const districts = [
    { ta: "கோயம்புத்தூர் மாவட்ட வேளாண் அலுவலகம்", en: "Coimbatore District Agriculture Office" },
    { ta: "ஈரோடு மாவட்ட வேளாண் அலுவலகம்", en: "Erode District Agriculture Office" },
    { ta: "திருப்பூர் மாவட்ட வேளாண் அலுவலகம்", en: "Tiruppur District Agriculture Office" },
    { ta: "சேலம் மாவட்ட வேளாண் அலுவலகம்", en: "Salem District Agriculture Office" },
  ];
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-bold">{t("உதவி மற்றும் தொடர்பு", "Help & Contact")}</h1>
      <div className="card-gov mt-5 p-5">
        <h2 className="text-xl font-bold">{t("மாவட்ட சேவைகள்", "District Services")}</h2>
        <ul className="mt-3 grid gap-2 text-sm">
          {districts.map((d) => (
            <li key={d.en} className="rounded-lg bg-surface p-3">
              {t(d.ta, d.en)}
            </li>
          ))}
        </ul>
      </div>
      <div className="card-gov mt-5 p-5 text-sm">
        <h2 className="text-xl font-bold">{t("குரல் உதவி", "Voice help")}</h2>
        <p className="mt-2 text-muted-foreground">
          {t(
            "ஒவ்வொரு பக்கத்திலும் கீழ் வலது மூலையில் உள்ள மைக் பொத்தானை அழுத்தி தமிழில் பேசுங்கள்.",
            "Tap the microphone button at the bottom-right of any page and speak in Tamil.",
          )}
        </p>
      </div>
      <p className="mt-5 text-xs text-muted-foreground">
        {t(
          "இது தமிழ்நாடு அரசு மதிப்பீட்டிற்காக சமர்ப்பிக்கப்பட்ட முன்மாதிரி; அதிகாரப்பூர்வ அரசு இணையதளம் அல்ல.",
          "This is a prototype submitted for Tamil Nadu Government evaluation and is not an official government website.",
        )}
      </p>
    </div>
  );
}
