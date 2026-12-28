"use client";

import { lightingProducts } from "@/lib/lightingProducts";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { business } from "@/lib/business";
import { trackEvent } from "@/lib/analytics";
import { ArrowDown, ChevronDown, Mail, Phone, SlidersHorizontal } from "lucide-react";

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
  | "commonWall"
  | "industrial"
  | "emergency";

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

export default function LightingPage() {
  const { lang } = useLanguage();

  const content =
    lang === "bg"
      ? {
          kicker: "SENSOR BUILD • ОСВЕТЛЕНИЕ",
          h1: "Монтаж на осветителни тела в София",
          lead:
            "Монтаж на ваши осветителни тела или доставка и монтаж на Vivalux. София и региона.",
          sectionTitle: "Осветители Vivalux с доставка и монтаж",
          note:
            "Посочените цени включват осветителното тяло, доставка и стандартен монтаж.",
          cta: "Запитване за монтаж",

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
            downlights: "LED лунички",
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
            "Installation of your fixtures or Vivalux supply and installation. Sofia and surrounding areas.",
          sectionTitle: "Vivalux lighting with supply & installation",
          note:
            "Prices include the fixture, delivery and standard installation.",
          cta: "Request installation",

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

  const [onlyFlicker, setOnlyFlicker] = useState(false);
  const [onlyRa, setOnlyRa] = useState(false);
  const [onlyIp, setOnlyIp] = useState(false);
  const [onlyDimmable, setOnlyDimmable] = useState(false);
  const [onlySensor, setOnlySensor] = useState(false);

  const [socketFilter, setSocketFilter] = useState<SocketType | "all">("all");
  const [voltageFilter, setVoltageFilter] = useState<string | "all">("all");
  const [ipMin, setIpMin] = useState<number | "all">("all");

  const importedProducts: Product[] = useMemo(() => {
    return lightingProducts.map((p) => {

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
        p.category;

      let mappedSub: Subcategory | undefined =
        p.subcategory as Subcategory | undefined;

      if (!mappedSub) {
        if (mappedCategory === "interior") {
          mappedSub = "interiorCeiling";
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


  const [expandedCategory, setExpandedCategory] = useState<Category | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const isBg = lang === "bg";
  const activeFilters = [onlyFlicker, onlyRa, onlyIp, onlyDimmable, onlySensor, socketFilter !== "all", voltageFilter !== "all", ipMin !== "all"].filter(Boolean).length;
  const categoryOrder: Category[] = ["interior", "exterior", "commonAreas", "industrial", "emergency"];
  const grouped = categoryOrder.map(category => {
    const matches = filtered.filter(p => p.category === category);
    const subgroups = new Map<string, Product[]>();
    for (const product of matches) {
      const key = product.subcategory ?? "__root__";
      const items = subgroups.get(key) ?? [];
      items.push(product);
      subgroups.set(key, items);
    }
    return { category, matches, subgroups: Array.from(subgroups.entries()) };
  }).filter(group => group.matches.length > 0);
  const resetFilters = () => {
    setOnlyFlicker(false); setOnlyRa(false); setOnlyIp(false); setOnlyDimmable(false); setOnlySensor(false);
    setSocketFilter("all"); setVoltageFilter("all"); setIpMin("all");
  };
  const pageBg = isBg ? "bg-[#13182C] text-white" : "bg-white text-black";
  const mutedText = isBg ? "text-white/75" : "text-gray-600";
  const greenBorder = isBg ? "border border-[#2d6b35]" : "border border-[#2d6b35]";
  const cardBorder = isBg ? "border-white/10 bg-[#1a2342]" : "border-gray-200 bg-white";
  const quoteHref = (p: Product) => {
    const subject = isBg ? "Запитване за доставка и монтаж на осветление" : "Lighting supply and installation enquiry";
    const body = isBg ? `Здравейте, интересувам се от доставка и монтаж на:\n${p.name.bg}\n\nБрой тела:\nРайон в София:\nТелефон за контакт:\n` : `Hello, I am interested in supply and installation of:\n${p.name.en}\n\nQuantity:\nArea in Sofia:\nContact phone:\n`;
    return `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <div className={`min-h-screen ${pageBg} pt-[110px] md:pt-[120px]`}>
      <section className="mx-auto max-w-7xl px-4 py-5 sm:py-8">
        <div className="relative isolate overflow-hidden rounded-3xl bg-[#111828]">
          <Image src="/images/lighting/hero-1.jpg" alt={isBg ? "Интериорно осветление с монтирани осветителни тела" : "Installed interior lighting fixtures"} fill priority sizes="(max-width: 1280px) 100vw, 1280px" className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/35" />
          <div className="relative max-w-3xl px-5 py-7 text-white sm:px-9 sm:py-10">
            <h1 className="text-2xl font-semibold leading-tight sm:text-4xl md:text-5xl">{content.h1}</h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">{content.lead}</p>
            <div className="mt-5 flex flex-wrap items-center gap-2 sm:gap-3">
              <a href={`tel:${business.phoneE164}`} onClick={() => trackEvent("contact_phone_click", { source: "lighting_hero" })} className="inline-flex items-center gap-2 rounded-xl bg-[#2d6b35] px-4 py-3 text-sm font-semibold text-white hover:bg-[#388644]"><Phone size={17} />{isBg ? "Заяви монтаж" : "Request installation"}</a>
              <a href="#installation-prices" className="rounded-xl border border-white/60 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10">{isBg ? "Цени за монтаж" : "Installation prices"}</a>
              <a href="#catalog" className="inline-flex items-center gap-1 px-2 py-2 text-sm font-semibold text-white underline underline-offset-4"><ArrowDown size={16} />{isBg ? "Виж осветителите" : "Browse fixtures"}</a>
            </div>
          </div>
        </div>

        <section id="catalog" className="mt-7 scroll-mt-28" aria-labelledby="catalog-title">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="catalog-title" className="text-xl font-semibold sm:text-2xl md:text-3xl">{content.sectionTitle}</h2>
              <p className={`mt-1 text-sm ${mutedText}`}>{isBg ? "Изберете осветител с монтаж. Самостоятелна продажба на осветители не предлагаме." : "Choose a fixture for supply and installation. Fixtures are not sold separately."}</p>
            </div>
            <button type="button" aria-expanded={filtersOpen} aria-controls="lighting-filters" onClick={() => setFiltersOpen(v => !v)} className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${filtersOpen ? "border-[#388644] bg-[#2d6b35] text-white" : greenBorder}`}>
              <SlidersHorizontal size={17} />{isBg ? "Филтри" : "Filters"}{activeFilters > 0 && <span className="rounded-full bg-[#2d6b35] px-2 py-0.5 text-xs text-white">{activeFilters}</span>}<ChevronDown size={15} className={filtersOpen ? "rotate-180" : ""} />
            </button>
          </div>
          <div id="lighting-filters" hidden={!filtersOpen} className={`mt-4 rounded-2xl border p-4 ${cardBorder}`}>
          <div className="flex flex-wrap items-center gap-3">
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
    <label htmlFor="lighting-socketFilter"
      className={`text-sm font-semibold ${
        lang === "bg" ? "text-white/80" : "text-gray-700"
      }`}
    >
      {content.socketLabel}:
    </label>

    <select
      id="lighting-socketFilter"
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
    <label htmlFor="lighting-voltageFilter"
      className={`text-sm font-semibold ${
        lang === "bg" ? "text-white/80" : "text-gray-700"
      }`}
    >
      {content.voltageLabel}:
    </label>

    <select
      id="lighting-voltageFilter"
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
    <label htmlFor="lighting-ipMin"
      className={`text-sm font-semibold ${
        lang === "bg" ? "text-white/80" : "text-gray-700"
      }`}
    >
      {content.ipLabel} ({content.ipFrom}):
    </label>

    <select
      id="lighting-ipMin"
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



            <div className="mt-4 flex items-center justify-between gap-2">
              <button type="button" className="text-sm underline underline-offset-4" onClick={resetFilters}>{isBg ? "Изчисти филтрите" : "Clear filters"}</button>
              <button type="button" className="rounded-xl bg-[#2d6b35] px-4 py-2 text-sm font-semibold text-white" onClick={() => { setFiltersOpen(false); }}>{isBg ? "Покажи резултатите" : "Show results"}</button>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <p aria-live="polite" className={`text-sm ${mutedText}`}>{filtered.length} {isBg ? "модела" : "fixtures"} · {isBg ? "Цени с доставка и стандартен монтаж" : "Prices include supply and standard installation"}</p>
            {activeFilters > 0 && !filtersOpen && <button type="button" onClick={resetFilters} className="text-sm underline underline-offset-4">{isBg ? "Изчисти филтрите" : "Clear filters"}</button>}
          </div>
          {grouped.length === 0 ? (
            <div className={`mt-4 rounded-2xl border p-6 text-center ${cardBorder}`}>
              <p>{isBg ? "Няма модели по избраните филтри." : "No fixtures match the selected filters."}</p>
              <button type="button" onClick={resetFilters} className="mt-3 rounded-xl bg-[#2d6b35] px-4 py-2 font-semibold text-white">{isBg ? "Изчисти филтрите" : "Clear filters"}</button>
            </div>
          ) : (
            <div className="mt-3 grid grid-cols-2 items-start gap-3 md:grid-cols-3 lg:grid-cols-5 sm:gap-4">
              {grouped.map(({ category, matches, subgroups }) => {
                const expanded = expandedCategory === category;
                // Prefer a local image for the category cover; leave every product in its original group.
                const cover = matches.find(product => product.img.startsWith("/")) ?? matches[0];
                const title = category === "commonAreas" ? (isBg ? "Стълбища и общи части" : "Staircase & common areas") : content.categories[category];
                const panelId = `lighting-category-${category}`;
                return (
                  <section key={category} aria-labelledby={`${panelId}-title`} className={`min-w-0 overflow-hidden rounded-2xl border ${cardBorder} ${expanded ? "col-span-full" : "h-full"}`}>
                    <h3 id={`${panelId}-title`} className={`px-3 pt-3 font-semibold leading-snug sm:px-4 sm:pt-4 ${expanded ? "text-xl sm:text-2xl" : "min-h-[3.5rem] text-sm sm:text-base"}`}>{title}</h3>
                    <div className={expanded ? "hidden" : "flex flex-col"}>
                      <div className="px-3 pt-2 sm:px-4">
                        <p className={`text-xs ${mutedText}`}>{matches.length} {isBg ? "модела" : "fixtures"}</p>
                      </div>
                      <button type="button" aria-controls={panelId} aria-expanded={false} aria-label={`${isBg ? "Разгледай" : "Browse"} ${title}`} onClick={() => setExpandedCategory(category)} className="mt-3 block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#62b946]">
                        <div className="relative aspect-[4/3] overflow-hidden bg-white">
                          <span className="absolute inset-0 flex items-center justify-center px-2 text-center text-xs text-gray-600">{isBg ? "Снимката временно не е налична" : "Photo temporarily unavailable"}</span>
                          {cover.img && <Image src={cover.img} alt={cover.name[lang]} fill unoptimized={cover.img.startsWith("https://")} className="bg-white object-contain p-2 sm:p-3" sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 20vw" onError={e => { e.currentTarget.style.display = "none"; }} />}
                        </div>
                        <div className="p-3 sm:p-4">
                          <p className={`line-clamp-2 min-h-[2.5rem] text-xs leading-snug ${mutedText}`}>{cover.name[lang]}</p>
                          <p className="mt-1 text-sm font-semibold">{cover.priceOnRequest ? (isBg ? "По запитване" : "On request") : `${content.priceFrom} ${cover.priceEur.toLocaleString(isBg ? "bg-BG" : "en-US")} € / ${cover.unit?.[lang] ?? (isBg ? "бр." : "pc")}`}</p>
                          <span className={`text-[11px] ${mutedText}`}>{content.priceSub}</span>
                          <span className="mt-3 flex min-h-11 items-center justify-center gap-1 rounded-xl bg-[#2d6b35] px-2 py-2 text-center text-xs font-semibold text-white hover:bg-[#388644] sm:text-sm">{isBg ? "Виж всички" : "View all"}<ChevronDown size={16} className="shrink-0" /></span>
                        </div>
                      </button>
                    </div>
                    <div id={panelId} className={expanded ? "px-3 pb-4 sm:px-4" : "hidden"}>
                      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                        <p className={`text-sm ${mutedText}`}>{matches.length} {isBg ? "модела" : "fixtures"}</p>
                        <button type="button" aria-controls={panelId} aria-expanded={true} onClick={() => setExpandedCategory(null)} className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold ${greenBorder}`}>{isBg ? "Прибери моделите" : "Collapse fixtures"}<ChevronDown size={16} className="rotate-180" /></button>
                      </div>
                      {subgroups.map(([sub, items]) => (
                        <div key={sub} className="mt-5">
                          {(subgroups.length > 1 || sub !== "__root__") && <h4 className="mb-3 text-base font-semibold sm:text-lg">{sub === "__root__" ? content.rootTitle : content.subs[sub as Subcategory] ?? sub}</h4>}
                          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                            {items.map(p => {
              const name = p.name[lang];
              const desc = p.desc[lang];
              return <article key={p.id} className={`flex min-w-0 flex-col overflow-hidden rounded-2xl border ${cardBorder}`}>
                <div className="relative aspect-[4/3] overflow-hidden bg-white">
                  <span className="absolute inset-0 flex items-center justify-center px-2 text-center text-xs text-gray-600">{isBg ? "Снимката временно не е налична" : "Photo temporarily unavailable"}</span>
                  {p.img && <Image src={p.img} alt={name} fill unoptimized={p.img.startsWith("https://")} className="object-contain bg-white p-2 sm:p-3" sizes="(max-width: 1023px) 50vw, 25vw" onError={e => { e.currentTarget.style.display = "none"; }} />}
                </div>
                <div className="flex flex-1 flex-col p-3 sm:p-4">
                  <h5 className="text-sm font-semibold leading-snug sm:text-base">{name}</h5>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {p.flickerFree && <Badge lang={lang}>Flicker-Free</Badge>}{p.ra90 && <Badge lang={lang}>Ra≥90</Badge>}{p.ip && <Badge lang={lang}>{p.ip}</Badge>}
                  </div>
                  <p className="mt-3 text-base font-semibold sm:text-lg">{p.priceOnRequest ? (isBg ? "По запитване" : "On request") : ` ${content.priceFrom} ${p.priceEur.toLocaleString(isBg ? "bg-BG" : "en-US")} € / ${p.unit?.[lang] ?? (isBg ? "бр." : "pc")}`}</p>
                  <p className={`text-xs ${mutedText}`}>{content.priceSub}</p>
                  <details className="mt-2 mb-3">
                    <summary className="cursor-pointer text-xs font-medium underline underline-offset-4 sm:text-sm">{isBg ? "Описание и характеристики" : "Details & specifications"}</summary>
                    {desc && <p className={`mt-2 text-sm ${mutedText}`}>{desc}</p>}
                    <div className="mt-2 flex flex-wrap gap-1">
                      {p.dimmable && <Badge lang={lang}>{content.dimLabel}</Badge>}{p.sensor && <Badge lang={lang}>{content.sensorLabel}</Badge>}{p.socket && <Badge lang={lang}>{p.socket}</Badge>}{p.voltage && <Badge lang={lang}>{p.voltage}</Badge>}{p.powerW !== undefined && <Badge lang={lang}>{p.powerW} W</Badge>}{p.cct && <Badge lang={lang}>{p.cct}</Badge>}
                    </div>
                  </details>
                  <a href={quoteHref(p)} onClick={() => trackEvent("contact_email_click", { source: "lighting_product", product_id: p.id })} aria-label={`${content.cta} – ${name} (${isBg ? "имейл" : "email"})`} className="mt-auto inline-flex min-h-11 items-center justify-center gap-1 rounded-xl bg-[#2d6b35] px-2 py-2 text-center text-xs font-semibold text-white hover:bg-[#388644] sm:text-sm"><Mail size={15} className="shrink-0" />{content.cta}</a>
                </div>
              </article>;
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          )}
        </section>

        <section className={`mt-9 flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between ${cardBorder}`}>
          <div><h2 className="text-lg font-semibold">{isBg ? "Вече имате осветителни тела?" : "Already have your fixtures?"}</h2><p className={`mt-1 text-sm ${mutedText}`}>{isBg ? "Монтираме и закупени от вас полилеи, плафони, лунички и LED осветление." : "We also install your own chandeliers, ceiling lights, downlights and LED fixtures."}</p></div>
          <Link href="/contacts" onClick={() => trackEvent("lighting_contact_click", { source: "installation_only" })} className="inline-flex shrink-0 justify-center rounded-xl bg-[#2d6b35] px-4 py-3 text-sm font-semibold text-white hover:bg-[#388644]">{isBg ? "Запитване само за монтаж" : "Request installation only"}</Link>
        </section>
          <section id="installation-prices" className="mt-14 scroll-mt-28" aria-labelledby="installation-prices-title">
            <h2 id="installation-prices-title" className="text-2xl font-semibold md:text-3xl">{lang === "bg" ? "Ценоразпис за монтаж на осветителни тела" : "Lighting installation prices"}</h2>
            <p className={`mt-3 ${mutedText}`}>{lang === "bg" ? "Цени за труд с ДДС, без осветителни тела." : "Labour including VAT, excluding fixtures."}</p>
            <div className={`mt-5 overflow-hidden rounded-2xl ${greenBorder}`}>
              <table className="w-full text-left text-sm sm:text-base">
                <thead className={lang === "bg" ? "bg-white/5" : "bg-gray-50"}>
                  <tr><th scope="col" className="px-4 py-4 sm:px-6">{lang === "bg" ? "Вид монтаж" : "Installation type"}</th><th scope="col" className="px-4 py-4 text-right sm:px-6">{lang === "bg" ? "Цена за труд" : "Labour price"}</th></tr>
                </thead>
                <tbody>
                  {[
                    ["LED луничка", "LED downlight", 12],
                    ["Единичен спот", "Single spotlight", 18],
                    ["Аплик", "Wall light", 24],
                    ["Стандартна плафониера", "Standard ceiling light", 30],
                    ["Стандартен полилей", "Standard chandelier", 36],
                    ["Декоративен полилей", "Decorative chandelier", 48],
                    ["Сложно осветително тяло", "Complex lighting fixture", 60],
                    ["LED лента", "LED strip", 10],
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
            
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <Link href="/contacts" onClick={() => trackEvent("lighting_contact_click", { source: "installation_prices" })} className="inline-flex rounded-xl bg-[#2d6b35] px-5 py-3 font-semibold text-white hover:bg-[#388644]">{lang === "bg" ? "Заяви монтаж" : "Request installation"}</Link>
              <a href="#installation-terms" className="text-sm underline underline-offset-4">{lang === "bg" ? "Условия и такса за посещение" : "Terms and call-out fee"}</a>
            </div>
          </section>

        <section className="mt-12">
          <div id="installation-terms" className={`scroll-mt-32 rounded-2xl p-5 ${greenBorder}`}>
              <h3 className="text-xl font-semibold">{lang === "bg" ? "Условия за монтаж" : "Installation terms"}</h3>
              <p className="mt-3 font-semibold">{lang === "bg" ? "Единични и малки монтажи: такса за посещение 30 €." : "A €30 call-out fee applies to single-fixture and small installation jobs."}</p>
              <p className="mt-3">{lang === "bg" ? "При монтаж на повече осветителни тела в едно посещение таксата отпада." : "For installations involving a larger number of fixtures during one visit, no additional call-out fee applies."}</p>
              <p className={`mt-3 ${mutedText}`}>{lang === "bg" ? "Крайната цена зависи от броя, вида и сложността на монтажа. Каталожните цени включват доставка и стандартен монтаж." : "The final price depends on the number and type of fixtures, installation complexity and site conditions. Our catalogue package prices include delivery and standard installation."}</p>
            </div>
          <h2 className="mt-10 text-2xl font-semibold">{lang === "bg" ? "Често задавани въпроси" : "Frequently asked questions"}</h2>
          <div className="mt-4 space-y-3">
            {(lang === "bg" ? [
              ["Мога ли да закупя само осветително тяло?", "Не. Предлагаме доставка на осветителни тела като част от услугата за монтаж."],
              ["Монтирате ли осветление, купено от друг магазин?", "Да, монтираме и закупени от вас тела."],
              ["Какво включват цените в каталога?", "Тяло, доставка и стандартен монтаж. Допълнителните електроработи са по оферта."],
              ["Може ли да заявя монтаж само на едно тяло?", "Да. Изпратете модел, брой тела и адрес."]
            ] : [
              ["Can I buy a fixture without installation?", "No. We supply fixtures as part of our installation service."],
              ["Can you install fixtures purchased elsewhere?", "Yes. You can request installation only."],
              ["What do catalog prices include?", "The fixture, delivery and standard installation. Additional electrical work is quoted separately."],
              ["Can I request installation of one fixture?", "Yes. Send the model and address so we can confirm pricing and availability."]
            ]).map(([q,a]) => (
              <details key={q} className={`rounded-xl p-4 ${greenBorder}`}><summary className="cursor-pointer font-semibold">{q}</summary><p className={`mt-3 ${mutedText}`}>{a}</p></details>
            ))}
          </div>
          <Link href="/contacts" onClick={() => trackEvent("lighting_contact_click", { source: "lighting_footer" })} className="mt-6 inline-flex rounded-xl bg-[#2d6b35] px-5 py-3 font-semibold text-white hover:bg-[#388644]">{lang === "bg" ? "Заяви монтаж" : "Request installation"}</Link>
        </section>

      </section>
    </div>
  );
}
