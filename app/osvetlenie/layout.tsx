import type { Metadata } from "next";
import { business } from "@/lib/business";

const title = "Монтаж на осветителни тела в София – Vivalux";
const description = "Монтаж на полилеи, плафони, аплици, LED лунички и осветление в София. Монтираме ваши тела или доставяме Vivalux с монтаж. Вижте модели и цени.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/osvetlenie" },
  openGraph: {
    title: title + " | Sensor Build",
    description,
    url: "/osvetlenie",
    type: "website",
    locale: "bg_BG",
    siteName: business.name,
    images: [{ url: "/images/lighting/hero-1.jpg", alt: "Осветление и монтаж – Sensor Build" }],
  },
  twitter: {
    card: "summary_large_image",
    title: title + " | Sensor Build",
    description,
    images: ["/images/lighting/hero-1.jpg"],
  },
};

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": business.url + "/osvetlenie#service",
  name: "Монтаж на осветителни тела в София",
  serviceType: "Монтаж и доставка на осветителни тела",
  description,
  url: business.url + "/osvetlenie",
  image: business.url + "/images/lighting/hero-1.jpg",
  provider: {
    "@type": "Organization",
    name: business.name,
    url: business.url,
    telephone: business.phoneE164,
  },
  areaServed: { "@type": "City", name: "София" },
};

export default function LightingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="-mt-[110px] md:-mt-[120px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service).replace(/</g, "\\u003c") }} />
      {children}
    </div>
  );
}
