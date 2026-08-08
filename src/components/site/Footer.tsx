import { Link } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="gov-stripe h-1.5" />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="text-lg font-bold">அறுவடை · Aruvadai</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {t("தமிழ்நாடு அரசு முன்மாதிரி", "Tamil Nadu Government Prototype")}
          </p>
          <p className="text-sm text-muted-foreground">
            {t("வேளாண்மை மற்றும் உழவர் நலத்துறை", "Agriculture & Farmers Welfare Department")}
          </p>
        </div>
        <nav className="grid gap-2 text-sm">
          <Link to="/help" className="hover:underline">
            {t("உதவி / தொடர்பு", "Help / Contact")}
          </Link>
          <Link to="/privacy" className="hover:underline">
            {t("தனியுரிமை", "Privacy")}
          </Link>
          <Link to="/terms" className="hover:underline">
            {t("விதிமுறைகள்", "Terms")}
          </Link>
        </nav>
        <div className="text-sm">
          <h3 className="font-semibold">{t("சேவைகள்", "Services")}</h3>
          <nav className="mt-2 grid gap-2">
            <Link to="/services" className="hover:underline">
              {t("அரசு திட்டங்கள்", "Government Schemes")}
            </Link>
            <Link to="/roadmap" className="hover:underline">
              {t("எதிர்கால தொழில்நுட்பம்", "Future Technology Roadmap")}
            </Link>
          </nav>
        </div>
        <div className="text-sm">
          <h3 className="font-semibold">{t("மறுப்பு", "Disclaimer")}</h3>
          <p className="mt-2 text-muted-foreground">
            {t(
              "இது தமிழ்நாடு அரசு மதிப்பீட்டிற்காக சமர்ப்பிக்கப்பட்ட ஒரு முன்மாதிரி; இது அதிகாரப்பூர்வ அரசு இணையதளம் அல்ல.",
              "This is a prototype submitted for Tamil Nadu Government evaluation and is not an official government website.",
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
