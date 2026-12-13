// lib/lightingProducts.ts

export type LightingCategory =
  | "interior"
  | "exterior"
  | "industrial"
  | "emergency"
  | "commonAreas";

export type LightingSubcategory =
  | "panels"
  | "track"
  | "downlights"
  | "interiorCeiling"
  | "interiorWall"
  | "chandeliers"
  | "spots"
  | "interiorDecorative" 
  | "exteriorWall"
  | "exteriorCeiling"
  | "garden"
  | "exteriorLedStrips"
  | "industrial"
  | "emergency"
  | "commonCeiling"
  | "commonWall";

export type SocketType = "GU10" | "E27" | "E14" | "Integrated LED" | "G13";

export type LightingProduct = {
  id: string;

  // BG/EN
  name: string;
  nameEn: string;

  marketingText?: string;
  marketingTextEn?: string;

  // Catalog
  category: LightingCategory;
  subcategory?: LightingSubcategory;

  // Specs (само това, което знаем)
  ip?: string;
  socket?: SocketType;
  power?: number;
  cct?: string | string[];
  voltage?: string;
  frequency?: string;
  cri?: string;
  lifetime?: number;
  beamAngle?: number;
  uvResist?: boolean;

  // Flags
  flickerFree?: boolean;
  motionSensor?: boolean;
  dimmable?: boolean;
  remoteControl?: boolean;

  // Price
  priceOnRequest?: boolean; // ✅ НОВО: „По запитване“
  price?: number; // ✅ вече е optional
  currency?: "EUR"; // ✅ вече е optional

    // ✅ Единица за продажба
  unit?: {
    bg: string;
    en: string;
  };
  
  // Image in /public
  image: string;

};



export const lightingProducts: LightingProduct[] = [
  // ---------------------------
  // INTERIOR
  // ---------------------------
  {
    id: "meandra-p-led-54w-black-cct",
    name: "LED Полилей MEANDRA-P LED 54W Черен CCT 3000–4000–6000K",
    nameEn: "MEANDRA-P LED Chandelier 54W CCT 3000–4000–6000K Black",
    marketingText:
      "Елегантен акцент за модерен интериор – избираш цветната температура според настроението и получаваш равномерна светлина.",
    marketingTextEn:
      "A sleek statement piece for modern interiors — choose the color temperature to match the mood and enjoy evenly distributed light.",
    category: "interior",
    subcategory: "chandeliers",
    power: 54,
    cct: ["3000K", "4000K", "6000K"],
    voltage: "230V",
    frequency: "50/60Hz",
    ip: "IP20",
    cri: "≥80",
    lifetime: 15000,
    beamAngle: 120,
    flickerFree: true,
    motionSensor: false,
    dimmable: false,
    remoteControl: false,
    price: 110,
    currency: "EUR",
    image: "/images/lighting/interior/chandeliers/meandra-p-led-54w-black-cct.jpg",
  },
  {
  id: "meandra-c-led-54w-gold-cct",
  name: "LED Плафон MEANDRA-C LED · 54W · Злато · CCT-SWITCH · 3000–4000–6000K",
  nameEn: "MEANDRA-C LED Ceiling Light · 54W · Gold · CCT-SWITCH · 3000–4000–6000K",

  marketingText:
    "Декоративен LED плафон в златист финиш за модерен интериор – избор на цветна температура според пространството и равномерна светлина с елегантно излъчване.",

  marketingTextEn:
    "Decorative LED ceiling light in a gold finish for modern interiors – selectable color temperature and even light distribution with an elegant look.",

  category: "interior",
  subcategory: "chandeliers",

  power: 54,
  cct: ["3000K", "4000K", "6000K"],
  voltage: "230V",
  frequency: "50/60Hz",

  ip: "IP20",
  cri: "≥80",
  lifetime: 15000,
  beamAngle: 120,

  flickerFree: true,
  motionSensor: false,
  dimmable: false,
  remoteControl: false,

  price: 117,
  currency: "EUR",

  image: "/images/lighting/interior/chandeliers/meandra-c-led-54w-gold-cct.jpg",
},
  {
  id: "dream-led-56w-cct",
  name: "LED Полилей DREAM LED · 56W · CCT-SWITCH · 3000–4000–6400K",
  nameEn: "DREAM LED Chandelier · 56W · CCT-SWITCH · 3000–4000–6400K",

  marketingText:
    "Модерен LED полилей с елегантна форма и избор на цветна температура – подходящ за дневни, трапезарии и модерни интериори.",

  marketingTextEn:
    "Modern LED chandelier with an elegant shape and selectable color temperature – ideal for living rooms, dining areas and contemporary interiors.",

  category: "interior",
  subcategory: "chandeliers",

  power: 56,
  cct: ["3000K", "4000K", "6400K"],
  voltage: "230V",
  frequency: "50/60Hz",

  ip: "IP20",
  cri: "≥80",
  lifetime: 25000,
  beamAngle: 120,

  flickerFree: false,
  motionSensor: false,
  dimmable: false,
  remoteControl: false,

  price: 115,
  currency: "EUR",

  image: "/images/lighting/interior/chandeliers/dream-led-56w-cct.jpg",
},
  {
  id: "marea-led-60w-black-cct",
  name: "LED Полилей MAREA LED · 60W · Черно · CCT-SWITCH · 3000–4000–6000K",
  nameEn: "MAREA LED Chandelier · 60W · Black · CCT-SWITCH · 3000–4000–6000K",

  marketingText:
    "Модерен LED полилей с динамична форма и избор на цветна температура – стилен акцент за дневни, трапезарии и модерни интериори.",

  marketingTextEn:
    "Modern LED chandelier with a dynamic design and selectable color temperature – a stylish centerpiece for living rooms, dining areas and contemporary interiors.",

  category: "interior",
  subcategory: "chandeliers",

  power: 60,
  cct: ["3000K", "4000K", "6000K"],
  voltage: "230V",
  frequency: "50/60Hz",

  ip: "IP20",
  cri: "≥80",
  lifetime: 15000,
  beamAngle: 120,

  flickerFree: true,
  motionSensor: false,
  dimmable: false,
  remoteControl: false,

  price: 130,
  currency: "EUR",

  image: "/images/lighting/interior/chandeliers/marea-led-60w-black-cct.jpg",
},
  {
    id: "lucas-led-30w-black-wood-cct",
    name: "LED Плафон LUCAS LED 30W Черно + Дърво CCT 3000–4000–6400K",
    nameEn: "LUCAS LED Ceiling Light 30W CCT 3000–4000–6400K Black + Wood",
    marketingText:
      "Топъл дизайн с дървесен акцент и практично CCT – подходящ за дневна, кухня или коридор.",
    marketingTextEn:
      "Warm design with a wood accent and practical CCT — a great fit for living rooms, kitchens, and hallways.",
    category: "interior",
    subcategory: "interiorCeiling",
    power: 30,
    cct: ["3000K", "4000K", "6400K"],
    voltage: "230V",
    frequency: "50/60Hz",
    ip: "IP20",
    cri: "≥80",
    lifetime: 15000,
    beamAngle: 120,
    flickerFree: true,
    motionSensor: false,
    dimmable: false,
    remoteControl: false,
    price: 110,
    currency: "EUR",
    image: "/images/lighting/interior/ceiling/lucas-led-30w-black-wood-cct.jpg",
  },
  {
    id: "campo-led-36w-black-white-wood-cct",
    name: "LED Плафон CAMPO LED 36W Черно/Бяло + Дърво CCT 3000–4000–6400K",
    nameEn:
      "CAMPO LED Ceiling Light 36W CCT 3000–4000–6400K Black/White + Wood",
    marketingText:
      "Силен светлинен поток и стилна комбинация черно/бяло с дърво – осветява равномерно и прави помещението по-уютно.",
    marketingTextEn:
      "Strong light output with a stylish black/white + wood look — even illumination that makes the room feel more inviting.",
    category: "interior",
    subcategory: "interiorCeiling",
    power: 36,
    cct: ["3000K", "4000K", "6400K"],
    voltage: "230V",
    frequency: "50/60Hz",
    ip: "IP20",
    cri: "≥80",
    lifetime: 30000,
    beamAngle: 120,
    flickerFree: true,
    motionSensor: false,
    dimmable: false,
    remoteControl: false,
    price: 140,
    currency: "EUR",
    image: "/images/lighting/interior/ceiling/campo-led-36w-black-white-wood-cct.jpg",
  },
  {
    id: "dorothy-led-74w-cct-remote",
    name: "LED Плафониера DOROTHY LED 74W CCT 3000–6000K с дистанционно",
    nameEn: "DOROTHY LED Ceiling Light 74W CCT 3000–6000K with Remote",
    marketingText:
      "Максимален комфорт с дистанционно и димиране – настройваш светлината за работа, почивка или вечерна атмосфера за секунди.",
    marketingTextEn:
      "Maximum comfort with remote control and dimming — set the light for work, relaxation, or evening ambience in seconds.",
    category: "interior",
    subcategory: "interiorCeiling",
    power: 74,
    cct: ["3000K", "4000K", "6000K"],
    voltage: "230V",
    frequency: "50/60Hz",
    ip: "IP20",
    cri: "≥80",
    lifetime: 15000,
    beamAngle: 120,
    flickerFree: true,
    dimmable: true,
    remoteControl: true,
    motionSensor: false,
    price: 175,
    currency: "EUR",
    image: "/images/lighting/interior/ceiling/dorothy-led-74w-cct-remote.jpg",
  },
  {
    id: "river-led-24w-black-4000k",
    name: "LED Плафон RIVER LED 24W Черен 4000K",
    nameEn: "RIVER LED Ceiling Light 24W 4000K Black",
    marketingText:
      "Изчистен черен дизайн и неутрална светлина 4000K – практично решение за ежедневни пространства и бърз монтаж.",
    marketingTextEn:
      "Clean black design with neutral 4000K light — a practical choice for everyday spaces and quick installation.",
    category: "interior",
    subcategory: "interiorCeiling",
    power: 24,
    cct: ["4000K"],
    voltage: "230V",
    frequency: "50/60Hz",
    ip: "IP20",
    cri: "≥80",
    lifetime: 20000,
    beamAngle: 120,
    flickerFree: false,
    motionSensor: false,
    dimmable: false,
    remoteControl: false,
    price: 85,
    currency: "EUR",
    image: "/images/lighting/interior/ceiling/river-led-24w-black-4000k.jpg",
  },

  // ---------------------------
// INTERIOR – SPOTS
// ---------------------------
  {
  id: "frodo-sp794-e27-black",
  name: "Спот FRODO · SP794 · 1xE27 · Черен",
  nameEn: "FRODO Spot · SP794 · 1xE27 · Black",

  marketingText:
    "Индустриален спот с метална решетка и декоративен дървесен акцент – подходящ за модерни и индустриални интериори.",

  marketingTextEn:
    "Industrial-style spot with metal cage and wood accent – perfect for modern and industrial interiors.",

  category: "interior",
  subcategory: "spots",

  socket: "E27",
  voltage: "230V",
  frequency: "50/60Hz",

  ip: "IP20",

  motionSensor: false,
  dimmable: false,

  price: 40,
  currency: "EUR",

  image: "/images/lighting/interior/spots/frodo-sp794-e27-black.jpg",
},

  {
  id: "frodo-sp795-2xe27-white",
  name: "Спот FRODO SP795 · 2xE27 · Бял",
  nameEn: "FRODO Spot SP795 · 2xE27 · White",

  marketingText:
    "Двоен декоративен спот с индустриален дизайн и метална решетка – подходящ за акцентно осветление.",
  marketingTextEn:
    "Double decorative spot with industrial metal cage design – ideal for accent lighting.",

  category: "interior",
  subcategory: "spots",

  socket: "E27",
  voltage: "230V",
  frequency: "50/60Hz",

  ip: "IP20",

  price: 56,
  currency: "EUR",

  image: "/images/lighting/interior/spots/frodo-sp795-2xe27-white.jpg",
},

{
  id: "frodo-sp796-4xe27-black",
  name: "Спот FRODO SP796 · 4xE27 · Черен",
  nameEn: "FRODO Spot SP796 · 4xE27 · Black",

  marketingText:
    "Линеен спот с четири осветителни тела – индустриален стил с метална решетка.",
  marketingTextEn:
    "Linear four-light spot with industrial metal cage design.",

  category: "interior",
  subcategory: "spots",

  socket: "E27",
  voltage: "230V",
  frequency: "50/60Hz",

  ip: "IP20",

  price: 88,
  currency: "EUR",

  image: "/images/lighting/interior/spots/frodo-sp796-4xe27-black.jpg",
},

{
  id: "maya-sp777-e14-black",
  name: "Спот MAYA SP777 · 1xE14 · Черен",
  nameEn: "MAYA Spot SP777 · 1xE14 · Black",

  marketingText:
    "Компактен декоративен спот с метална решетка – подходящ за модерни интериори.",
  marketingTextEn:
    "Compact decorative spot with metal cage – suitable for modern interiors.",

  category: "interior",
  subcategory: "spots",

  socket: "E14",
  voltage: "230V",
  frequency: "50/60Hz",

  ip: "IP20",

  price: 41,
  currency: "EUR",

  image: "/images/lighting/interior/spots/maya-sp777-e14-black.jpg",
},

{
  id: "maya-sp778-2xe14-black",
  name: "Линеен спот MAYA SP778 · 2xE14 · Черен",
  nameEn: "MAYA Linear Spot SP778 · 2xE14 · Black",

  marketingText:
    "Линеен декоративен спот с два източника на светлина и метална решетка.",
  marketingTextEn:
    "Linear decorative spot with two light sources and metal cage design.",

  category: "interior",
  subcategory: "spots",

  socket: "E14",
  voltage: "230V",
  frequency: "50/60Hz",

  ip: "IP20",

  price: 52,
  currency: "EUR",

  image: "/images/lighting/interior/spots/maya-sp778-2xe14-black.jpg",
},

{
  id: "maya-sp779-3xe14-black",
  name: "Спираловиден спот MAYA SP779 · 3xE14 · Черен",
  nameEn: "MAYA Spiral Spot SP779 · 3xE14 · Black",

  marketingText:
    "Спираловиден декоративен спот с три осветителни тела и индустриален дизайн.",
  marketingTextEn:
    "Spiral decorative spot with three light sources and industrial design.",

  category: "interior",
  subcategory: "spots",

  socket: "E14",
  voltage: "230V",
  frequency: "50/60Hz",

  ip: "IP20",

  price: 70,
  currency: "EUR",

  image: "/images/lighting/interior/spots/maya-sp779-3xe14-black.jpg",
},

{
  id: "benito-sp728-1sq-gu10-black",
  name: "Спот BENITO SP728-1SQ · 1xGU10 · Черен",
  nameEn: "BENITO Spot SP728-1SQ · 1xGU10 · Black",

  marketingText:
    "Модерен таванен спот с дървесен акцент и цилиндрично тяло.",
  marketingTextEn:
    "Modern ceiling spot with wood accent and cylindrical body.",

  category: "interior",
  subcategory: "spots",

  socket: "GU10",
  voltage: "230V",
  frequency: "50/60Hz",

  ip: "IP20",

  price: 41,
  currency: "EUR",

  image: "/images/lighting/interior/spots/benito-sp728-1sq-gu10-black.jpg",
},

{
  id: "benito-sp731-4sq-gu10-black",
  name: "Спот BENITO SP731-4SQ · 4xGU10 · Черен",
  nameEn: "BENITO Spot SP731-4SQ · 4xGU10 · Black",

  marketingText:
    "Квадратен таванен спот с четири осветителни тела и дървесен акцент.",
  marketingTextEn:
    "Square ceiling spot with four light sources and wood accent.",

  category: "interior",
  subcategory: "spots",

  socket: "GU10",
  voltage: "230V",
  frequency: "50/60Hz",

  ip: "IP20",

  price: 85,
  currency: "EUR",

  image: "/images/lighting/interior/spots/benito-sp731-4sq-gu10-black.jpg",
},

{
  id: "king-sp734-4l-gu10-black",
  name: "Линеен спот KING SP734-4L · 4xGU10 · Черен",
  nameEn: "KING Linear Spot SP734-4L · 4xGU10 · Black",

  marketingText:
    "Модерен линеен спот с четири регулируеми осветителни тела.",
  marketingTextEn:
    "Modern linear spot with four adjustable light heads.",

  category: "interior",
  subcategory: "spots",

  socket: "GU10",
  voltage: "230V",
  frequency: "50/60Hz",

  ip: "IP20",

  price: 61,
  currency: "EUR",

  image: "/images/lighting/interior/spots/king-sp734-4l-gu10-black.jpg",
},

{
  id: "king-sp718-gu10-white",
  name: "Спот KING SP718 · GU10 · Бял",
  nameEn: "KING Spot SP718 · GU10 · White",

  marketingText:
    "Стилен стенен спот с превключвател – подходящ за спалня или акцентно осветление.",
  marketingTextEn:
    "Stylish wall spot with switch – perfect for bedside or accent lighting.",

  category: "interior",
  subcategory: "spots",

  socket: "GU10",
  voltage: "230V",
  frequency: "50/60Hz",

  ip: "IP20",

  price: 38,
  currency: "EUR",

  image: "/images/lighting/interior/spots/king-sp718-gu10-white.jpg",
},
  
  {
  id: "flat-led-18w-600mm-4000k",
  name: "LED линейно осветително тяло FLAT LED · 18W · 600 mm · 4000K",
  nameEn: "FLAT LED Linear Ceiling Light · 18W · 600 mm · 4000K",
  marketingText:
    "Компактно линейно осветително тяло за кухни, коридори и сервизни помещения. Осигурява равномерна светлина и комфорт без трептене.",
  marketingTextEn:
    "Compact linear lighting fixture for kitchens, corridors and utility spaces. Provides uniform light with flicker-free comfort.",
  category: "interior",
  subcategory: "interiorCeiling",
  ip: "IP20",
  flickerFree: true,
  voltage: "230V",
  frequency: "50/60Hz",
  power: 18,
  cct: "4000K",
  price: 32,
  currency: "EUR",
  image: "/images/lighting/interior/ceiling/flat-led-18w-600mm-4000k.jpg",
},

{
  id: "flat-led-36w-1200mm-4000k",
  name: "LED линейно осветително тяло FLAT LED · 36W · 1200 mm · 4000K",
  nameEn: "FLAT LED Linear Ceiling Light · 36W · 1200 mm · 4000K",
  marketingText:
    "Линейно осветление с по-голяма дължина и мощност – подходящо за кухни, офиси и работни помещения.",
  marketingTextEn:
    "Longer and more powerful linear lighting solution suitable for kitchens, offices and workspaces.",
  category: "interior",
  subcategory: "interiorCeiling",
  ip: "IP20",
  flickerFree: true,
  voltage: "230V",
  frequency: "50/60Hz",
  power: 36,
  cct: "4000K",
  price: 36,
  currency: "EUR",
  image: "/images/lighting/interior/ceiling/flat-led-36w-1200mm-4000k.jpg",
},

{
  id: "flat-led-45w-1500mm-4000k",
  name: "LED линейно осветително тяло FLAT LED · 45W · 1500 mm · 4000K",
  nameEn: "FLAT LED Linear Ceiling Light · 45W · 1500 mm · 4000K",
  marketingText:
    "Удължено линейно осветително тяло с висока мощност за по-големи помещения и работни пространства.",
  marketingTextEn:
    "Extended linear lighting fixture with higher output for larger rooms and workspaces.",
  category: "interior",
  subcategory: "interiorCeiling",
  ip: "IP20",
  flickerFree: true,
  voltage: "230V",
  frequency: "50/60Hz",
  power: 45,
  cct: "4000K",
  price: 41,
  currency: "EUR",
  image: "/images/lighting/interior/ceiling/flat-led-45w-1500mm-4000k.jpg",
},

  // ---------------------------
  // INTERIOR (DECORATIVE) ✅ НОВО
  // ---------------------------
{
  id: "elit-led-320-cob-24vdc-4000k-5m",
  name: "LED лента ELIT LED · 320 COB · 24VDC · 4000K · 5m",
  nameEn: "ELIT LED Strip · 320 COB · 24VDC · 4000K · 5m",

  marketingText:
    "Декоративна COB LED лента за интериор – равномерна светлина без видими диоди, висок CRI и възможност за димиране.",
  marketingTextEn:
    "Decorative COB LED strip for interiors — uniform light without visible diodes, high CRI and dimmable operation.",

  category: "interior",
  subcategory: "interiorDecorative",

  socket: "Integrated LED",
  ip: "IP20",

  cct: "4000K",
  voltage: "24VDC",

  cri: "≥90",
  flickerFree: true,
  lifetime: 25000,
  beamAngle: 120,

  dimmable: true,
  motionSensor: false,

  price: 7.5,
  currency: "EUR",

  unit: {
    bg: "л.м.",
    en: "l.m.",
  },

  image:
    "/images/lighting/interior/decorative/elit-led-320-cob-24vdc-4000k-5m.jpg",
},
  {
  id: "brix-led-360-cob-digital-24vdc-4000k-5m",
  name: "LED дигитална лента BRIX LED · 360 COB · 24VDC · 4000K · 5m",
  nameEn: "BRIX LED Digital Strip · 360 COB · 24VDC · 4000K · 5m",

  marketingText:
    "Дигитална COB LED лента с chasing ефект – създава динамични светлинни сцени без видими диоди. Подходяща за модерни интериори, ниши и декоративно осветление.",

  marketingTextEn:
    "Digital COB LED strip with chasing effect — creates dynamic lighting scenes without visible diodes. Ideal for modern interiors, niches and decorative lighting.",

  category: "interior",
  subcategory: "interiorDecorative",

  socket: "Integrated LED",
  ip: "IP20",

  cct: "4000K",
  voltage: "24VDC",

  cri: "≥90",
    flickerFree: true,
  lifetime: 25000,
  beamAngle: 120,

  dimmable: true,
  motionSensor: false,

  price: 11,
  currency: "EUR",

  unit: {
    bg: "л.м.",
    en: "l.m."
  },

  image:
    "/images/lighting/interior/decorative/brix-led-360-cob-digital-24vdc-4000k-5m.jpg",
},

{
  id: "rgb-mega-led-30-smd5050-12vdc-5m",
  name: "LED лента RGB MEGA LED · 30 SMD5050 · 12VDC · 5m",
  nameEn: "RGB MEGA LED Strip · 30 SMD5050 · 12VDC · 5m",

  marketingText:
    "RGB LED лента за декоративно осветление – позволява създаване на цветни светлинни ефекти и атмосфера в интериора.",

  marketingTextEn:
    "RGB LED strip for decorative lighting — allows creation of colorful lighting effects and ambience in interiors.",

  category: "interior",
  subcategory: "interiorDecorative",

  socket: "Integrated LED",
  ip: "IP20",

  cct: "RGB",
  voltage: "12VDC",

  lifetime: 25000,
  beamAngle: 120,

  dimmable: true,
  motionSensor: false,

  price: 7,
  currency: "EUR",

  unit: {
    bg: "л.м.",
    en: "l.m."
  },

  image:
    "/images/lighting/interior/decorative/rgb-mega-led-30-smd5050-12vdc-5m.jpg",
},

  // ---------------------------
  // EXTERIOR (WALL)
  // ---------------------------
  {
    id: "bergamo-1",
    name: "Фасаден аплик BERGAMO 1xGU10",
    nameEn: "BERGAMO Outdoor Wall Light 1xGU10 IP65",
    marketingText:
      "Изчистен цилиндричен аплик за фасада – IP65 защита за надеждна работа навън.",
    marketingTextEn:
      "Minimal cylindrical wall light for facades — IP65 protection for reliable outdoor performance.",
    category: "exterior",
    subcategory: "exteriorWall",
    ip: "IP65",
    socket: "GU10",
    voltage: "230V",
    frequency: "50/60Hz",
    price: 40,
    currency: "EUR",
    image: "/images/lighting/exterior/wall/bergamo-wall-ip65-gu10.jpg",
  },
  {
    id: "bergamo-2",
    name: "Фасаден аплик BERGAMO 2xGU10",
    nameEn: "BERGAMO Outdoor Wall Light 2xGU10 IP65",
    marketingText:
      "Светлина нагоре и надолу (2xGU10) + IP65 – ефектно и практично за фасади и входове.",
    marketingTextEn:
      "Up & down lighting (2xGU10) with IP65 — stylish and practical for facades and entrances.",
    category: "exterior",
    subcategory: "exteriorWall",
    ip: "IP65",
    socket: "GU10",
    voltage: "230V",
    frequency: "50/60Hz",
    price: 50,
    currency: "EUR",
    image: "/images/lighting/exterior/wall/bergamo-2xgu10-ip65.jpg",
  },
  {
    id: "aruba-white",
    name: "LED фасаден аплик ARUBA LED 6W бял CCT (3000/4000/6400K)",
    nameEn: "ARUBA LED Outdoor Wall Light 6W CCT IP65 White",
    marketingText:
      "CCT-switch за избор на светлина + IP65 – лесно напасваш ефекта към фасадата и средата.",
    marketingTextEn:
      "CCT switch + IP65 — quickly match the beam mood to your facade and surroundings.",
    category: "exterior",
    subcategory: "exteriorWall",
    ip: "IP65",
    power: 6,
    cct: ["3000K", "4000K", "6400K"],
    voltage: "220V",
    frequency: "50/60Hz",
    cri: "≥80",
    uvResist: true,
    beamAngle: 24,
    price: 40,
    currency: "EUR",
    image: "/images/lighting/exterior/wall/aruba-led-6w-cct-ip65.jpg",
  },
  {
    id: "aruba-black",
    name: "LED фасаден аплик ARUBA LED 6W черен CCT (3000/4000/6400K)",
    nameEn: "ARUBA LED Outdoor Wall Light 6W CCT IP65 Black",
    marketingText:
      "Модерен черен корпус + CCT-switch – изглежда премиум и дава контролиран светлинен ефект.",
    marketingTextEn:
      "Modern black finish + CCT switch — premium look with a controlled light effect.",
    category: "exterior",
    subcategory: "exteriorWall",
    ip: "IP65",
    power: 6,
    cct: ["3000K", "4000K", "6400K"],
    voltage: "220V",
    frequency: "50/60Hz",
    cri: "≥80",
    uvResist: true,
    beamAngle: 24,
    price: 40,
    currency: "EUR",
    image: "/images/lighting/exterior/wall/aruba-led-6w-black-cct-ip65.jpg",
  },
  {
    id: "seoul",
    name: "Фасаден аплик SEOUL/W 1xGU10 черен",
    nameEn: "SEOUL Outdoor Wall Light 1xGU10 IP44 Black",
    marketingText:
      "Компактен аплик с IP44 – удобен избор за тераси, входове и защитени външни зони.",
    marketingTextEn:
      "Compact IP44 wall light — a solid choice for terraces, entrances, and sheltered outdoor areas.",
    category: "exterior",
    subcategory: "exteriorWall",
    ip: "IP44",
    socket: "GU10",
    voltage: "230V",
    frequency: "50/60Hz",
    price: 45,
    currency: "EUR",
    image: "/images/lighting/exterior/wall/seoul-w-1xgu10-ip44-black.jpg",
  },
  {
    id: "porto-r-1",
    name: "Фасаден аплик PORTO/R 1xGU10 черен",
    nameEn: "PORTO R Outdoor Wall Light 1xGU10 IP44 Black",
    marketingText:
      "Класически корпус и IP44 – лесно се вписва в различни фасадни решения.",
    marketingTextEn:
      "Classic body with IP44 rating — easy to match with a wide range of facade styles.",
    category: "exterior",
    subcategory: "exteriorWall",
    ip: "IP44",
    socket: "GU10",
    voltage: "230V",
    frequency: "50/60Hz",
    price: 40,
    currency: "EUR",
    image: "/images/lighting/exterior/wall/porto-r-1xgu10-ip44-black.jpg",
  },
  {
    id: "porto-r-2",
    name: "Фасаден аплик PORTO/R 2xGU10 черен",
    nameEn: "PORTO R Outdoor Wall Light 2xGU10 IP44 Black",
    marketingText:
      "Светлина нагоре/надолу + IP44 – ефектно подчертава фасадата около входа.",
    marketingTextEn:
      "Up/down lighting with IP44 — highlights your facade beautifully around entrances.",
    category: "exterior",
    subcategory: "exteriorWall",
    ip: "IP44",
    socket: "GU10",
    voltage: "230V",
    frequency: "50/60Hz",
    price: 45,
    currency: "EUR",
    image: "/images/lighting/exterior/wall/porto-r-2xgu10-ip44-black.jpg",
  },
  {
    id: "porto-sq-1-white",
    name: "Фасаден аплик PORTO/SQ 1xGU10 бял",
    nameEn: "PORTO SQ Outdoor Wall Light 1xGU10 IP44 White",
    marketingText:
      "Квадратен дизайн + IP44 – чиста визия за светли фасади и модерни входове.",
    marketingTextEn:
      "Square design with IP44 rating — a clean look for bright facades and modern entrances.",
    category: "exterior",
    subcategory: "exteriorWall",
    ip: "IP44",
    socket: "GU10",
    voltage: "230V",
    frequency: "50/60Hz",
    price: 40,
    currency: "EUR",
    image: "/images/lighting/exterior/wall/porto-sq-1xgu10-ip44-white.jpg",
  },
  {
    id: "porto-sq-1-black",
    name: "Фасаден аплик PORTO/SQ 1xGU10 черен",
    nameEn: "PORTO SQ Outdoor Wall Light 1xGU10 IP44 Black",
    marketingText:
      "Квадратен черен корпус + IP44 – стилен акцент за вход, тераса или веранда.",
    marketingTextEn:
      "Square black body with IP44 protection — a stylish accent for entrances, terraces, and porches.",
    category: "exterior",
    subcategory: "exteriorWall",
    ip: "IP44",
    socket: "GU10",
    voltage: "230V",
    frequency: "50/60Hz",
    price: 40,
    currency: "EUR",
    image: "/images/lighting/exterior/wall/porto-sq-1xgu10-ip44-black.jpg",
  },
  {
    id: "porto-sq-2-white",
    name: "Фасаден аплик PORTO/SQ 2xGU10 бял",
    nameEn: "PORTO SQ Outdoor Wall Light 2xGU10 IP44 White",
    marketingText:
      "Ефект нагоре/надолу + бял корпус – стои леко и чисто на светли фасади.",
    marketingTextEn:
      "Up/down effect with a white finish — looks clean and light on bright facades.",
    category: "exterior",
    subcategory: "exteriorWall",
    ip: "IP44",
    socket: "GU10",
    voltage: "230V",
    frequency: "50/60Hz",
    price: 45,
    currency: "EUR",
    image: "/images/lighting/exterior/wall/porto-sq-2xgu10-ip44-white.jpg",
  },
  {
    id: "porto-sq-2-black",
    name: "Фасаден аплик PORTO/SQ 2xGU10 черен",
    nameEn: "PORTO SQ Outdoor Wall Light 2xGU10 IP44 Black",
    marketingText:
      "Двоен GU10 аплик с IP44 – прави фасадата по-изразителна и „архитектурна“.",
    marketingTextEn:
      "Double GU10 wall light with IP44 — gives your facade a sharper, architectural look.",
    category: "exterior",
    subcategory: "exteriorWall",
    ip: "IP44",
    socket: "GU10",
    voltage: "230V",
    frequency: "50/60Hz",
    price: 45,
    currency: "EUR",
    image: "/images/lighting/exterior/wall/porto-sq-2xgu10-ip44-black.jpg",
  },
  {
    id: "capri-o-led-12w-4000k-ip54-white",
    name: "LED фасаден аплик CAPRI/O LED 12W 4000K бял IP54",
    nameEn: "CAPRI LED Outdoor Wall Light 12W 4000K IP54 White",
    marketingText:
      "Практичен избор за външен монтаж – 4000K неутрална светлина и IP54 защита.",
    marketingTextEn:
      "A practical outdoor option — neutral 4000K light with IP54 protection.",
    category: "exterior",
    subcategory: "exteriorWall",
    ip: "IP54",
    power: 12,
    cct: "4000K",
    voltage: "230V",
    frequency: "50/60Hz",
    cri: "≥80",
    lifetime: 30000,
    beamAngle: 120,
    uvResist: true,
    price: 40,
    currency: "EUR",
    image: "/images/lighting/exterior/wall/capri-o-led-12w-4000k-ip54-white.jpg",
  },

  // ---------------------------
  // EXTERIOR (CEILING)
  // ---------------------------
  {
    id: "dolce-sq-led-15w-4000k-ip65-black",
    name: "LED плафониера DOLCE/SQ LED 15W 4000K IP65",
    nameEn: "DOLCE LED Outdoor Ceiling Light 15W 4000K IP65",
    marketingText:
      "IP65 и равномерна светлина – идеална за входове, навеси, тераси и външни коридори.",
    marketingTextEn:
      "IP65-rated with even illumination — perfect for entrances, canopies, terraces, and outdoor corridors.",
    category: "exterior",
    subcategory: "exteriorCeiling",
    ip: "IP65",
    power: 15,
    cct: "4000K",
    voltage: "230V",
    frequency: "50/60Hz",
    cri: "≥80",
    lifetime: 30000,
    beamAngle: 120,
    uvResist: true,
    price: 40,
    currency: "EUR",
    image: "/images/lighting/exterior/ceiling/dolce-sq-led-15w-4000k-ip65-black.jpg",
  },

  // ---------------------------
  // EMERGENCY
  // ---------------------------
  {
    id: "castor-led-5w-ip65-exit",
    name: "Аварийно осветително тяло CASTOR LED 5W IP65 EXIT",
    nameEn: "CASTOR LED Emergency Exit Sign 5W IP65",
    marketingText:
      "Надеждна EXIT табела с висока защита IP65 – подходяща за стълбища, изходи и обществени сгради при аварийни ситуации.",
    marketingTextEn:
      "Reliable IP65-rated EXIT sign — ideal for staircases, exits, and public buildings in emergency situations.",
    category: "emergency",
    subcategory: "emergency",
    ip: "IP65",
    power: 5,
    voltage: "110–240V",
    frequency: "50/60Hz",
    flickerFree: false,
    motionSensor: false,
    dimmable: false,
    remoteControl: false,
    price: 50,
    currency: "EUR",
    image: "/images/lighting/emergency/castor-led-5w-ip65-exit.jpg",
  },
  {
    id: "racer-led-m-3w-emergency",
    name: "Аварийно LED осветително тяло RACER LED-M 3W",
    nameEn: "RACER LED Emergency Light 3W",
    marketingText:
      "Компактно аварийно осветление – осигурява видимост и безопасност в коридори, стълбища и общи части.",
    marketingTextEn:
      "Compact emergency light — provides visibility and safety in corridors, staircases, and common areas.",
    category: "emergency",
    subcategory: "emergency",
    ip: "IP20",
    power: 3,
    voltage: "230V",
    frequency: "50/60Hz",
    flickerFree: false,
    motionSensor: false,
    dimmable: false,
    remoteControl: false,
    price: 35,
    currency: "EUR",
    image: "/images/lighting/emergency/racer-led-m-3w-emergency.jpg",
  },

  // ---------------------------
// COMMON AREAS (STAIRCASES & CORRIDORS)
// ---------------------------
{
  id: "leo-f30-sr36-sensor",
  name: "Плафониера със сензор за движение LEO F30 SR36",
  nameEn: "LEO F30 SR36 Motion Sensor Ceiling Light",
  marketingText:
    "Плафониера със сензор за движение – идеално решение за коридори, стълбища и входове.",
  marketingTextEn:
    "Ceiling light with motion sensor – ideal for corridors, staircases and entrances.",
  category: "commonAreas",
  subcategory: "commonCeiling",
  ip: "IP20",
  socket: "E27",
  motionSensor: true,
  voltage: "230V",
  frequency: "50/60Hz",
  price: 38,
  currency: "EUR",
  image: "/images/lighting/common-areas/leo-f30-sr36-sensor-ceiling.jpg",
},

  {
  id: "dion-led-11w-sr36-sensor",
  name: "LED луна за вграждане със сензор за движение DION LED 11W SR36",
  nameEn: "DION LED 11W Recessed Downlight with Motion Sensor SR36",
  marketingText:
    "Вградена LED луна със сензор за движение – практично решение за коридори, стълбища и входни пространства в общи части.",
  marketingTextEn:
    "Recessed LED downlight with motion sensor – a practical solution for corridors, staircases and entrance areas in common spaces.",
  category: "commonAreas",
  subcategory: "commonCeiling",
  ip: "IP20",
  socket: "Integrated LED",
  motionSensor: true,
  voltage: "230V",
  frequency: "50/60Hz",
  power: 11,
  cct: "4000K",
  cri: "≥80",
  lifetime: 50000,
  beamAngle: 120,
  price: 41,
  currency: "EUR",
  image: "/images/lighting/common-areas/dion-led-11w-sr36-sensor.jpg",
},

  {
  id: "kena-led-12w-mw36-ip44",
  name: "LED плафониера с микровълнов сензор KENA LED · 12W · MW36 · IP44",
  nameEn: "KENA LED Ceiling Light with Microwave Sensor · 12W · MW36 · IP44",

  marketingText:
    "LED плафониера с микровълнов сензор за движение – подходяща за коридори, стълбища, входове и общи части. IP44 защита за по-надеждна работа.",

  marketingTextEn:
    "LED ceiling light with microwave motion sensor – ideal for corridors, staircases, entrances and common areas. IP44 protection for reliable operation.",

  category: "commonAreas",
  subcategory: "commonCeiling",

  socket: "Integrated LED",
  ip: "IP44",

  power: 12,
  cct: "4000K",
  voltage: "230V",
  frequency: "50/60Hz",

  cri: "≥80",
  lifetime: 50000,
  beamAngle: 120,

  motionSensor: true,

  price: 49,
  currency: "EUR",

  image: "/images/lighting/common-areas/kena-led-12w-mw36-ip44.jpg",
},

  {
  id: "aura-led-10w-sr14-ip54-sensor",
  name: "LED аплик със сензор за движение AURA LED · 10W · SR14 · IP54",
  nameEn: "AURA LED Wall Light with Motion Sensor · 10W · SR14 · IP54",

  marketingText:
    "LED аплик със сензор за движение – подходящ за коридори, стълбища, входове и външни общи части. IP54 защита за надеждна работа.",

  marketingTextEn:
    "LED wall light with motion sensor – suitable for corridors, staircases, entrances and outdoor common areas. IP54 protection for reliable operation.",

  category: "commonAreas",
  subcategory: "commonWall",

  socket: "Integrated LED",
  ip: "IP54",

  power: 10,
  cct: "4000K",
  voltage: "230V",
  frequency: "50/60Hz",

  cri: "≥80",
  lifetime: 50000,
  beamAngle: 120,

  motionSensor: true,

  price: 43,
  currency: "EUR",

  image: "/images/lighting/common-areas/aura-led-10w-sr14-ip54-wall.jpg",
},

{
  id: "lima-led-10w-sr16-ip44-sensor",
  name: "LED аплик със сензор за движение LIMA LED · 10W · SR16 · IP44",
  nameEn: "LIMA LED Wall Light with Motion Sensor · 10W · SR16 · IP44",

  marketingText:
    "LED аплик със сензор за движение – подходящ за коридори, стълбища, входове и общи части. IP44 защита за надеждна работа.",

  marketingTextEn:
    "LED wall light with motion sensor – suitable for corridors, staircases, entrances and common areas. IP44 protection for reliable operation.",

  category: "commonAreas",
  subcategory: "commonWall",

  socket: "Integrated LED",
  ip: "IP44",

  power: 10,
  cct: "4000K",
  voltage: "230V",
  frequency: "50/60Hz",

  cri: "≥80",
  lifetime: 25000,
  beamAngle: 120,

  motionSensor: true,

  price: 45,
  currency: "EUR",

  image: "/images/lighting/common-areas/lima-led-10w-sr16-ip44-wall.jpg",
},

{
  id: "tanis-led-15w-sr14-ip65-sensor",
  name: "LED аплик със сензор за движение TANIS LED · 15W · SR14 · IP65",
  nameEn: "TANIS LED Wall Light with Motion Sensor · 15W · SR14 · IP65",

  marketingText:
    "LED аплик със сензор за движение – подходящ за фасади, входове, коридори и външни общи части. IP65 защита за надеждна работа на открито.",

  marketingTextEn:
    "LED wall light with motion sensor – suitable for facades, entrances, corridors and outdoor common areas. IP65 protection for reliable outdoor operation.",

  category: "commonAreas",
  subcategory: "commonWall",

  socket: "Integrated LED",
  ip: "IP65",

  power: 15,
  cct: "4000K",
  voltage: "230V",
  frequency: "50/60Hz",

  cri: "≥80",
  lifetime: 50000,
  beamAngle: 120,

  motionSensor: true,

  price: 45,
  currency: "EUR",

  image: "/images/lighting/common-areas/tanis-led-15w-sr14-ip65-wall.jpg",
},
  
  // ---------------------------
  // INDUSTRIAL
  // ---------------------------
  {
    id: "jex-pc-base-222-1200mm",
    name: "Индустриално осветително тяло JEX PC BASE 222 LED 1200 mm 2xG13",
    nameEn: "JEX PC BASE 222 Industrial Fixture 1200mm IP65 (2xG13)",
    marketingText:
      "Здрав корпус и IP65 защита – надеждно решение за складове, халета и помещения с прах и влага.",
    marketingTextEn:
      "Rugged build with IP65 protection — a reliable choice for warehouses, halls, and dusty or humid areas.",
    category: "industrial",
    subcategory: "industrial",
    ip: "IP65",
    socket: "G13",
    voltage: "230V",
    frequency: "50/60Hz",
    price: 45,
    currency: "EUR",
    image: "/images/lighting/industrial/jex-pc-base-222-1200mm.jpg",
  },
  {
    id: "jex-pc-base-224-1500mm",
    name: "Индустриално осветително тяло JEX PC BASE 224 LED 1500 mm 2xG13",
    nameEn: "JEX PC BASE 224 Industrial Fixture 1500mm IP65 (2xG13)",
    marketingText:
      "Удължено тяло за по-голямо покритие и IP65 защита – подходящо за работни зони и индустриални пространства.",
    marketingTextEn:
      "Longer body for wider coverage with IP65 protection — great for work areas and industrial spaces.",
    category: "industrial",
    subcategory: "industrial",
    ip: "IP65",
    socket: "G13",
    voltage: "230V",
    frequency: "50/60Hz",
    price: 55,
    currency: "EUR",
    image: "/images/lighting/industrial/jex-pc-base-224-1500mm.jpg",
  },
  {
    id: "kent-led-18w-600mm-4000k",
    name: "Индустриално LED осветително тяло KENT LED 18W 600mm 4000K IP65",
    nameEn: "KENT LED Industrial Batten 18W 600mm 4000K IP65",
    marketingText:
      "Компактно и икономично LED решение с 4000K неутрална светлина – идеално за сервизни помещения и коридори.",
    marketingTextEn:
      "Compact and efficient with neutral 4000K light — perfect for service rooms and corridors.",
    category: "industrial",
    subcategory: "industrial",
    ip: "IP65",
    power: 18,
    cct: "4000K",
    voltage: "230V",
    frequency: "50/60Hz",
    cri: "≥80",
    lifetime: 30000,
    beamAngle: 120,
    price: 35,
    currency: "EUR",
    image: "/images/lighting/industrial/kent-led-18w-600mm-4000k.jpg",
  },
  {
    id: "kent-led-36w-1200mm-4000k",
    name: "Индустриално LED осветително тяло KENT LED 36W 1200mm 4000K IP65",
    nameEn: "KENT LED Industrial Batten 36W 1200mm 4000K IP65",
    marketingText:
      "Равномерна светлина и IP65 защита – стабилен избор за складове, работни зони и помещения с високи изисквания.",
    marketingTextEn:
      "Even illumination with IP65 protection — a solid choice for warehouses and demanding work areas.",
    category: "industrial",
    subcategory: "industrial",
    ip: "IP65",
    power: 36,
    cct: "4000K",
    voltage: "230V",
    frequency: "50/60Hz",
    cri: "≥80",
    lifetime: 30000,
    beamAngle: 120,
    price: 45,
    currency: "EUR",
    image: "/images/lighting/industrial/kent-led-36w-1200mm-4000k.jpg",
  },
  {
    id: "kent-led-45w-1500mm-4000k",
    name: "Индустриално LED осветително тяло KENT LED 45W 1500mm 4000K IP65",
    nameEn: "KENT LED Industrial Batten 45W 1500mm 4000K IP65",
    marketingText:
      "Силен светлинен поток, 4000K и IP65 защита – отличен избор за халета и големи помещения, където се търси надеждна светлина.",
    marketingTextEn:
      "Strong output with 4000K light and IP65 protection — great for halls and large spaces where reliability matters.",
    category: "industrial",
    subcategory: "industrial",
    ip: "IP65",
    power: 45,
    cct: "4000K",
    voltage: "230V",
    frequency: "50/60Hz",
    cri: "≥80",
    lifetime: 30000,
    beamAngle: 120,
    price: 50,
    currency: "EUR",
    image: "/images/lighting/industrial/kent-led-45w-1500mm-4000k.jpg",
  },

  // ---------------------------
  // GARDEN
  // ---------------------------
  {
    id: "oradea-r-gu10-ip65-nickel",
    name: "Осветително тяло за земя ORADEA/R · 1xGU10 · Никел мат · IP65",
    nameEn: "ORADEA/R In-ground Light · 1xGU10 · Matte Nickel · IP65",
    marketingText:
      "Компактно тяло за вграждане в земя – идеално за алеи и дворни зони, с GU10 фасунга и защита IP65 за външни условия.",
    marketingTextEn:
      "Compact in-ground light — perfect for pathways and outdoor areas, with a GU10 socket and IP65 protection for exterior use.",
    category: "exterior",
    subcategory: "garden",
    voltage: "230V",
    frequency: "50/60Hz",
    socket: "GU10",
    ip: "IP65",
    motionSensor: false,
    price: 45,
    currency: "EUR",
    image: "/images/lighting/exterior/garden/oradea-r-gu10-ip65-vivalux.jpg",
  },
  {
    id: "acer-sp-gu10-ip65-black",
    name: "Градински прожектор ACER/SP · GU10 · Черен · IP65",
    nameEn: "ACER/SP Garden Spike Spotlight · GU10 · Black · IP65",
    marketingText:
      "Градински прожектор с колче за лесен монтаж в почва – насочваш светлината към растения, фасади и декоративни елементи. IP65 и GU10 фасунга.",
    marketingTextEn:
      "Garden spike spotlight for easy installation in soil — aim the light at plants, facades, or decorative elements. IP65 protection and GU10 socket.",
    category: "exterior",
    subcategory: "garden",
    voltage: "230V",
    frequency: "50/60Hz",
    socket: "GU10",
    ip: "IP65",
    motionSensor: false,
    price: 40,
    currency: "EUR",
    image: "/images/lighting/exterior/garden/acer-sp-gu10-ip65-vivalux.jpg",
  },
  {
    id: "pulsar-led-0-8w-ip65",
    name: "LED осветително тяло за земя PULSAR LED · 0.8W · IP65",
    nameEn: "PULSAR LED In-ground Light · 0.8W · IP65",
    marketingText:
      "LED тяло за вграждане в настилки и алеи – компактно, устойчиво и подходящо за външни условия. Интегриран LED източник и IP65 защита.",
    marketingTextEn:
      "LED in-ground light for pavements and pathways — compact, durable and suitable for outdoor use. Integrated LED source and IP65 protection.",
    category: "exterior",
    subcategory: "garden",
    power: 0.8,
    voltage: "230V",
    frequency: "50/60Hz",
    socket: "Integrated LED",
    ip: "IP65",
    lifetime: 30000,
    motionSensor: false,
    price: 45,
    currency: "EUR",
    image: "/images/lighting/exterior/garden/pulsar-led-ip65-vivalux.jpg",
  },

{
  id: "orlo-led-4000k-ip65-12vdc-5m",
  name: "LED лента ORLO LED · 4000K · 12VDC · IP65 · 5m",
  nameEn: "ORLO LED Strip · 4000K · 12VDC · IP65 · 5m",

  marketingText:
    "Водоустойчива LED лента с IP65 защита – подходяща за фасади, тераси, градини и външни декоративни решения.",

  marketingTextEn:
    "Waterproof LED strip with IP65 protection — suitable for facades, terraces, gardens and outdoor decorative lighting.",

  category: "exterior",
  subcategory: "exteriorLedStrips",

  socket: "Integrated LED",
  ip: "IP65",

  cct: "4000K",
  voltage: "12VDC",

  lifetime: 25000,
  beamAngle: 120,

  dimmable: true,
  motionSensor: false,

  price: 7,
  currency: "EUR",

  unit: {
    bg: "л.м.",
    en: "l.m.",
  },

 image:
"/images/lighting/exterior/garden/orlo-led-4000k-ip65-12vdc-5m.jpg",
},
  {
    "id": "vivalux-viv003953",
    "name": "LED луна MONI LED · 8W · 3000K",
    "nameEn": "MONI LED recessed downlight · 8W · 3000K",
    "category": "interior",
    "subcategory": "downlights",
    "power": 8,
    "cct": "3000K",
    "voltage": "230V",
    "ip": "IP20",
    "price": 24,
    "image": "https://shop.vivalux.bg/cache/public/image-product-ebd83e47-003953-00.jpg",
    "marketingText": "Компактна луна с топла светлина за уютно осветление на жилищни помещения.",
    "marketingTextEn": "Compact warm-white downlight for welcoming residential spaces.",
    "currency": "EUR"
  },
  {
    "id": "vivalux-viv004758",
    "name": "LED луна KAPI LED · 5W · CCT · IP54",
    "nameEn": "KAPI LED recessed downlight · 5W · CCT · IP54",
    "category": "interior",
    "subcategory": "downlights",
    "power": 5,
    "cct": "CCT",
    "voltage": "230V",
    "ip": "IP54",
    "price": 25,
    "image": "https://shop.vivalux.bg/cache/public/image-product-ec268b9c-004758-00.jpg",
    "marketingText": "Луна за вграждане с избираема цветна температура и защита IP54.",
    "marketingTextEn": "Recessed downlight with selectable colour temperature and IP54 protection.",
    "currency": "EUR"
  },
  {
    "id": "vivalux-viv004610",
    "name": "LED плафониера ODEON LED · 38W · черен · CCT",
    "nameEn": "ODEON LED ceiling light · 38W · black · CCT",
    "category": "interior",
    "subcategory": "interiorCeiling",
    "power": 38,
    "cct": [
      "3000K",
      "4000K",
      "6400K"
    ],
    "voltage": "230V",
    "ip": "IP20",
    "price": 124,
    "image": "https://shop.vivalux.bg/cache/public/image-product-edda0e6d-004610-00.jpg",
    "marketingText": "Декоративна черна плафониера с избор на цветна температура за съвременен интериор.",
    "marketingTextEn": "Decorative black ceiling light with selectable colour temperature for contemporary interiors.",
    "currency": "EUR"
  },
  {
    "id": "vivalux-viv005149",
    "name": "Фасаден LED аплик DUBLIN · 8W · бял · 4000K · IP65",
    "nameEn": "DUBLIN LED outdoor wall light · 8W · white · 4000K · IP65",
    "category": "exterior",
    "subcategory": "exteriorWall",
    "power": 8,
    "cct": "4000K",
    "voltage": "230V",
    "ip": "IP65",
    "price": 51,
    "image": "https://shop.vivalux.bg/cache/public/image-product-1003b2be-005149-00.jpg",
    "marketingText": "Бял фасаден аплик с неутрална светлина и защита IP65 за външни пространства.",
    "marketingTextEn": "White outdoor wall light with neutral light and IP65 protection.",
    "currency": "EUR"
  },
  {
    "id": "vivalux-viv003428",
    "name": "LED панел GRANDO LED · 40W · 3200lm · 4000K",
    "nameEn": "GRANDO LED panel · 40W · 3200lm · 4000K",
    "category": "interior",
    "subcategory": "panels",
    "power": 40,
    "cct": "4000K",
    "ip": "IP20",
    "voltage": "230V",
    "price": 58,
    "image": "https://shop.vivalux.bg/cache/public/image-product-0e6a9b93-003428-00.jpg",
    "marketingText": "Квадратен панел 595 × 595 mm с равномерна неутрална светлина за офиси и окачени тавани.",
    "marketingTextEn": "Square 595 × 595 mm panel with even neutral light for offices and suspended ceilings.",
    "currency": "EUR"
  },
  {
    "id": "vivalux-viv004698",
    "name": "Фасаден аплик APOLLO LED · 2×5W · бял · 4000K",
    "nameEn": "APOLLO LED outdoor wall light · 2×5W · white · 4000K",
    "category": "exterior",
    "subcategory": "exteriorWall",
    "power": 10,
    "cct": "4000K",
    "ip": "IP54",
    "voltage": "230V",
    "price": 60,
    "image": "https://shop.vivalux.bg/cache/public/image-product-32b12ae2-004698-00.jpg",
    "marketingText": "Бял алуминиев аплик с декоративно фасадно осветление и защита IP54.",
    "marketingTextEn": "White aluminium wall light for decorative facade lighting with IP54 protection.",
    "currency": "EUR"
  },
  {
    "id": "vivalux-vera-9w",
    "name": "LED луна VERA LED · 9W · CCT · IP54",
    "nameEn": "VERA LED recessed downlight · 9W · CCT · IP54",
    "category": "interior",
    "subcategory": "downlights",
    "price": 25,
    "currency": "EUR",
    "image": "https://vivalux.bg/upload/product/photo/004754-00.jpg",
    "marketingText": "Компактна кръгла луна с избор на цветна температура.",
    "marketingTextEn": "Compact round downlight with selectable colour temperature.",
    "power": 9,
    "ip": "IP54"
  },
  {
    "id": "vivalux-vera-12w",
    "name": "LED луна VERA LED · 12W · CCT · IP54",
    "nameEn": "VERA LED recessed downlight · 12W · CCT · IP54",
    "category": "interior",
    "subcategory": "downlights",
    "price": 26,
    "currency": "EUR",
    "image": "https://vivalux.bg/upload/product/photo/004755-00.jpg",
    "marketingText": "Кръгла луна за вграждане с влагозащита.",
    "marketingTextEn": "Moisture-protected round recessed downlight.",
    "power": 12,
    "ip": "IP54"
  },
  {
    "id": "vivalux-vera-18w",
    "name": "LED луна VERA LED · 18W · CCT · IP54",
    "nameEn": "VERA LED recessed downlight · 18W · CCT · IP54",
    "category": "interior",
    "subcategory": "downlights",
    "price": 28,
    "currency": "EUR",
    "image": "https://vivalux.bg/upload/product/photo/004756-00.jpg",
    "marketingText": "Луна с избор на светлина за по-големи помещения.",
    "marketingTextEn": "Selectable light colour for larger rooms.",
    "power": 18,
    "ip": "IP54"
  },
  {
    "id": "vivalux-vera-24w",
    "name": "LED луна VERA LED · 24W · CCT · IP54",
    "nameEn": "VERA LED recessed downlight · 24W · CCT · IP54",
    "category": "interior",
    "subcategory": "downlights",
    "price": 31,
    "currency": "EUR",
    "image": "https://vivalux.bg/upload/product/photo/004757-00.jpg",
    "marketingText": "Мощна кръгла луна за равномерно осветление.",
    "marketingTextEn": "Powerful round downlight for even illumination.",
    "power": 24,
    "ip": "IP54"
  },
  {
    "id": "vivalux-kapi-18w",
    "name": "LED луна KAPI LED · 18W · CCT · IP54",
    "nameEn": "KAPI LED recessed downlight · 18W · CCT · IP54",
    "category": "interior",
    "subcategory": "downlights",
    "price": 29,
    "currency": "EUR",
    "image": "https://vivalux.bg/upload/product/photo/004761-00.jpg",
    "marketingText": "Квадратна луна с избираема цветна температура.",
    "marketingTextEn": "Square downlight with selectable colour temperature.",
    "power": 18,
    "ip": "IP54"
  },
  {
    "id": "vivalux-gemini-15w",
    "name": "LED аплик GEMINI LED · 15W · черен · CCT",
    "nameEn": "GEMINI LED wall light · 15W · black · CCT",
    "category": "interior",
    "subcategory": "interiorWall",
    "price": 76,
    "currency": "EUR",
    "image": "https://vivalux.bg/upload/product/photo/004816-00.jpg",
    "marketingText": "Декоративен стенен акцент с избор на светлина.",
    "marketingTextEn": "Decorative wall accent with selectable light colour.",
    "power": 15
  },
  {
    "id": "vivalux-gemini-19w",
    "name": "LED аплик GEMINI LED · 19W · черен · CCT",
    "nameEn": "GEMINI LED wall light · 19W · black · CCT",
    "category": "interior",
    "subcategory": "interiorWall",
    "price": 85,
    "currency": "EUR",
    "image": "https://vivalux.bg/upload/product/photo/004817-00.jpg",
    "marketingText": "Черен аплик за модерни интериори.",
    "marketingTextEn": "Black wall light for modern interiors.",
    "power": 19
  },
  {
    "id": "vivalux-gemini-22w",
    "name": "LED аплик GEMINI LED · 22W · черен · CCT",
    "nameEn": "GEMINI LED wall light · 22W · black · CCT",
    "category": "interior",
    "subcategory": "interiorWall",
    "price": 113,
    "currency": "EUR",
    "image": "https://vivalux.bg/upload/product/photo/004818-00.jpg",
    "marketingText": "Изразителен декоративен акцент за стена.",
    "marketingTextEn": "Distinctive decorative wall accent.",
    "power": 22
  },
  {
    "id": "vivalux-pleada-36w",
    "name": "LED плафониера PLEADA LED · 36W · RGB · дистанционно",
    "nameEn": "PLEADA LED ceiling light · 36W · RGB · remote",
    "category": "interior",
    "subcategory": "interiorCeiling",
    "price": 118,
    "currency": "EUR",
    "image": "https://vivalux.bg/upload/product/photo/004815-00.jpg",
    "marketingText": "Цветно и регулируемо осветление с дистанционно.",
    "marketingTextEn": "Colourful adjustable lighting with remote control.",
    "power": 36
  },
  {
    "id": "vivalux-nebula-chrome",
    "name": "LED плафониера NEBULA LED · 12–24W · хром · CCT",
    "nameEn": "NEBULA LED ceiling light · 12–24W · chrome · CCT",
    "category": "interior",
    "subcategory": "interiorCeiling",
    "price": 73,
    "currency": "EUR",
    "image": "https://vivalux.bg/upload/product/photo/004814-00.jpg",
    "marketingText": "Плафониера с избор на мощност и цветна температура.",
    "marketingTextEn": "Ceiling light with selectable output and colour temperature."
  },
  {
    "id": "vivalux-nebula-black",
    "name": "LED плафониера NEBULA LED · 12–24W · черен · CCT",
    "nameEn": "NEBULA LED ceiling light · 12–24W · black · CCT",
    "category": "interior",
    "subcategory": "interiorCeiling",
    "price": 71,
    "currency": "EUR",
    "image": "https://vivalux.bg/upload/product/photo/004813-00.jpg",
    "marketingText": "Черен плафон с настройки на мощността и светлината.",
    "marketingTextEn": "Black ceiling fixture with adjustable output and light colour."
  },
  {
    "id": "vivalux-siri-18w",
    "name": "LED плафон SIRI LED · 18W · CCT · IP44",
    "nameEn": "SIRI LED ceiling light · 18W · CCT · IP44",
    "category": "interior",
    "subcategory": "interiorCeiling",
    "price": 46,
    "currency": "EUR",
    "image": "https://vivalux.bg/upload/product/photo/004809-00.jpg",
    "marketingText": "Плафон с два ринга и влагозащита.",
    "marketingTextEn": "Twin-ring moisture-protected ceiling light.",
    "power": 18,
    "ip": "IP44"
  },
  {
    "id": "vivalux-siri-24w",
    "name": "LED плафон SIRI LED · 24W · CCT · IP44",
    "nameEn": "SIRI LED ceiling light · 24W · CCT · IP44",
    "category": "interior",
    "subcategory": "interiorCeiling",
    "price": 49,
    "currency": "EUR",
    "image": "https://vivalux.bg/upload/product/photo/004810-00.jpg",
    "marketingText": "Двоен ринг за функционално таванно осветление.",
    "marketingTextEn": "Twin-ring fixture for functional ceiling lighting.",
    "power": 24,
    "ip": "IP44"
  },
  {
    "id": "vivalux-siri-32w",
    "name": "LED плафон SIRI LED · 32W · CCT · IP44",
    "nameEn": "SIRI LED ceiling light · 32W · CCT · IP44",
    "category": "interior",
    "subcategory": "interiorCeiling",
    "price": 54,
    "currency": "EUR",
    "image": "https://vivalux.bg/upload/product/photo/004811-00.jpg",
    "marketingText": "Мощен плафон с два ринга и избор на светлина.",
    "marketingTextEn": "Powerful twin-ring ceiling light with selectable light colour.",
    "power": 32,
    "ip": "IP44"
  },
  {
    "id": "vivalux-feel-43w",
    "name": "LED полилей FEEL LED · 43W · CCT",
    "nameEn": "FEEL LED chandelier · 43W · CCT",
    "category": "interior",
    "subcategory": "chandeliers",
    "price": 152,
    "currency": "EUR",
    "image": "https://vivalux.bg/upload/product/photo/004614-00.jpg",
    "marketingText": "Декоративен полилей с избираема цветна температура.",
    "marketingTextEn": "Decorative chandelier with selectable colour temperature.",
    "power": 43
  },
  {
    "id": "vivalux-lunar-10w",
    "name": "LED аплик LUNAR LED · 10W · SR12 · IP54",
    "nameEn": "LUNAR LED wall light · 10W · SR12 · IP54",
    "category": "commonAreas",
    "subcategory": "commonWall",
    "price": 56,
    "currency": "EUR",
    "image": "https://vivalux.bg/upload/product/photo/004338-00.jpg",
    "marketingText": "Аплик с инфрачервен сензор и неутрална светлина.",
    "marketingTextEn": "Wall light with infrared motion sensor and neutral light.",
    "power": 10,
    "ip": "IP54",
    "motionSensor": true,
    "cct": "4000K",
    "voltage": "230V"
  },
  {
    "id": "vivalux-salve-18",
    "name": "Евакуационна табела SALVE LED · 1,8W",
    "nameEn": "SALVE LED emergency exit sign · 1.8W",
    "category": "emergency",
    "subcategory": "emergency",
    "price": 45,
    "currency": "EUR",
    "image": "https://vivalux.bg/upload/product/photo/004031-00.jpg",
    "marketingText": "LED табела за обозначаване на евакуационни маршрути.",
    "marketingTextEn": "LED sign for identifying evacuation routes.",
    "power": 1.8
  },
  {
    "id": "vivalux-racer-l-5w",
    "name": "Аварийно тяло RACER LED-L · 5W",
    "nameEn": "RACER LED-L emergency light · 5W",
    "category": "emergency",
    "subcategory": "emergency",
    "price": 41,
    "currency": "EUR",
    "image": "https://vivalux.bg/upload/product/photo/004033-00.jpg",
    "marketingText": "Аварийно осветително тяло с акумулаторна батерия.",
    "marketingTextEn": "Emergency lighting fixture with rechargeable battery.",
    "power": 5
  },
  {
    "id": "vivalux-tl907-wh",
    "name": "Релсов спот TL907 LUX · бял · GU10",
    "nameEn": "TL907 LUX track spotlight · white · GU10",
    "category": "interior",
    "subcategory": "track",
    "price": 44,
    "currency": "EUR",
    "image": "https://vivalux.bg/upload/product/photo/004538-00.jpg",
    "marketingText": "Бял спот за съвместима релсова система.",
    "marketingTextEn": "White spotlight for a compatible track system.",
    "socket": "GU10"
  },
  {
    "id": "vivalux-tl905-bk",
    "name": "Релсов полилей TL905 LUX · 200 mm · черен · GU10",
    "nameEn": "TL905 LUX track pendant · 200 mm · black · GU10",
    "category": "interior",
    "subcategory": "track",
    "price": 53,
    "currency": "EUR",
    "image": "https://vivalux.bg/upload/product/photo/004398-00.jpg",
    "marketingText": "Черен висящ осветител за съвместима релса.",
    "marketingTextEn": "Black pendant fixture for a compatible track.",
    "socket": "GU10"
  },
];
