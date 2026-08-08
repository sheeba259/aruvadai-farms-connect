import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, Languages, Wheat, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";

const nav = [
  { to: "/", ta: "முகப்பு", en: "Home" },
  { to: "/marketplace", ta: "சந்தை", en: "Marketplace" },
  { to: "/prices", ta: "இன்றைய விலை", en: "Market Prices" },
  { to: "/demand", ta: "தேவை பலகை", en: "Demand Board" },
  { to: "/transport", ta: "போக்குவரத்து", en: "Transport" },
  { to: "/services", ta: "அரசு சேவைகள்", en: "Services" },
  { to: "/register", ta: "பதிவு", en: "Register" },
  { to: "/admin", ta: "நிர்வாகம்", en: "Admin" },
] as const;

export function Header() {
  const { t, lang, toggle } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="gov-stripe h-1.5" />
      <div className="border-b border-border bg-govblue text-govblue-foreground">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-1 px-4 py-1 text-[11px] sm:text-xs">
          <span>{t("தமிழ்நாடு அரசு முன்மாதிரி", "Tamil Nadu Government Prototype")}</span>
          <span className="opacity-90">
            {t(
              "வேளாண்மை மற்றும் உழவர் நலத்துறை",
              "Agriculture & Farmers Welfare Department",
            )}
          </span>
        </div>
      </div>

      <div className="border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
          <Link to="/" className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Wheat className="size-6" />
            </span>
            <span className="leading-tight">
              <span className="block text-xl font-bold">அறுவடை</span>
              <span className="block text-[11px] uppercase tracking-wide text-muted-foreground">
                Aruvadai · TN Agri Marketplace
              </span>
            </span>
          </Link>

          <nav className="ml-auto hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeProps={{ className: "bg-secondary text-secondary-foreground" }}
                className="rounded-md px-3 py-2 text-sm font-medium hover:bg-accent"
              >
                {t(n.ta, n.en)}
              </Link>
            ))}
          </nav>

          <Button
            variant="outline"
            size="lg"
            onClick={toggle}
            className="ml-auto lg:ml-0"
            aria-label={t("மொழி மாற்று", "Switch language")}
          >
            <Languages />
            {lang === "ta" ? "English" : "தமிழ்"}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={t("பட்டி", "Menu")}
          >
            {open ? <Menu /> : <X className="hidden" />}
            {!open && <Menu />}
          </Button>
        </div>

        {open && (
          <nav className="grid gap-1 border-t border-border p-3 lg:hidden">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base font-medium hover:bg-accent"
              >
                {t(n.ta, n.en)}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
