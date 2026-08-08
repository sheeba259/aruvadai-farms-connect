import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Mic, MicOff, Volume2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { marketPrices } from "@/lib/data";
import { cn } from "@/lib/utils";

type Reply = { ta: string; en: string; go?: string };

const sampleCommands = [
  { ta: "இன்றைய தக்காளி விலை", en: "Today's tomato price" },
  { ta: "நேற்றைய வெங்காய விலை", en: "Yesterday's onion price" },
  { ta: "என் ஏலம்", en: "My auctions" },
  { ta: "என் முன்பதிவு", en: "My pre-bookings" },
  { ta: "அருகிலுள்ள விவசாயிகள்", en: "Nearby farmers" },
  { ta: "என் பணம் வந்துவிட்டதா", en: "Has my payment arrived" },
  { ta: "அரசு திட்டங்கள்", en: "Government schemes" },
  { ta: "என் பயிரை பதிவு செய்", en: "Register my crop" },
  { ta: "தக்காளி தேடு", en: "Search tomato" },
  { ta: "என் ஆர்டர் எங்கே?", en: "Where is my order?" },
];

function findPrice(text: string) {
  const map: { keys: string[]; idx: number }[] = [
    { keys: ["தக்காளி", "takkali", "tomato"], idx: 0 },
    { keys: ["வெங்காய", "வெங்காயம்", "onion", "vengaya"], idx: 1 },
    { keys: ["கத்திரி", "brinjal", "kathiri"], idx: 2 },
    { keys: ["மிளகாய்", "chilli", "milagai"], idx: 3 },
    { keys: ["தேங்காய்", "coconut", "thengai"], idx: 4 },
  ];
  const hit = map.find((m) => m.keys.some((k) => text.includes(k)));
  return hit ? marketPrices[hit.idx] : undefined;
}

function interpret(raw: string): Reply {
  const text = raw.toLowerCase().trim();
  const price = findPrice(text);
  const yesterdayAsked = text.includes("நேற்") || text.includes("yesterday");

  if (price) {
    const diff = price.today - price.yesterday;
    const dirTa = diff > 0 ? "அதிகமாக" : diff < 0 ? "குறைவாக" : "மாற்றமில்லாமல்";
    const dirEn = diff > 0 ? "more" : diff < 0 ? "less" : "unchanged";
    if (yesterdayAsked) {
      return {
        ta: `வணக்கம்! நேற்று ${price.cropTa} விலை கிலோ ₹${price.yesterday} இருந்தது. இன்று ₹${price.today}.`,
        en: `Yesterday ${price.cropEn} was ₹${price.yesterday} per kg. Today it is ₹${price.today}.`,
        go: "/prices",
      };
    }
    return {
      ta: `வணக்கம்! இன்று ${price.cropTa} சந்தை விலை கிலோ ₹${price.today}. நேற்று ₹${price.yesterday} இருந்தது. அதனால் இன்று ₹${Math.abs(diff)} ${dirTa} உள்ளது.`,
      en: `Today ${price.cropEn} market price is ₹${price.today} per kg. Yesterday it was ₹${price.yesterday}, that is ₹${Math.abs(diff)} ${dirEn} today.`,
      go: "/prices",
    };
  }

  const has = (...keys: string[]) => keys.some((k) => text.includes(k));

  if (has("ஏலம்", "ஏல", "auction", "yelam"))
    return {
      ta: "உங்கள் ஏலப் பக்கத்தை திறக்கிறேன். ஒவ்வொரு ஏலமும் 15 நிமிடம் முதல் 1 மணி நேரம் வரை மட்டுமே நடக்கும்.",
      en: "Opening the auction listings. Each auction runs only 15 minutes to 1 hour.",
      go: "/marketplace",
    };
  if (has("முன்பதிவு", "prebook", "pre-book", "booking"))
    return {
      ta: "விரைவில் அறுவடையாகும் பயிர்களை காட்டுகிறேன். அங்கே முன்பதிவு செய்யலாம்.",
      en: "Showing crops that are harvesting soon. You can pre-book there.",
      go: "/marketplace",
    };
  if (has("அருகில்", "நெருக்க", "nearby", "farmers", "விவசாயி"))
    return {
      ta: "உங்கள் மாவட்டத்தில் அருகில் உள்ள விவசாயிகளை காட்டுகிறேன்.",
      en: "Showing verified farmers nearest to you first.",
      go: "/marketplace",
    };
  if (has("பணம்", "payment", "money"))
    return {
      ta: "உங்கள் பணம் பாதுகாப்பாக நிறுத்தி வைக்கப்பட்டுள்ளது. பொருள் கிடைத்ததை வாங்குபவர் உறுதி செய்தவுடன் பணம் விடுவிக்கப்படும்.",
      en: "Your payment is held securely. It is released once the buyer confirms delivery.",
      go: "/orders",
    };
  if (has("திட்டம்", "திட்டங்கள்", "scheme", "government"))
    return {
      ta: "அரசு சேவைகள் பக்கத்தை திறக்கிறேன்.",
      en: "Opening the government services page.",
      go: "/services",
    };
  if (has("பதிவு", "register", "பயிரை"))
    return {
      ta: "பதிவு பக்கத்தை திறக்கிறேன். மொபைல் ஓ.டி.பி, ஆதார், பட்டா அல்லது உழவன் அட்டை தேவை.",
      en: "Opening registration. You need mobile OTP, Aadhaar and a farmer proof such as Patta or Uzhavan ID.",
      go: "/register",
    };
  if (has("ஆர்டர்", "order"))
    return {
      ta: "உங்கள் ஆர்டர் நிலையை காட்டுகிறேன்.",
      en: "Showing your order status.",
      go: "/orders",
    };
  if (has("தேடு", "search", "சந்தை", "market"))
    return {
      ta: "சந்தை பக்கத்தை திறக்கிறேன்.",
      en: "Opening the marketplace.",
      go: "/marketplace",
    };
  if (has("போக்குவரத்து", "வண்டி", "transport", "lorry"))
    return {
      ta: "போக்குவரத்து பக்கத்தை திறக்கிறேன். அருகில் உள்ள வாகன உரிமையாளர்களின் விலைகளை ஒப்பிடலாம்.",
      en: "Opening transport. You can compare quotations from nearby partners.",
      go: "/transport",
    };
  if (has("வணக்கம்", "hello", "hi"))
    return {
      ta: "வணக்கம்! நான் அறுவடை உதவி. விலை, ஏலம், முன்பதிவு, போக்குவரத்து பற்றி கேளுங்கள்.",
      en: "Vanakkam! I am Aruvadai Udhavi. Ask me about prices, auctions, pre-booking or transport.",
    };

  return {
    ta: "மன்னிக்கவும், எனக்கு சரியாக புரியவில்லை. 'இன்றைக்கு தக்காளி என்ன விலை' என்று கேட்டு பாருங்கள்.",
    en: "Sorry, I did not understand. Try asking 'what is today's tomato price'.",
  };
}

export function VoiceAssistant() {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState("");
  const [reply, setReply] = useState<Reply | null>(null);
  const [supported, setSupported] = useState(true);
  const recRef = useRef<unknown>(null);

  useEffect(() => {
    const w = window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown };
    setSupported(Boolean(w.SpeechRecognition ?? w.webkitSpeechRecognition));
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang === "ta" ? "ta-IN" : "en-IN";
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    },
    [lang],
  );

  const handle = useCallback(
    (text: string) => {
      setHeard(text);
      const r = interpret(text);
      setReply(r);
      speak(lang === "ta" ? r.ta : r.en);
      if (r.go && r.go !== "/orders") {
        window.setTimeout(() => {
          void navigate({ to: r.go as "/marketplace" });
        }, 1200);
      }
    },
    [lang, navigate, speak],
  );

  const listen = useCallback(() => {
    const w = window as unknown as {
      SpeechRecognition?: new () => never;
      webkitSpeechRecognition?: new () => never;
    };
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Ctor) {
      setSupported(false);
      return;
    }
    const rec = new Ctor() as unknown as {
      lang: string;
      interimResults: boolean;
      continuous: boolean;
      start: () => void;
      stop: () => void;
      onresult: (e: { results: { 0: { transcript: string } }[] }) => void;
      onerror: () => void;
      onend: () => void;
    };
    recRef.current = rec;
    rec.lang = lang === "ta" ? "ta-IN" : "en-IN";
    rec.interimResults = false;
    rec.continuous = false;
    rec.onresult = (e) => {
      const transcript = e.results[0]?.[0]?.transcript ?? "";
      handle(transcript);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    setListening(true);
    setReply(null);
    rec.start();
  }, [handle, lang]);

  return (
    <>
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
        {open && (
          <div className="card-gov w-[min(92vw,22rem)] p-4 shadow-[var(--shadow-raised)]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-base font-bold">🌾 அறுவடை உதவி</h2>
                <p className="text-xs text-muted-foreground">
                  {t("தமிழ் குரல் உதவியாளர்", "Tamil Voice Assistant")} · Aruvadai Udhavi
                </p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close">
                <X />
              </Button>
            </div>

            {heard && (
              <p className="mt-3 rounded-lg bg-surface p-2 text-sm">
                <span className="text-muted-foreground">{t("நீங்கள்:", "You:")} </span>
                {heard}
              </p>
            )}
            {reply && (
              <p className="mt-2 rounded-lg bg-primary/10 p-3 text-sm">
                {lang === "ta" ? reply.ta : reply.en}
                <Button
                  variant="ghost"
                  size="sm"
                  className="ml-1 align-middle"
                  onClick={() => speak(lang === "ta" ? reply.ta : reply.en)}
                >
                  <Volume2 /> {t("மீண்டும் கேட்க", "Replay")}
                </Button>
              </p>
            )}

            <Button
              size="lg"
              className="mt-3 w-full"
              onClick={listen}
              disabled={listening || !supported}
            >
              {listening ? <MicOff /> : <Mic />}
              {listening
                ? t("கேட்கிறேன்...", "Listening...")
                : supported
                  ? t("பேசுங்கள்", "Tap and speak")
                  : t("மைக் ஆதரவு இல்லை", "Microphone not supported")}
            </Button>

            <p className="mt-3 text-xs font-semibold text-muted-foreground">
              {t("இதைச் சொல்லிப் பாருங்கள்", "Try saying")}
            </p>
            <div className="mt-2 flex max-h-44 flex-wrap gap-2 overflow-y-auto">
              {sampleCommands.map((c) => (
                <button
                  key={c.en}
                  onClick={() => handle(lang === "ta" ? c.ta : c.en)}
                  className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs hover:bg-accent"
                >
                  {t(c.ta, c.en)}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={() => setOpen((o) => !o)}
          aria-label={t("அறுவடை உதவி குரல் உதவியாளர்", "Aruvadai Udhavi voice assistant")}
          className={cn(
            "grid size-16 place-items-center rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-raised)] transition-transform hover:scale-105",
            listening && "animate-pulse",
          )}
        >
          <Mic className="size-7" />
        </button>
      </div>
    </>
  );
}
