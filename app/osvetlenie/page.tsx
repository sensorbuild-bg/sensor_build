"use client";

import { lightingProducts } from "@/lib/lightingProducts";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";

type Category =
  | "interior"
  | "exterior"
  | "industrial"
  | "emergency"
  | "commonAreas";

type Subcategory =
  | "interiorWall"
  | "interiorCeiling"
  | "interiorDecorative"
  | "downlights"
  | "panels"
  | "track"
  | "chandeliers"
  | "spots"
  | "exteriorWall"
  | "exteriorCeiling"
  | "garden"
  | "exteriorLedStrips"
  | "commonCeiling"
  | "commonWall";

type SocketType = "GU10" | "E27" | "E14" | "G13" | "Integrated LED";
type Product = {
  id: string;
  img: string;

  name: { bg: string; en: string };
  desc: { bg: string; en: string };

  priceEur: number;
  priceOnRequest?: boolean;
  unit?: { bg: string; en: string };

  category: Category;
  subcategory?: Subcategory;

  flickerFree?: boolean;
  ra90?: boolean;
  ip?: string;
  dimmable?: boolean;
  sensor?: boolean;

  voltage?: string;
  socket?: SocketType;
  powerW?: number;
  cct?: string;
};

const heroImages = [
  "/images/lighting/hero-1.jpg",
  "/images/lighting/hero-2.jpg",
  "/images/lighting/hero-3.jpg",
];

function parseIp(ip?: string): number | null {
  if (!ip) return null;
  const m = ip.match(/\d+/);
  return m ? Number(m[0]) : null;
}

function Badge({
  children,
  lang,
}: {
  children: React.ReactNode;
  lang: "bg" | "en";
}) {
  const cls =
    lang === "bg"
      ? "border-[#2d6b35] text-[#7dff94] bg-transparent"
      : "border-[#2d6b35] text-[#2d6b35] bg-transparent";

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${cls}`}
    >
      {children}
    </span>
  );
}

function TogglePill({
  checked,
  onChange,
  label,
  lang,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  lang: "bg" | "en";
}) {
  const base =
    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition";

  const onCls =
    lang === "bg"
      ? "border-[#2d6b35] text-[#7dff94] bg-[#0f1426]"
      : "border-[#2d6b35] text-[#2d6b35] bg-white";

  const offCls =
    lang === "bg"
      ? "border-[#2d6b35] text-white bg-transparent hover:bg-white/5"
      : "border-[#2d6b35] text-black bg-white hover:bg-gray-50";

  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      aria-pressed={checked}
      className={`${base} ${checked ? onCls : offCls}`}
    >
      <span
        className={`h-4 w-4 rounded-sm border ${
          checked
            ? "border-[#2d6b35] bg-[#2d6b35]"
            : lang === "bg"
              ? "border-white/40 bg-transparent"
              : "border-gray-300 bg-transparent"
        }`}
      />
      {label}
    </button>
  );
}

function CardShell({
  children,
  lang,
}: {
  children: React.ReactNode;
  lang: "bg" | "en";
}) {
  const cls =
    lang === "bg"
      ? "border-2 border-[#2d6b35] bg-transparent"
      : "border border-[#2d6b35] bg-white";

  return <div className={`rounded-2xl p-4 ${cls}`}>{children}</div>;
}

export default function LightingPage() {
  const router = useRouter();
  const { lang } = useLanguage();
  const _t = translations[lang];

  const content =
    lang === "bg"
      ? {
          kicker: "SENSOR BUILD • ОСВЕТЛЕНИЕ",
          h1: "Монтаж на осветителни тела в София",
          lead:
            "Монтираме осветителни тела, закупени от вас, или доставяме и монтираме модели Vivalux. От единичен полилей до цялостно осветление на жилища, офиси и общи части в София и региона.",
          sectionTitle: "Каталог осветители",
          note:
            "Посочените цени включват осветителното тяло, доставка и стандартен монтаж.",
          cta: "Запитване",

          heroCta1: "Разгледай каталога",
          heroCta2: "Заяви монтаж",

          whyTitle: "Защо Flicker-Free и Ra≥90?",
          whyFlickerTitle: "Без трептене (Flicker-Free)",
          whyFlickerText:
            "Невидимото трептене може да натоварва зрението при продължителен престой. Подбираме модели със стабилен светлинен поток за по-комфортна среда.",
          whyRaTitle: "Ra ≥ 90 (висок CRI)",
          whyRaText:
            "Високият цветопредавателен индекс прави цветовете по-естествени и пространството по-приятно. Това е ключово за интериори с висок естетически стандарт.",

          onlyFlicker: "Само Flicker-Free",
          onlyRa: "Само Ra≥90",
          onlyIp: "Само с IP защита",
          onlyDimmable: "Само димируеми",
          onlySensor: "Само със сензор",

          socketLabel: "Цокъл",
          socketAll: "Всички",
          voltageLabel: "Волтаж",
          voltageAll: "Всички",
          ipLabel: "IP защита",
          ipAll: "Всички",
          ipFrom: "Минимум",

          dimLabel: "Димируемо",
          sensorLabel: "Сензор",
          priceFrom: "Цена от",
          priceSub: "с включени доставка и монтаж",

          categories: {
            interior: "Интериорно осветление",
            exterior: "Външно осветление",
            industrial: "Индустриално осветление",
            emergency: "Аварийно осветление",
            commonAreas: "Осветление за стълбища и общи части",
          } as Record<Category, string>,

          subs: {
            interiorWall: "Аплици",
            interiorCeiling: "Плафониери",
            interiorDecorative: "Декоративно осветление",
            downlights: "LED луни",
            panels: "LED панели",
            track: "Релсови системи",
            chandeliers: "LED полилеи",
            spots: "Спотове",
            exteriorWall: "Фасадни аплици",
            exteriorCeiling: "Външни плафониери",
            garden: "Градинско осветление",
            exteriorLedStrips: "LED ленти",
            commonCeiling: "Тела за общи части (таван)",
            commonWall: "Тела за общи части (стена)",
            industrial: "Индустриални осветители",
            emergency: "Аварийни осветители",
          } as Record<Subcategory, string>,

          rootTitle: "Осветителни тела",

          metaTitle: "Монтаж на осветителни тела в София | Sensor Build",
          metaDesc:
            "Монтаж на полилеи, плафони, аплици, LED луни и осветление в София. Монтаж на ваши тела или доставка и монтаж на Vivalux.",
        }
      : {
          kicker: "SENSOR BUILD • LIGHTING",
          h1: "Lighting installation in Sofia",
          lead:
            "We install fixtures you already own or supply and install Vivalux lighting, from a single chandelier to lighting for homes, offices and common areas in Sofia and nearby towns.",
          sectionTitle: "Lighting catalog",
          note:
            "Prices include the fixture, delivery and standard installation.",
          cta: "Request",

          heroCta1: "View catalog",
          heroCta2: "Request installation",

          whyTitle: "Why Flicker-Free and Ra≥90?",
          whyFlickerTitle: "Flicker-Free",
          whyFlickerText:
            "Invisible flicker can increase eye strain over time. We select models with a stable light output for better visual comfort.",
          whyRaTitle: "Ra ≥ 90 (High CRI)",
          whyRaText:
            "High CRI delivers more natural colors and a better perception of materials and finishes — ideal for premium interiors.",

          onlyFlicker: "Flicker-Free only",
          onlyRa: "Ra≥90 only",
          onlyIp: "IP rated only",
          onlyDimmable: "Dimmable only",
          onlySensor: "With sensor only",

          socketLabel: "Socket",
          socketAll: "All",
          voltageLabel: "Voltage",
          voltageAll: "All",
          ipLabel: "IP rating",
          ipAll: "All",
          ipFrom: "Minimum",

          dimLabel: "Dimmable",
          sensorLabel: "Sensor",
          priceFrom: "Price from",
          priceSub: "delivery & installation included",

          categories: {
            interior: "Interior lighting",
            exterior: "Outdoor lighting",
            industrial: "Industrial lighting",
            emergency: "Emergency lighting",
            commonAreas: "Staircase & common area lighting",
          } as Record<Category, string>,

          subs: {
            interiorWall: "Wall lights",
            interiorCeiling: "Ceiling lights",
            interiorDecorative: "Decorative lighting",
            downlights: "LED downlights",
            panels: "LED panels",
            track: "Track systems",
            chandeliers: "LED chandeliers",
            spots: "Spots",
            exteriorWall: "Outdoor wall lights",
            exteriorCeiling: "Outdoor ceiling lights",
            garden: "Garden lighting",
            exteriorLedStrips: "LED strips",
            commonCeiling: "Common ceiling lights",
            commonWall: "Common wall lights",
            industrial: "Industrial fixtures",
            emergency: "Emergency fixtures",
          } as Record<Subcategory, string>,

          rootTitle: "Fixtures",

          metaTitle: "Lighting installation in Sofia | Sensor Build",
          metaDesc:
            "Installation of chandeliers, ceiling lights, wall lights and LED lighting in Sofia. Your fixtures or Vivalux supply and installation.",
        };

  useEffect(() => {
    document.title = content.metaTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", content.metaDesc);
  }, [content.metaTitle, content.metaDesc]);

  const [heroIndex, setHeroIndex] = useState(0);

  const [onlyFlicker, setOnlyFlicker] = useState(false);
  const [onlyRa, setOnlyRa] = useState(false);
  const [onlyIp, setOnlyIp] = useState(false);
  const [onlyDimmable, setOnlyDimmable] = useState(false);
  const [onlySensor, setOnlySensor] = useState(false);

  const [socketFilter, setSocketFilter] = useState<SocketType | "all">("all");
  const [voltageFilter, setVoltageFilter] = useState<string | "all">("all");
  const [ipMin, setIpMin] = useState<number | "all">("all");

  const importedProducts: Product[] = useMemo(() => {
    return lightingProducts.map((p: any) => {
      const isChandelier = p.type === "chandelier";

     const socket: SocketType =
  p.socket === "GU10" ||
  p.socket === "E27" ||
  p.socket === "E14" ||
  p.socket === "G13"
    ? p.socket
    : "Integrated LED";

      const cctStr = Array.isArray(p.cct)
        ? `CCT ${p.cct.join(" / ")}`
        : typeof p.cct === "string"
          ? p.cct
          : "";

      const mappedCategory: Category =
        p.category === "common-areas"
          ? "commonAreas"
          : (p.category as Category) ?? "interior";

      let mappedSub: Subcategory | undefined =
        p.subcategory as Subcategory | undefined;

      if (!mappedSub) {
        if (mappedCategory === "interior") {
          mappedSub = isChandelier ? "chandeliers" : "interiorCeiling";
        } else if (mappedCategory === "exterior") {
          mappedSub = "exteriorCeiling";
        } else if (mappedCategory === "commonAreas") {
          mappedSub = "commonCeiling";
        } else {
          mappedSub = undefined;
        }
      }

      return {
        id: String(p.id),
        img: String(p.image ?? ""),

        name: {
          bg: String(p.name ?? ""),
          en: String(p.nameEn ?? p.name ?? ""),
        },

        desc: {
          bg: String(p.marketingText ?? ""),
          en: String(p.marketingTextEn ?? p.marketingText ?? ""),
        },

        priceEur: Number(p.price ?? 0),
        priceOnRequest: Boolean(p.priceOnRequest || p.price == null),
        unit: p.unit,

        category: mappedCategory,
        subcategory: mappedSub,

        flickerFree: Boolean(p.flickerFree),
        ra90: p.cri === "≥90",
        ip: p.ip,
        dimmable: Boolean(p.dimmable),
        sensor: Boolean(p.motionSensor),

        voltage: p.voltage,
        socket,
        powerW: typeof p.power === "number" ? p.power : undefined,
        cct: cctStr,
      };
    });
  }, []);

  const products: Product[] = importedProducts;

  useEffect(() => {
    const id = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (onlyFlicker && !p.flickerFree) return false;
      if (onlyRa && !p.ra90) return false;
      if (onlyDimmable && !p.dimmable) return false;
      if (onlySensor && !p.sensor) return false;

      if (socketFilter !== "all" && p.socket !== socketFilter) return false;

      if (voltageFilter !== "all") {
        const v = p.voltage ?? "";

        if (voltageFilter === "220V") {
          if (v !== "220V" && v !== "230V") return false;
        } else {
          if (v !== voltageFilter) return false;
        }
      }

      const ipVal = parseIp(p.ip);
      if (onlyIp && ipVal === null) return false;

      if (ipMin !== "all") {
        if (ipVal === null) return false;
        if (ipVal < ipMin) return false;
      }

      return true;
    });
  }, [
    products,
    onlyFlicker,
    onlyRa,
    onlyIp,
    onlyDimmable,
    onlySensor,
    socketFilter,
    voltageFilter,
    ipMin,
  ]);

  const tree = useMemo(() => {
    const out: Record<Category, Record<string, Product[]>> = {
      interior: {},
      exterior: {},
      industrial: {},
      emergency: {},
      commonAreas: {},
    };

    for (const p of filtered) {
      const sub = p.subcategory ?? "__root__";
      if (!out[p.category][sub]) out[p.category][sub] = [];
      out[p.category][sub].push(p);
    }
    return out;
  }, [filtered]);

  const goContacts = (_p: Product) => {
    router.push("/contacts");
  };

  const pageBg =
    lang === "bg" ? "bg-[#13182C] text-white" : "bg-white text-black";
  const mutedText = lang === "bg" ? "opacity-70" : "text-gray-700";
  const greenBorder =
    lang === "bg" ? "border-2 border-[#2d6b35]" : "border border-[#2d6b35]";

  return (
 <main className={`min-h-screen ${pageBg} pt-[110px] md:pt-[120px]`}>
  <section className="mx-auto max-w-7xl px-4 py-10">
<div className={`relative overflow-hidden rounded-3xl ${greenBorder}`}>
  <div className="relative h-[42vh] min-h-[360px] sm:h-[46vh] sm:min-h-[420px] md:h-[52vh] md:min-h-[500px] lg:h-[58vh] lg:min-h-[560px]">
    <Image
      src={heroImages[heroIndex]}
      alt={content.h1}
      fill
      className="object-cover"
      priority
      sizes="100vw"
    />

    <div
      className={`absolute inset-0 ${
        lang === "bg" ? "bg-black/55" : "bg-black/25"
      }`}
    />

    <div className="absolute inset-0 flex items-end p-5 sm:p-6 md:p-10 lg:p-14">
      <div className="max-w-4xl">
        <p
          className={`text-sm ${
            lang === "bg" ? "opacity-80 text-white" : "text-white/90"
          }`}
        >
          {content.kicker}
        </p>

        <h1 className="mt-3 max-w-[900px] text-2xl font-semibold leading-tight text-white sm:text-3xl md:text-4xl lg:text-6xl">
          {content.h1}
        </h1>

        <p className="mt-3 max-w-3xl text-sm leading-6 text-white/85 sm:mt-4 sm:text-base md:text-lg md:leading-8">
          {content.lead}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#catalog"
            className="inline-flex items-center justify-center rounded-xl border-2 border-[#2d6b35] px-5 py-3 text-sm font-semibold text-[#7dff94] hover:border-[#4da855] hover:text-[#4da855]"
          >
            {content.heroCta1}
          </a>

          <Link
            href="/contacts"
            className={`inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold ${
              lang === "bg"
                ? "bg-[#2d6b35] text-white hover:bg-[#4da855]"
                : "border border-white text-white hover:bg-white/10"
            }`}
          >
            {content.heroCta2}
          </Link>
        </div>

        <div className="mt-6 flex gap-2">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIndex(i)}
              className={`h-2.5 w-10 rounded-full border ${
                i === heroIndex
                  ? "border-[#2d6b35] bg-[#2d6b35]"
                  : "border-white/30 bg-white/10 hover:bg-white/15"
              }`}
              aria-label={`Hero ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  </div>
</div>
        <section id="installation" className="mt-10 scroll-mt-32">
          <h2 className="text-2xl font-semibold md:text-3xl">{lang === "bg" ? "Изберете как да ви помогнем" : "Choose how we can help"}</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {[
              { title: lang === "bg" ? "Само монтаж" : "Installation only", body: lang === "bg" ? "Вече имате осветителни тела? Монтираме полилеи, плафони, аплици, LED луни, спотове и други тела независимо от марката. Цената се уточнява според броя, вида и условията на монтаж." : "Already have fixtures? We install chandeliers, ceiling lights, wall lights, downlights and spots regardless of brand. Pricing depends on quantity, type and site conditions.", href: "/contacts", cta: lang === "bg" ? "Поискай оферта за монтаж" : "Request installation quote" },
              { title: lang === "bg" ? "Доставка и монтаж" : "Supply and installation", body: lang === "bg" ? "Изберете осветление Vivalux от каталога по-долу. Посочените цени включват тялото, доставка и стандартен монтаж." : "Choose Vivalux fixtures from the catalog below. Listed prices include the fixture, delivery and standard installation.", href: "#catalog", cta: lang === "bg" ? "Разгледай осветителните тела" : "Browse fixtures" },
            ].map((item) => (
              <article key={item.href} className={`rounded-2xl p-6 ${greenBorder}`}>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className={`mt-3 leading-relaxed ${mutedText}`}>{item.body}</p>
                <Link href={item.href} className="mt-5 inline-flex rounded-xl bg-[#2d6b35] px-5 py-3 font-semibold text-white hover:bg-[#388644]">{item.cta}</Link>
              </article>
            ))}
          </div>
          <h2 className="mt-10 text-2xl font-semibold">{lang === "bg" ? "Какво монтираме" : "What we install"}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(lang === "bg" ? ["Полилеи и плафониери", "Аплици и стенни осветители", "LED луни и спотове", "LED ленти и декоративно осветление", "Релсови системи и LED панели", "Фасадно и градинско осветление"] : ["Chandeliers and ceiling lights", "Wall lights", "LED downlights and spots", "LED strips and decorative lighting", "Track systems and LED panels", "Facade and garden lighting"]).map((item) => (
              <div key={item} className={`rounded-xl p-4 ${greenBorder}`}>{item}</div>
            ))}
          </div>
          <section id="installation-prices" className="mt-10 scroll-mt-32" aria-labelledby="installation-prices-title">
            <h2 id="installation-prices-title" className="text-2xl font-semibold md:text-3xl">{lang === "bg" ? "Ценоразпис за монтаж на осветителни тела" : "Lighting installation prices"}</h2>
            <p className={`mt-3 ${mutedText}`}>{lang === "bg" ? "Ориентировъчни цени за труд при самостоятелен монтаж, без стойността на осветителните тела." : "Indicative labour prices for installation only, excluding the cost of fixtures."}</p>
            <div className={`mt-5 overflow-hidden rounded-2xl ${greenBorder}`}>
              <table className="w-full text-left text-sm sm:text-base">
                <thead className={lang === "bg" ? "bg-white/5" : "bg-gray-50"}>
                  <tr><th scope="col" className="px-4 py-4 sm:px-6">{lang === "bg" ? "Вид монтаж" : "Installation type"}</th><th scope="col" className="px-4 py-4 text-right sm:px-6">{lang === "bg" ? "Цена за труд" : "Labour price"}</th></tr>
                </thead>
                <tbody>
                  {[
                    ["LED луничка", "LED downlight", 10],
                    ["Единичен спот", "Single spotlight", 15],
                    ["Аплик", "Wall light", 20],
                    ["Стандартна плафониера", "Standard ceiling light", 25],
                    ["Стандартен полилей", "Standard chandelier", 30],
                    ["Декоративен полилей", "Decorative chandelier", 40],
                    ["Сложно осветително тяло", "Complex lighting fixture", 50],
                    ["LED лента", "LED strip", 8],
                    ["Релсово осветление", "Track lighting", null],
                    ["Цялостно осветление на жилище", "Whole-home lighting", null],
                  ].map(([bg, en, price], i) => (
                    <tr key={String(bg)} className={lang === "bg" ? "border-t border-white/10" : "border-t border-gray-200"}>
                      <td className="px-4 py-3 sm:px-6">{lang === "bg" ? bg : en}</td>
                      <td className="px-4 py-3 text-right font-semibold sm:px-6">{price === null ? (lang === "bg" ? "По оферта" : "On request") : `${lang === "bg" ? "от" : "from"} ${price} €/${i === 7 ? (lang === "bg" ? "л.м." : "m") : (lang === "bg" ? "бр." : "pc")}`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className={`mt-5 rounded-2xl p-6 ${greenBorder}`}>
              <h3 className="text-xl font-semibold">{lang === "bg" ? "Условия за монтаж" : "Installation terms"}</h3>
              <p className="mt-3 font-semibold">{lang === "bg" ? "При единични и малки монтажни дейности се начислява такса за посещение в размер на 30 €." : "A €30 call-out fee applies to single-fixture and small installation jobs."}</p>
              <p className="mt-3">{lang === "bg" ? "При монтаж на по-голям брой осветителни тела в рамките на едно посещение не се начислява допълнителна такса за посещение." : "For installations involving a larger number of fixtures during one visit, no additional call-out fee applies."}</p>
              <p className={`mt-3 ${mutedText}`}>{lang === "bg" ? "Крайната цена се определя индивидуално според броя и вида на осветителните тела, сложността на монтажа и условията на обекта. За продуктите от нашия каталог обявените пакетни цени включват доставка и стандартен монтаж." : "The final price depends on the number and type of fixtures, installation complexity and site conditions. Our catalogue package prices include delivery and standard installation."}</p>
            </div>
          </section>
          <div className={`mt-8 rounded-2xl p-6 ${greenBorder}`}>
            <h2 className="text-xl font-semibold">{lang === "bg" ? "Как да получите цена за монтаж?" : "How to get an installation quote"}</h2>
            <p className={`mt-3 ${mutedText}`}>{lang === "bg" ? "Изпратете ни снимка или модел на осветителното тяло, броя на телата, адреса на обекта и информация за наличните електрически изводи. При необходимост от нови изводи, окабеляване или нестандартно закрепване ще уточним отделна оферта." : "Send us a photo or model of the fixture, quantity, site address and information about existing electrical outlets. New wiring, outlets or non-standard mounting are quoted separately."}</p>
            <Link href="/contacts" className="mt-5 inline-flex rounded-xl bg-[#2d6b35] px-5 py-3 font-semibold text-white hover:bg-[#388644]">{lang === "bg" ? "Свържи се с нас" : "Contact us"}</Link>
          </div>
          <h2 className="mt-10 text-2xl font-semibold">{lang === "bg" ? "Често задавани въпроси" : "Frequently asked questions"}</h2>
          <div className="mt-4 space-y-3">
            {(lang === "bg" ? [
              ["Монтирате ли осветление, купено от друг магазин?", "Да. Можете да заявите само монтаж, без да купувате осветително тяло от нас."],
              ["Какво включват цените в каталога?", "Осветителното тяло, доставката и стандартния монтаж. Допълнителните електромонтажни работи се уточняват отделно."],
              ["Може ли да заявя монтаж само на едно тяло?", "Да. Изпратете ни модела и адреса, за да уточним цена и възможен час за посещение."]
            ] : [
              ["Can you install fixtures purchased elsewhere?", "Yes. You can request installation only."],
              ["What do catalog prices include?", "The fixture, delivery and standard installation. Additional electrical work is quoted separately."],
              ["Can I request installation of one fixture?", "Yes. Send the model and address so we can confirm pricing and availability."]
            ]).map(([q,a]) => (
              <details key={q} className={`rounded-xl p-4 ${greenBorder}`}><summary className="cursor-pointer font-semibold">{q}</summary><p className={`mt-3 ${mutedText}`}>{a}</p></details>
            ))}
          </div>
        </section>

        <div className="mt-10">
          <h2 className="text-xl font-semibold">{content.whyTitle}</h2>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            <CardShell lang={lang}>
              <h3 className="text-base font-semibold">
                {content.whyFlickerTitle}
              </h3>
              <p className={`mt-2 text-sm ${mutedText}`}>
                {content.whyFlickerText}
              </p>
            </CardShell>

            <CardShell lang={lang}>
              <h3 className="text-base font-semibold">{content.whyRaTitle}</h3>
              <p className={`mt-2 text-sm ${mutedText}`}>{content.whyRaText}</p>
            </CardShell>
          </div>
        </div>

        <section id="catalog" className="mt-12">
          <h2 className="text-xl font-semibold">{content.sectionTitle}</h2>
          <p className={`mt-2 ${mutedText}`}>{content.note}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <TogglePill
              checked={onlyFlicker}
              onChange={setOnlyFlicker}
              label={content.onlyFlicker}
              lang={lang}
            />
            <TogglePill
              checked={onlyRa}
              onChange={setOnlyRa}
              label={content.onlyRa}
              lang={lang}
            />
            <TogglePill
              checked={onlyIp}
              onChange={setOnlyIp}
              label={content.onlyIp}
              lang={lang}
            />
            <TogglePill
              checked={onlyDimmable}
              onChange={setOnlyDimmable}
              label={content.onlyDimmable}
              lang={lang}
            />
            <TogglePill
              checked={onlySensor}
              onChange={setOnlySensor}
              label={content.onlySensor}
              lang={lang}
            />
          </div>
<div className="mt-4 grid gap-3 md:flex md:flex-wrap md:items-center">
  <div className="grid grid-cols-[110px_minmax(0,1fr)] items-center gap-3 md:flex md:items-center">
    <span
      className={`text-sm font-semibold ${
        lang === "bg" ? "text-white/80" : "text-gray-700"
      }`}
    >
      {content.socketLabel}:
    </span>

    <select
      value={socketFilter}
      onChange={(e) =>
        setSocketFilter(e.target.value as SocketType | "all")
      }
      className={`w-full rounded-xl px-4 py-2 text-sm font-semibold outline-none md:w-auto ${greenBorder} ${
        lang === "bg" ? "bg-[#0f1426] text-white" : "bg-white text-black"
      }`}
    >
      <option value="all">{content.socketAll}</option>
      <option value="GU10">GU10</option>
      <option value="E27">E27</option>
      <option value="E14">E14</option>
      <option value="G13">G13</option>
      <option value="Integrated LED">Integrated LED</option>
    </select>
  </div>

  <div className="grid grid-cols-[110px_minmax(0,1fr)] items-center gap-3 md:flex md:items-center">
    <span
      className={`text-sm font-semibold ${
        lang === "bg" ? "text-white/80" : "text-gray-700"
      }`}
    >
      {content.voltageLabel}:
    </span>

    <select
      value={voltageFilter}
      onChange={(e) =>
        setVoltageFilter(e.target.value === "all" ? "all" : e.target.value)
      }
      className={`w-full rounded-xl px-4 py-2 text-sm font-semibold outline-none md:w-auto ${greenBorder} ${
        lang === "bg" ? "bg-[#0f1426] text-white" : "bg-white text-black"
      }`}
    >
      <option value="all">{content.voltageAll}</option>
      <option value="12VDC">12VDC</option>
      <option value="24VDC">24VDC</option>
      <option value="220V">220V</option>
      <option value="110–240V">110–240V</option>
    </select>
  </div>

  <div className="grid grid-cols-[110px_minmax(0,1fr)] items-center gap-3 md:flex md:items-center">
    <span
      className={`text-sm font-semibold ${
        lang === "bg" ? "text-white/80" : "text-gray-700"
      }`}
    >
      {content.ipLabel} ({content.ipFrom}):
    </span>

    <select
      value={ipMin}
      onChange={(e) =>
        setIpMin(e.target.value === "all" ? "all" : Number(e.target.value))
      }
      className={`w-full rounded-xl px-4 py-2 text-sm font-semibold outline-none md:w-auto ${greenBorder} ${
        lang === "bg" ? "bg-[#0f1426] text-white" : "bg-white text-black"
      }`}
    >
      <option value="all">{content.ipAll}</option>
      <option value="20">IP20+</option>
      <option value="44">IP44+</option>
      <option value="54">IP54+</option>
      <option value="55">IP55+</option>
      <option value="65">IP65+</option>
      <option value="67">IP67+</option>
    </select>
  </div>
</div>


          <div className="mt-8 space-y-4">
            {(Object.keys(content.categories) as Category[]).map((cat) => {
              const catObj = tree[cat];
              const hasAny = Object.keys(catObj).some(
                (k) => (catObj[k]?.length ?? 0) > 0
              );
              if (!hasAny) return null;

              const subsToRender = Object.keys(catObj).filter(
                (k) => (catObj[k]?.length ?? 0) > 0
              );

              return (
                <details key={cat} className={`rounded-2xl p-4 ${greenBorder}`}>
                  <summary className="cursor-pointer select-none text-base font-semibold">
                    {content.categories[cat]}
                  </summary>

                  <div className="mt-5 space-y-4">
                    {subsToRender.map((subKey) => {
                      const title =
                        subKey === "__root__"
                          ? content.rootTitle
                          : (content.subs as any)[subKey] ?? subKey;

                      return (
                        <details
                          key={subKey}
                          className={`rounded-2xl p-4 ${greenBorder}`}
                        >
                          <summary className="cursor-pointer select-none text-sm font-semibold">
                            {title}
                          </summary>

                          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {catObj[subKey]!.map((p) => {
                              const name = lang === "bg" ? p.name.bg : p.name.en;
                              const desc = lang === "bg" ? p.desc.bg : p.desc.en;

                              const voltageBadge =
                                p.voltage === "230V" ? "220V" : p.voltage;

                              return (
                                <article
                                  key={p.id}
                                  className={`rounded-2xl p-4 ${greenBorder}`}
                                >
                                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-white p-3">
                                    <Image
                                      src={p.img}
                                      alt={name}
                                      fill
                                      className="object-contain"
                                      sizes="(max-width: 1024px) 50vw, 25vw"
                                    />
                                  </div>

                                  <div className="mt-3 flex flex-wrap gap-2">
                                    {p.flickerFree && (
                                      <Badge lang={lang}>Flicker-Free</Badge>
                                    )}
                                    {p.ra90 && <Badge lang={lang}>Ra≥90</Badge>}
                                    {p.ip && <Badge lang={lang}>{p.ip}</Badge>}
                                    {p.dimmable && (
                                      <Badge lang={lang}>{content.dimLabel}</Badge>
                                    )}
                                    {p.sensor && (
                                      <Badge lang={lang}>{content.sensorLabel}</Badge>
                                    )}
                                    {p.socket && <Badge lang={lang}>{p.socket}</Badge>}
                                    {voltageBadge && (
                                      <Badge lang={lang}>{voltageBadge}</Badge>
                                    )}
                                  </div>

                                  <h3 className="mt-3 text-base font-semibold">
                                    {name}
                                  </h3>

                                  {desc ? (
                                    <p className={`mt-2 text-sm ${mutedText}`}>
                                      {desc}
                                    </p>
                                  ) : null}

                                  <div className={`mt-4 rounded-xl p-3 ${greenBorder}`}>
                                    <p className="text-sm font-semibold">
                                      {p.priceOnRequest ? (lang === "bg" ? "По запитване" : "On request") : <>{content.priceFrom}{" "}
                                      {lang === "bg"
                                        ? p.priceEur.toLocaleString("bg-BG")
                                        : p.priceEur.toLocaleString("en-US")}{" "}
                                      € /{" "}
                                      {lang === "bg"
                                        ? p.unit?.bg ?? "бр."
                                        : p.unit?.en ?? "pcs"}</>}
                                    </p>
                                    <p className={`text-xs ${mutedText}`}>
                                      {content.priceSub}
                                    </p>
                                  </div>

                                  <button
                                    onClick={() => goContacts(p)}
                                    className={`mt-4 inline-flex w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold ${
                                      lang === "bg"
                                        ? "border-2 border-[#2d6b35] hover:text-[#4da855] hover:border-[#4da855]"
                                        : "border border-[#2d6b35] text-black hover:bg-[#2d6b35] hover:text-white"
                                    }`}
                                  >
                                    {content.cta}
                                  </button>
                                </article>
                              );
                            })}
                          </div>
                        </details>
                      );
                    })}
                  </div>
                </details>
              );
            })}
          </div>
        </section>
      </section>
    </main>
  );
}
