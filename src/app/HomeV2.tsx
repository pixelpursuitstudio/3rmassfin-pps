"use client";

import { useEffect, useRef, useState } from "react";

const PHONE_DISPLAY = "+91 9137353728";
const PHONE_HREF = "tel:+919137353728";
const PHONE2_HREF = "tel:+918828869984";
const WHATSAPP_HREF = "https://wa.me/918828869984";
const EMAIL = "sales@3rmassfin.com";
const BROCHURE_HREF =
  "https://brandbucketmedia.com/review/3rmasfin/assets/frontweb/images/brochure.pdf";

const NAV_LINKS = [
  { label: "Home", href: "#top", nav: "top" },
  { label: "About Us", href: "#about", nav: "about" },
  { label: "Products", href: "#products", nav: "products" },
  { label: "Gallery", href: "#gallery", nav: "gallery" },
  { label: "Contact Us", href: "#contact", nav: "contact" },
] as const;

const SECTION_IDS = [
  "top",
  "finder",
  "products",
  "clients",
  "case-studies",
  "trial",
  "ways",
  "gallery",
  "industries",
  "about",
  "contact",
];
const SECTION_ALIAS: Record<string, string> = { finder: "products" };

const MEGA_MENU: { heading: string; href: string; items: string[] }[] = [
  {
    heading: "Vibratory Finishing Machines",
    href: "#products",
    items: [
      "Bowl Vibratory Finishing Machine with Manual Separation",
      "Bowl Vibratory Finishing Machine with Auto Separation",
      "Bowl Vibratory Finishing Machine with 100 percent Separation",
      "Rectangular Vibratory Finishing Machine",
      "Bowl Type Steel Ball Burnishing Machine",
      "Rapid Ball Burnishing Machine",
    ],
  },
  {
    heading: "Centrifugal Finishing Machines",
    href: "#products",
    items: [
      "Centrifugal Barrel finishing Machines",
      "Centrifugal Disc Finishing Machines",
      "Centrifugal Disc Finishing Machine with Automation",
      "Zero Gap Centrifugal Disc Finishing Machine",
      "3-in-1 Eco Mini Centrifugal Disc Finishing Machine",
    ],
  },
  {
    heading: "Magnetic Finishing Machines",
    href: "#products",
    items: ["Stand Alone Magnetic Polisher", "Automatic Magnetic Polisher"],
  },
  { heading: "Drag Finishing Machines", href: "#products", items: [] },
  {
    heading: "Plasma Polishing Machines",
    href: "#products",
    items: ["Plasma Polishing Machine"],
  },
  { heading: "Dry Electropolishing Machine", href: "#products", items: [] },
  {
    heading: "Part Washing and Drying Machines",
    href: "#products",
    items: [
      "High Pressure Water Washing and Drying",
      "Ultra Sonic Cleaning Machine",
      "Steam Cleaner",
    ],
  },
  {
    heading: "Driers",
    href: "#products",
    items: ["Vibratory Drier", "Centrifugal Drier"],
  },
  { heading: "Accessories", href: "#consumables", items: [] },
  {
    heading: "Consumables",
    href: "#consumables",
    items: ["Finishing Compounds", "Finishing Media"],
  },
  { heading: "Case Studies", href: "#case-studies", items: [] },
];

type HeroSlide = { src: string; alt: string; title: string; sub: string };

const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/hero-vibratory.webp",
    alt: "Rectangular Vibratory Finishing Machine",
    title: "Rectangular Vibratory Finishing Machine",
    sub: "Deburring and polishing of bigger, longer parts",
  },
  {
    src: "/images/hero-centrifugal.webp",
    alt: "Centrifugal Disc Finishing Machine",
    title: "Centrifugal Disc Finishing Machine",
    sub: "10 to 30 times the speed of vibratory finishers",
  },
  {
    src: "/images/hero-drag.webp",
    alt: "Drag Finishing Machine",
    title: "Drag Finishing Machine",
    sub: "Implants, turbine blades and complex geometry",
  },
  {
    src: "/images/hero-plasma.webp",
    alt: "Plasma Polishing Machine",
    title: "Plasma Polishing Machine",
    sub: "Polishing, deburring and cleaning in one process",
  },
  {
    src: "/images/hero-electropolishing.webp",
    alt: "Dry Electropolishing Machine",
    title: "Dry Electropolishing Machine",
    sub: "DLyte systems with partner GPA Innova",
  },
];

type PickerItem = {
  name: string;
  src: string;
  alt: string;
  m: string;
  why: string;
  also: string;
};

const PICKER: PickerItem[] = [
  {
    name: "Deburring",
    src: "/images/machine-centrifugal.webp",
    alt: "Centrifugal Disc Finishing Machines",
    m: "Centrifugal Disc Finishing Machines",
    why: "Parts and media roll against each other in a spinning disc drum, which removes burrs at 10 to 30 times the speed of vibratory finishing.",
    also: "Rectangular Vibratory Finishing Machine, for bigger and longer parts",
  },
  {
    name: "Polishing",
    src: "/images/machine-magnetic.webp",
    alt: "Stand Alone Magnetic Polisher",
    m: "Stand Alone Magnetic Polisher",
    why: "A strong magnetic field polishes many small components in one batch, including stainless steel and decorative parts.",
    also: "Drag Finishing Machines, for delicate parts with complex geometry",
  },
  {
    name: "Descaling",
    src: "/images/machine-vibratory.webp",
    alt: "Rectangular Vibratory Finishing Machine",
    m: "Rectangular Vibratory Finishing Machine",
    why: "Vibratory finishing with a descaling compound takes off surface scale, so later plating has clean metal to hold on to.",
    also: "Finishing Compounds, with grades for heavy descaling of ferrous metal",
  },
  {
    name: "Mirror finishing",
    src: "/images/machine-electropolishing.webp",
    alt: "Dry Electropolishing Machine",
    m: "Dry Electropolishing Machine",
    why: "DLyte gives a consistent mirror-like finish without liquid electrolyte, and protects tight tolerances.",
    also: "Bowl Type Steel Ball Burnishing Machine, for bright decorative metal parts",
  },
  {
    name: "De-oiling and cleaning",
    src: "/images/machine-washing.webp",
    alt: "High Pressure Water Washing and Drying",
    m: "High Pressure Water Washing and Drying",
    why: "Cleans and dries parts that must meet strict cleanliness specifications, in batch or conveyor layouts.",
    also: "Ultra Sonic Cleaning Machine, or a Steam Cleaner",
  },
  {
    name: "Drying",
    src: "/images/machine-drier.webp",
    alt: "Vibratory Drier",
    m: "Vibratory Drier",
    why: "Heated maize grain dries parts straight after wet finishing, so they do not oxidise.",
    also: "Centrifugal Drier",
  },
];

const PRODUCT_CARDS = [
  {
    src: "/images/machine-vibratory.webp",
    alt: "Vibratory Finishing Machines",
    title: "Vibratory Finishing Machines",
    desc: "Bowl and tub machines for deburring, polishing and ball burnishing.",
    cta: "View 6 machines",
  },
  {
    src: "/images/machine-centrifugal.webp",
    alt: "Centrifugal Finishing Machines",
    title: "Centrifugal Finishing Machines",
    desc: "Disc and barrel machines for fast, high-energy finishing.",
    cta: "View 5 machines",
  },
  {
    src: "/images/machine-magnetic.webp",
    alt: "Magnetic Finishing Machines",
    title: "Magnetic Finishing Machines",
    desc: "Batch polishing of small and precision parts.",
    cta: "View 2 machines",
  },
  {
    src: "/images/machine-drag.webp",
    alt: "Drag Finishing Machines",
    title: "Drag Finishing Machines",
    desc: "For delicate parts and very strong materials.",
    cta: "View machine",
  },
  {
    src: "/images/machine-plasma.webp",
    alt: "Plasma Polishing Machines",
    title: "Plasma Polishing Machines",
    desc: "Smooths, deburrs and leaves a passivation layer.",
    cta: "View machine",
  },
  {
    src: "/images/machine-electropolishing.webp",
    alt: "Dry Electropolishing Machine",
    title: "Dry Electropolishing Machine",
    desc: "DLyte systems from our partner GPA Innova.",
    cta: "View machine",
  },
  {
    src: "/images/machine-washing.webp",
    alt: "Part Washing and Drying Machines",
    title: "Part Washing and Drying Machines",
    desc: "High pressure, ultrasonic and steam cleaning.",
    cta: "View 3 machines",
  },
  {
    src: "/images/machine-drier.webp",
    alt: "Driers",
    title: "Driers",
    desc: "Vibratory and centrifugal drying after wet finishing.",
    cta: "View 2 machines",
  },
];

const CONSUMABLE_CARDS = [
  {
    src: "/images/media-ceramic.webp",
    alt: "Finishing Media",
    title: "Finishing Media",
    desc: "Ceramic, plastic, porcelain, zirconium, steel and dry media.",
    cta: "Order media",
  },
  {
    src: "/images/compounds.webp",
    alt: "Finishing Compounds",
    title: "Finishing Compounds",
    desc: "For deburring, descaling, polishing and rust prevention.",
    cta: "Order compounds",
  },
];

const CLIENT_LOGOS = [
  { src: "/images/client-gesco-healthcare.webp", alt: "GESCO Healthcare" },
  { src: "/images/client-hindustan-pencils.webp", alt: "Hindustan Pencils" },
  { src: "/images/client-sansera.webp", alt: "Sansera" },
  { src: "/images/client-jayon-implants.webp", alt: "Jayon Implants" },
  { src: "/images/client-schoch.webp", alt: "Schoch" },
  { src: "/images/client-meril.webp", alt: "Meril" },
  { src: "/images/client-hawkins.webp", alt: "Hawkins" },
  {
    src: "/images/client-indian-institute-of-science-bangalore.webp",
    alt: "Indian Institute of Science, Bangalore",
  },
  { src: "/images/client-nebula-surgical.webp", alt: "Nebula Surgical" },
  { src: "/images/client-brakes-india.webp", alt: "Brakes India" },
  { src: "/images/client-bharat-forge.webp", alt: "Bharat Forge" },
  { src: "/images/client-hal.webp", alt: "HAL" },
  { src: "/images/client-ifb.webp", alt: "IFB" },
  { src: "/images/client-wendt.webp", alt: "Wendt" },
];

const GALLERY = [
  {
    src: "/images/gallery-steel.webp",
    alt: "Pipe bend, stainless steel, after finishing",
    material: "Stainless steel",
    part: ", pipe bend",
  },
  {
    src: "/images/gallery-copper.webp",
    alt: "Bottle body, copper, after finishing",
    material: "Copper",
    part: ", bottle body",
  },
  {
    src: "/images/gallery-silver.webp",
    alt: "Signet ring, silver, after finishing",
    material: "Silver",
    part: ", signet ring",
  },
  {
    src: "/images/gallery-brass.webp",
    alt: "Decorative bowl, brass, after finishing",
    material: "Brass",
    part: ", decorative bowl",
  },
  {
    src: "/images/gallery-gold.webp",
    alt: "Filigree pendant, gold, after finishing",
    material: "Gold",
    part: ", filigree pendant",
  },
  {
    src: "/images/gallery-titanium.webp",
    alt: "Implant plates, titanium, after finishing",
    material: "Titanium",
    part: ", implant plates",
  },
];

const INDUSTRIES = [
  "Additive manufacturing",
  "Aerospace",
  "Automotive",
  "Transmission parts",
  "Foundry",
  "Chain manufacturers",
  "Plastics processors",
  "Painting and coating",
  "Machine and systems engineering",
  "Medical implants",
  "Coins",
  "Forging",
  "Jewellery",
  "Steel construction",
  "Stamping",
  "Tooling",
  "Natural stone",
];

const FOOTER_COLUMNS = [
  {
    title: "Products",
    links: [
      "Vibratory Finishing Machines",
      "Centrifugal Finishing Machines",
      "Magnetic Finishing Machines",
      "Drag Finishing Machines",
    ],
    href: "#products",
  },
  {
    title: "More products",
    links: [
      "Plasma Polishing Machines",
      "Dry Electropolishing Machine",
      "Part Washing and Drying Machines",
      "Driers",
    ],
    href: "#products",
  },
  {
    title: "Company",
    links: [
      { label: "Home", href: "#top" },
      { label: "About Us", href: "#about" },
      { label: "Gallery", href: "#gallery" },
      { label: "Contact Us", href: "#contact" },
    ],
  },
];

const btn: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: 52,
  padding: "0 26px",
  boxSizing: "border-box",
  borderRadius: 4,
  background: "#004A77",
  color: "#FFFFFF",
  fontSize: 17,
  fontWeight: 600,
  textDecoration: "none",
  whiteSpace: "nowrap",
};

const btn2: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: 52,
  padding: "0 24px",
  boxSizing: "border-box",
  borderRadius: 4,
  border: "1.5px solid #9DB0BD",
  background: "#FFFFFF",
  color: "#004A77",
  fontSize: 17,
  fontWeight: 600,
  textDecoration: "none",
  whiteSpace: "nowrap",
  gap: 10,
};

const h2: React.CSSProperties = {
  margin: 0,
  fontFamily: "var(--font-heading)",
  fontWeight: 500,
  fontSize: "clamp(34px, 3.5vw, 50px)",
  lineHeight: 1.1,
  letterSpacing: "-0.015em",
  textWrap: "balance",
};

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.7-5.2A8.5 8.5 0 1 1 21 11.5z" />
      <path d="M9 8.8c0 3.4 2.8 6.2 6.2 6.2l1-1.8-2.2-1.1-.9.9a5 5 0 0 1-2.1-2.1l.9-.9L10.8 7.8z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#004A77"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#004A77"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function ArrowIcon({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={dir === "prev" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

function Header() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState("top");
  const headerRef = useRef<HTMLElement>(null);
  const megaBtnRef = useRef<HTMLButtonElement>(null);
  const mobileDetailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let at = "";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 170) {
          at = SECTION_ALIAS[id] || id;
        }
      }
      setCurrent(at);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenus = () => {
    setMegaOpen(false);
    if (mobileDetailsRef.current) mobileDetailsRef.current.open = false;
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const wasOpen = megaOpen;
      closeMenus();
      if (wasOpen) megaBtnRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  const navCurrent = (key: string) => (current === key ? "true" : undefined);

  return (
    <header
      ref={headerRef}
      className={scrolled ? "is-scrolled" : undefined}
      onMouseLeave={() => setMegaOpen(false)}
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        background: "#FFFFFF",
        borderBottom: "1px solid #DCE3E8",
      }}
    >
      <div
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          padding: "11px clamp(20px, 4.45vw, 64px)",
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        <a
          href="#top"
          aria-label="3R Massfin home"
          style={{ display: "block", flex: "none" }}
        >
          <img
            src="/images/logo.png"
            alt="3R Massfin"
            style={{ display: "block", height: 58, width: "auto" }}
          />
        </a>

        <nav
          className="wide"
          aria-label="Main"
          style={{ display: "flex", gap: 2, fontSize: 16 }}
        >
          {NAV_LINKS.map((l) =>
            l.nav === "products" ? (
              <button
                key={l.nav}
                type="button"
                className="nl"
                aria-expanded={megaOpen ? "true" : "false"}
                aria-current={navCurrent(l.nav)}
                onClick={() => setMegaOpen((v) => !v)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  minHeight: 48,
                  padding: "0 14px",
                  boxSizing: "border-box",
                  border: 0,
                  background: "transparent",
                  font: "inherit",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Products
                <ChevronIcon />
              </button>
            ) : (
              <a
                key={l.nav}
                href={l.href}
                className="nl"
                aria-current={navCurrent(l.nav)}
                onClick={closeMenus}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: 48,
                  padding: "0 14px",
                  boxSizing: "border-box",
                  fontWeight: 600,
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                }}
              >
                {l.label}
              </a>
            )
          )}
        </nav>

        <div
          className="wide"
          style={{ display: "flex", alignItems: "center", gap: 22 }}
        >
          <a
            href={PHONE_HREF}
            className="nl"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              minHeight: 48,
              color: "#0F2A3D",
              fontSize: 15,
              fontWeight: 600,
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            <PhoneIcon />
            <span>{PHONE_DISPLAY}</span>
          </a>
          <span className="mailw" style={{ display: "flex" }}>
            <a
              href={`mailto:${EMAIL}`}
              className="nl"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                minHeight: 48,
                color: "#0F2A3D",
                fontSize: 15,
                fontWeight: 600,
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              <EmailIcon />
              <span>{EMAIL}</span>
            </a>
          </span>
          <a
            href={BROCHURE_HREF}
            className="btn"
            style={{ ...btn, minHeight: 48, fontSize: 16, padding: "0 20px" }}
          >
            Download Brochure
          </a>
        </div>

        <details
          ref={mobileDetailsRef}
          className="small"
          style={{ position: "relative" }}
        >
          <summary
            style={{
              listStyle: "none",
              cursor: "pointer",
              alignItems: "center",
              display: "flex",
              minHeight: 48,
              padding: "0 18px",
              boxSizing: "border-box",
              border: "1.5px solid #9DB0BD",
              borderRadius: 4,
              color: "#004A77",
              fontWeight: 600,
            }}
          >
            Menu
          </summary>
          <div
            style={{
              position: "absolute",
              right: 0,
              top: 60,
              width: 280,
              padding: "12px 20px 20px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              background: "#FFFFFF",
              border: "1px solid #DCE3E8",
              borderRadius: 4,
              boxShadow: "0 16px 36px rgba(15,42,61,.16)",
            }}
          >
            {[
              { label: "Home", href: "#top", nav: "top" },
              { label: "About Us", href: "#about", nav: "about" },
              { label: "Products", href: "#products", nav: "products" },
              { label: "Gallery", href: "#gallery", nav: "gallery" },
              { label: "Contact Us", href: "#contact", nav: "contact" },
            ].map((l) => (
              <a
                key={l.nav}
                href={l.href}
                className="nl"
                aria-current={navCurrent(l.nav)}
                onClick={closeMenus}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: 48,
                  padding: "0 4px",
                  boxSizing: "border-box",
                  fontWeight: 600,
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                }}
              >
                {l.label}
              </a>
            ))}
            <a
              href={PHONE_HREF}
              className="nl"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                minHeight: 48,
                color: "#0F2A3D",
                fontSize: 15,
                fontWeight: 600,
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              <PhoneIcon />
              <span>{PHONE_DISPLAY}</span>
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="nl"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                minHeight: 48,
                color: "#0F2A3D",
                fontSize: 15,
                fontWeight: 600,
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              <EmailIcon />
              <span>{EMAIL}</span>
            </a>
            <a
              href={BROCHURE_HREF}
              className="btn"
              style={{ ...btn, marginTop: 8 }}
            >
              Download Brochure
            </a>
          </div>
        </details>
      </div>

      <div
        data-mega
        hidden={!megaOpen}
        className="wide"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "100%",
          background: "#FFFFFF",
          borderTop: "1px solid #DCE3E8",
          borderBottom: "1px solid #DCE3E8",
          boxShadow: "0 24px 40px rgba(15,42,61,.12)",
        }}
      >
        <div
          style={{
            maxWidth: 1440,
            margin: "0 auto",
            padding: "32px clamp(20px, 4.45vw, 64px) 14px",
            boxSizing: "border-box",
            columns: 4,
            columnGap: 40,
          }}
        >
          {MEGA_MENU.map((col) => (
            <div
              key={col.heading}
              style={{ breakInside: "avoid", paddingBottom: 20 }}
            >
              <a
                href={col.href}
                className="ml"
                onClick={closeMenus}
                style={{
                  display: "block",
                  padding: "4px 0",
                  color: "#0F2A3D",
                  fontSize: 16,
                  fontWeight: 600,
                  lineHeight: 1.35,
                  textDecoration: "none",
                }}
              >
                {col.heading}
              </a>
              {col.items.map((item) => (
                <a
                  key={item}
                  href={col.href}
                  className="ml"
                  onClick={closeMenus}
                  style={{
                    display: "block",
                    padding: "5px 0",
                    color: "#4A6072",
                    fontSize: 15,
                    lineHeight: 1.35,
                    textDecoration: "none",
                  }}
                >
                  {item}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}

function HeroCarousel() {
  const [now, setNow] = useState(0);
  const [playing, setPlaying] = useState(
    () =>
      typeof window === "undefined" ||
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const heldRef = useRef(false);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      if (still.matches) setPlaying(false);
    };
    still.addEventListener("change", onChange);
    return () => still.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      if (playing && !heldRef.current && !document.hidden) {
        setNow((n) => (n + 1) % HERO_SLIDES.length);
      }
    }, 5500);
    return () => clearInterval(id);
  }, [playing]);

  const pick = (i: number) => {
    setNow((i + HERO_SLIDES.length) % HERO_SLIDES.length);
    setPlaying(false);
  };

  const x0 = useRef(0);
  const y0 = useRef(0);

  return (
    <div
      role="region"
      aria-label="Featured machines"
      aria-roledescription="carousel"
      onMouseEnter={() => (heldRef.current = true)}
      onMouseLeave={() => (heldRef.current = false)}
      onTouchStart={(e) => {
        x0.current = e.touches[0].clientX;
        y0.current = e.touches[0].clientY;
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - x0.current;
        const dy = e.changedTouches[0].clientY - y0.current;
        if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
          pick(now + (dx < 0 ? 1 : -1));
        }
      }}
      style={{
        flex: "1.12 1 480px",
        minWidth: 0,
        boxSizing: "border-box",
        padding:
          "clamp(36px, 3.6vw, 56px) clamp(20px, 4.45vw, 64px) 22px clamp(20px, 3.4vw, 52px)",
        background: "#F5F7F9",
        boxShadow: "50vw 0 0 #F5F7F9",
        clipPath: "inset(0 -100vw 0 0)",
      }}
    >
      <div
        aria-live={playing ? "off" : "polite"}
        style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)" }}
      >
        {HERO_SLIDES.map((s, i) => (
          <figure
            key={s.title}
            className={
              "slide" +
              (i === now ? " is-active" : i < now ? " is-before" : "")
            }
            aria-hidden={i !== now ? "true" : "false"}
            style={{
              gridArea: "1 / 1",
              margin: 0,
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                height: "clamp(270px, 33vw, 460px)",
                position: "relative",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "50%",
                  bottom: -13,
                  width: "76%",
                  height: 32,
                  transform: "translateX(-50%)",
                  borderRadius: "50%",
                  background:
                    "radial-gradient(closest-side, rgba(15,42,61,.32), rgba(15,42,61,0))",
                }}
              />
              <img
                className="mach"
                src={s.src}
                alt={s.alt}
                style={{
                  position: "relative",
                  display: "block",
                  maxWidth: "94%",
                  maxHeight: "100%",
                  width: "auto",
                  height: "auto",
                }}
              />
            </div>
            <figcaption style={{ marginTop: 30, minHeight: 52 }}>
              <span style={{ display: "block", fontSize: 17, fontWeight: 600, lineHeight: 1.35 }}>
                {s.title}
              </span>
              <span style={{ display: "block", fontSize: 15, lineHeight: 1.45, color: "#4A6072" }}>
                {s.sub}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div
        style={{
          marginTop: 14,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 8,
        }}
      >
        {HERO_SLIDES.map((s, i) => (
          <button
            key={s.title}
            type="button"
            className="dot"
            aria-label={`Show ${s.title}`}
            aria-pressed={i === now ? "true" : "false"}
            onClick={() => pick(i)}
            style={{
              width: 36,
              height: 48,
              padding: 0,
              border: 0,
              background: "transparent",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
            }}
          >
            <span style={{ display: "block", width: "100%", height: 4 }} />
          </button>
        ))}
        <span style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center" }}>
          <button
            type="button"
            className="ctl"
            onClick={() => setPlaying((p) => !p)}
            style={{
              minHeight: 48,
              padding: "0 14px",
              border: 0,
              borderRadius: 4,
              background: "transparent",
              color: "#004A77",
              font: "inherit",
              fontSize: 16,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {playing ? "Pause" : "Play"}
          </button>
          <button
            type="button"
            className="ctl"
            aria-label="Previous machine"
            onClick={() => pick(now - 1)}
            style={{
              width: 48,
              height: 48,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 0,
              border: "1.5px solid #9DB0BD",
              borderRadius: 4,
              background: "#FFFFFF",
              color: "#004A77",
              cursor: "pointer",
            }}
          >
            <ArrowIcon dir="prev" />
          </button>
          <button
            type="button"
            className="ctl"
            aria-label="Next machine"
            onClick={() => pick(now + 1)}
            style={{
              width: 48,
              height: 48,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 0,
              border: "1.5px solid #9DB0BD",
              borderRadius: 4,
              background: "#FFFFFF",
              color: "#004A77",
              cursor: "pointer",
            }}
          >
            <ArrowIcon dir="next" />
          </button>
        </span>
      </div>
    </div>
  );
}

function ProcessPicker() {
  const [selected, setSelected] = useState(0);
  const d = PICKER[selected];

  return (
    <>
      <div
        role="group"
        aria-label="Choose a process"
        style={{ marginTop: "clamp(26px, 2.8vw, 38px)", display: "flex", flexWrap: "wrap", gap: 10 }}
      >
        {PICKER.map((p, i) => (
          <button
            key={p.name}
            type="button"
            className="chip"
            aria-pressed={i === selected ? "true" : "false"}
            onClick={() => setSelected(i)}
            style={{
              minHeight: 52,
              padding: "0 22px",
              borderRadius: 4,
              font: "inherit",
              fontSize: 17,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div
        aria-live="polite"
        style={{
          marginTop: 22,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "32px clamp(32px, 5vw, 80px)",
          background: "#FFFFFF",
          border: "1px solid #DCE3E8",
          borderRadius: 4,
          padding: "clamp(24px, 3.4vw, 48px)",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            flex: "1 1 400px",
            minWidth: 0,
            height: "clamp(230px, 24vw, 340px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src={d.src}
            alt={d.alt}
            style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
          />
        </div>
        <div style={{ flex: "1.1 1 400px", minWidth: 0 }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: "#4A6072" }}>
            We would start with
          </div>
          <h3
            style={{
              margin: "8px 0 0",
              fontFamily: "var(--font-heading)",
              fontWeight: 500,
              fontSize: "clamp(28px, 2.5vw, 36px)",
              lineHeight: 1.14,
            }}
          >
            <span>{d.m}</span>
          </h3>
          <p style={{ margin: "14px 0 0", color: "#4A6072", minHeight: 82 }}>
            <span>{d.why}</span>
          </p>
          <p style={{ margin: "16px 0 0", paddingTop: 16, borderTop: "1px solid #DCE3E8" }}>
            <span style={{ fontWeight: 600 }}>Also consider:</span> <span>{d.also}</span>
          </p>
          <div style={{ marginTop: 24 }}>
            <a href="#contact" className="btn" style={btn}>
              Try it on my part
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default function HomeV2() {
  return (
    <div
      style={{
        minWidth: 0,
        background: "#FFFFFF",
        color: "#0F2A3D",
        fontFamily: "var(--font-body)",
        fontSize: 17,
        lineHeight: 1.6,
      }}
    >
      <Header />
      <main>
        <section id="top" style={{ background: "#FFFFFF" }}>
          <div
            style={{
              maxWidth: 1440,
              margin: "0 auto",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "stretch",
            }}
          >
            <div
              style={{
                flex: "1 1 480px",
                minWidth: 0,
                boxSizing: "border-box",
                padding: "clamp(44px, 5vw, 72px) clamp(20px, 4.45vw, 64px)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 26,
              }}
            >
              <h1
                style={{
                  margin: 0,
                  fontFamily: "var(--font-heading)",
                  fontWeight: 500,
                  fontSize: "clamp(42px, 4.9vw, 70px)",
                  lineHeight: 1.04,
                  letterSpacing: "-0.022em",
                  textWrap: "balance",
                }}
              >
                Deburring and polishing machines, proven on your parts
              </h1>
              <p style={{ margin: 0, maxWidth: 540, fontSize: "clamp(18px, 1.4vw, 20px)", lineHeight: 1.55, color: "#4A6072" }}>
                Send us sample parts for a free trial. We find the right process, then document it in a report that comes with your machine.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
                <a href="#contact" className="btn" style={btn}>
                  Book a free trial
                </a>
                <a href={WHATSAPP_HREF} className="btn2" style={btn2}>
                  <WhatsAppIcon />
                  <span>WhatsApp us</span>
                </a>
              </div>
            </div>

            <HeroCarousel />
          </div>
        </section>

        <section style={{ borderTop: "1px solid #DCE3E8", borderBottom: "1px solid #DCE3E8", background: "#FFFFFF" }}>
          <div
            style={{
              maxWidth: 1440,
              margin: "0 auto",
              padding: "0 clamp(20px, 4.45vw, 64px)",
              boxSizing: "border-box",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            {[
              ["100%", "In-House Design"],
              ["ISO 9001:2015", "Certified"],
              ["PAN-India", "Service Network"],
              ["Free trial", "With a process report"],
            ].map(([big, small]) => (
              <div
                key={big}
                style={{ flex: "1 1 240px", padding: "24px 0", display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}
              >
                <span style={{ fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: 25, lineHeight: 1.2, color: "#004A77" }}>
                  {big}
                </span>
                <span style={{ fontSize: 16, color: "#4A6072" }}>{small}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="finder" style={{ background: "#F5F7F9", padding: "clamp(52px, 4.5vw, 65px) 0" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 4.45vw, 64px)", boxSizing: "border-box" }}>
            <h2 style={h2}>What does your part need?</h2>
            <ProcessPicker />
          </div>
        </section>

        <section id="products" style={{ background: "#FFFFFF", padding: "clamp(52px, 4.5vw, 65px) 0" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 4.45vw, 64px)", boxSizing: "border-box" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "18px 40px" }}>
              <h2 style={h2}>Our machines</h2>
              <a href={BROCHURE_HREF} style={{ display: "inline-flex", alignItems: "center", minHeight: 48, fontWeight: 600, textUnderlineOffset: 4 }}>
                Download Brochure
              </a>
            </div>
            <div
              className="pg"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
                gap: 24,
                marginTop: "clamp(28px, 3vw, 44px)",
              }}
            >
              {PRODUCT_CARDS.map((p) => (
                <a
                  key={p.title}
                  href="#products"
                  className="lift"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    background: "#FFFFFF",
                    border: "1px solid #DCE3E8",
                    borderRadius: 4,
                    padding: "26px 24px 22px",
                    boxSizing: "border-box",
                    color: "#0F2A3D",
                    textDecoration: "none",
                  }}
                >
                  <span style={{ height: 190, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
                    <img src={p.src} alt={p.alt} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
                  </span>
                  <span style={{ display: "block", marginTop: 24, fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: 23, lineHeight: 1.2 }}>
                    {p.title}
                  </span>
                  <span style={{ display: "block", marginTop: 8, fontSize: 16, lineHeight: 1.5, color: "#4A6072" }}>
                    {p.desc}
                  </span>
                  <span style={{ display: "block", marginTop: "auto", paddingTop: 16, fontSize: 16, fontWeight: 600, color: "#0070AD" }}>
                    {p.cta}
                  </span>
                </a>
              ))}
            </div>
            <div id="consumables" style={{ marginTop: 24, display: "flex", flexWrap: "wrap", gap: 24 }}>
              {CONSUMABLE_CARDS.map((c) => (
                <a
                  key={c.title}
                  href="#contact"
                  className="lift"
                  style={{
                    flex: "1 1 440px",
                    minWidth: 0,
                    display: "flex",
                    background: "#FFFFFF",
                    border: "1px solid #DCE3E8",
                    borderRadius: 4,
                    overflow: "hidden",
                    color: "#0F2A3D",
                    textDecoration: "none",
                  }}
                >
                  <img src={c.src} alt={c.alt} style={{ flex: "none", width: "42%", height: 210, objectFit: "cover" }} />
                  <span style={{ flex: 1, padding: 24, boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
                    <span style={{ fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: 23, lineHeight: 1.2 }}>
                      {c.title}
                    </span>
                    <span style={{ marginTop: 8, fontSize: 16, lineHeight: 1.5, color: "#4A6072" }}>{c.desc}</span>
                    <span style={{ marginTop: "auto", paddingTop: 14, fontSize: 16, fontWeight: 600, color: "#0070AD" }}>
                      {c.cta}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="clients" style={{ background: "#FFFFFF", padding: "0 0", paddingBottom: "clamp(52px, 4.5vw, 65px)" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 4.45vw, 64px)", boxSizing: "border-box" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "28px clamp(40px, 5vw, 72px)", alignItems: "flex-start" }}>
              <div style={{ flex: "1 1 260px" }}>
                <h2 style={h2}>Our Clients</h2>
                <p style={{ margin: "14px 0 0", color: "#4A6072", maxWidth: 320 }}>
                  Manufacturers, implant makers and research institutes across India.
                </p>
              </div>
              <div
                style={{
                  flex: "3 1 560px",
                  minWidth: 0,
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(112px, 45%), 1fr))",
                  borderTop: "1px solid #DCE3E8",
                  borderLeft: "1px solid #DCE3E8",
                }}
              >
                {CLIENT_LOGOS.map((c) => (
                  <div
                    key={c.alt}
                    style={{
                      height: 108,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRight: "1px solid #DCE3E8",
                      borderBottom: "1px solid #DCE3E8",
                    }}
                  >
                    <img src={c.src} alt={c.alt} style={{ width: 108, height: 80, objectFit: "contain" }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="case-studies" style={{ background: "#F5F7F9", padding: "clamp(52px, 4.5vw, 65px) 0" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 4.45vw, 64px)", boxSizing: "border-box" }}>
            <h2 style={h2}>What our customers got</h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))",
                gap: 24,
                marginTop: "clamp(28px, 3vw, 44px)",
              }}
            >
              <article style={{ background: "#FFFFFF", border: "1px solid #DCE3E8", borderRadius: 4, padding: "clamp(24px, 2.8vw, 40px)", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
                <div style={{ height: 190, display: "flex", alignItems: "center", justifyContent: "center", gap: 20 }}>
                  <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 20 }}>
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16 }}>
                        <span style={{ fontWeight: 600 }}>Rejected before</span>
                        <span style={{ fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: "clamp(36px, 3.6vw, 52px)", lineHeight: 1, color: "#B04308", fontVariantNumeric: "tabular-nums" }}>
                          40%
                        </span>
                      </div>
                      <div style={{ marginTop: 12, height: 18, background: "#F5F7F9" }}>
                        <div style={{ width: "100%", height: 18, background: "#F26A1B" }} />
                      </div>
                    </div>
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16 }}>
                        <span style={{ fontWeight: 600 }}>Rejected after</span>
                        <span style={{ fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: "clamp(36px, 3.6vw, 52px)", lineHeight: 1, color: "#004A77", fontVariantNumeric: "tabular-nums" }}>
                          5 to 8%
                        </span>
                      </div>
                      <div style={{ marginTop: 12, height: 18, background: "#F5F7F9" }}>
                        <div style={{ width: "20%", height: 18, background: "#004A77" }} />
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: 26, fontSize: 15, fontWeight: 600, color: "#4A6072" }}>Chain and sprocket manufacturer</div>
                <h3 style={{ margin: "8px 0 0", fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: 27, lineHeight: 1.18 }}>
                  Rejection cut from 40% to 5 to 8%
                </h3>
                <p style={{ margin: "12px 0 0", color: "#4A6072" }}>
                  Poor descaling made the plating peel. A new process and new machines fixed it.
                </p>
              </article>

              <article style={{ background: "#FFFFFF", border: "1px solid #DCE3E8", borderRadius: 4, padding: "clamp(24px, 2.8vw, 40px)", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
                <div style={{ height: 190, display: "flex", alignItems: "center", justifyContent: "center", gap: 20 }}>
                  <span style={{ flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                    <img src="/images/case-cover-before.webp" alt="Engine cover before finishing" style={{ width: "100%", height: 130, objectFit: "contain" }} />
                    <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600 }}>
                      <span aria-hidden="true" style={{ width: 10, height: 10, background: "#F26A1B" }} />
                      Before
                    </span>
                  </span>
                  <span style={{ flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                    <img src="/images/case-cover-after.webp" alt="Engine cover after finishing" style={{ width: "100%", height: 130, objectFit: "contain" }} />
                    <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600 }}>
                      <span aria-hidden="true" style={{ width: 10, height: 10, background: "#004A77" }} />
                      After
                    </span>
                  </span>
                </div>
                <div style={{ marginTop: 26, fontSize: 15, fontWeight: 600, color: "#4A6072" }}>Aluminium die-casting, two-wheelers</div>
                <h3 style={{ margin: "8px 0 0", fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: 27, lineHeight: 1.18 }}>
                  From fettling straight to final finish
                </h3>
                <p style={{ margin: "12px 0 0", color: "#4A6072" }}>
                  An automated vibratory system replaced two to three stages of manual buffing.
                </p>
              </article>

              <article style={{ background: "#FFFFFF", border: "1px solid #DCE3E8", borderRadius: 4, padding: "clamp(24px, 2.8vw, 40px)", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
                <div style={{ height: 190, display: "flex", alignItems: "center", justifyContent: "center", gap: 20 }}>
                  <img src="/images/case-implants.webp" alt="Polished surgical implants" style={{ height: 190, width: "auto" }} />
                </div>
                <div style={{ marginTop: 26, fontSize: 15, fontWeight: 600, color: "#4A6072" }}>Surgical implant maker, Gujarat</div>
                <h3 style={{ margin: "8px 0 0", fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: 27, lineHeight: 1.18 }}>
                  A process built for implants over six months
                </h3>
                <p style={{ margin: "12px 0 0", color: "#4A6072" }}>
                  No media marks, dents or scratches. The customer recommended us to two other makers.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="trial" style={{ background: "#FFFFFF", padding: "clamp(52px, 4.5vw, 65px) 0" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 4.45vw, 64px)", boxSizing: "border-box" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "40px clamp(40px, 5vw, 80px)" }}>
              <div style={{ flex: "1 1 420px", minWidth: 0 }}>
                <h2 style={h2}>From your sample part to a proven process</h2>
                <div style={{ marginTop: 28, display: "flex", flexWrap: "wrap", gap: 14 }}>
                  <a href="#contact" className="btn" style={btn}>
                    Book a free trial
                  </a>
                </div>
              </div>
              <img
                src="/images/parts-before-after.webp"
                alt="A rusty casting beside the same type of casting after finishing"
                style={{ flex: "1 1 420px", minWidth: 0, width: "100%", maxWidth: 500, height: "auto", marginLeft: "auto" }}
              />
            </div>
            <ol style={{ listStyle: "none", margin: "36px 0 0", padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "28px 24px" }}>
              {[
                ["1", "Send parts", "Tell us the material, size and the finish you need."],
                ["2", "Free trial", "We run your parts in our demonstration and job shop."],
                ["3", "Process report", "A documented process report comes with each machine."],
                ["4", "Your machine", "Built in-house, with service across India."],
              ].map(([n, title, desc]) => (
                <li key={n} style={{ borderTop: "3px solid #004A77", paddingTop: 18 }}>
                  <span style={{ fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: 30, lineHeight: 1, color: "#004A77" }}>
                    {n}
                  </span>
                  <h3 style={{ margin: "12px 0 0", fontSize: 20, fontWeight: 600, lineHeight: 1.3 }}>{title}</h3>
                  <p style={{ margin: "6px 0 0", color: "#4A6072" }}>{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="ways" style={{ background: "#FFFFFF", padding: "0 0", paddingBottom: "clamp(52px, 4.5vw, 65px)" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 4.45vw, 64px)", boxSizing: "border-box" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",
                gap: 1,
                background: "#BFD3E0",
                borderRadius: 4,
                overflow: "hidden",
              }}
            >
              {[
                ["Buy a machine", "Standard or custom-built, with the process already proven on your parts.", "Ask for a quote"],
                ["Use our job shop", "Not ready for a machine? Ask us about finishing your parts for you.", "Ask about job work"],
                ["Reorder consumables", "Media and compounds matched to the machine you already run.", "Order media or compounds"],
              ].map(([title, desc, cta]) => (
                <a
                  key={title}
                  href="#contact"
                  className="way"
                  style={{ display: "flex", flexDirection: "column", background: "#E8F2F8", padding: "clamp(26px, 2.8vw, 40px)", boxSizing: "border-box", color: "#0F2A3D", textDecoration: "none" }}
                >
                  <span style={{ fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: 30, lineHeight: 1.15 }}>{title}</span>
                  <span style={{ margin: "12px 0 22px", color: "#4A6072", display: "block" }}>{desc}</span>
                  <span style={{ marginTop: "auto", fontWeight: 600, color: "#004A77", textDecoration: "underline", textUnderlineOffset: 4 }}>
                    {cta}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" style={{ background: "#F5F7F9", padding: "clamp(52px, 4.5vw, 65px) 0" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 4.45vw, 64px)", boxSizing: "border-box" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "18px 40px" }}>
              <h2 style={h2}>Gallery</h2>
              <p style={{ margin: 0, flex: "0 1 430px", color: "#4A6072" }}>
                Real parts finished on our machines. Most photos show the same part before and after.
              </p>
            </div>
            <div className="gg" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(360px, 100%), 1fr))", gap: "32px 24px", marginTop: "clamp(28px, 3vw, 44px)" }}>
              {GALLERY.map((g) => (
                <figure key={g.alt} style={{ margin: 0 }}>
                  <div className="zoom" style={{ borderRadius: 4, overflow: "hidden" }}>
                    <img src={g.src} alt={g.alt} style={{ display: "block", width: "100%", height: 300, objectFit: "cover" }} />
                  </div>
                  <figcaption style={{ marginTop: 14 }}>
                    <span style={{ fontWeight: 600 }}>{g.material}</span>
                    <span style={{ color: "#4A6072" }}>{g.part}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="industries" style={{ background: "#FFFFFF", padding: "clamp(52px, 4.5vw, 65px) 0" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 4.45vw, 64px)", boxSizing: "border-box" }}>
            <h2 style={{ margin: "0 0 22px", fontSize: 18, fontWeight: 600 }}>Industries we serve</h2>
            <ul
              style={{
                margin: 0,
                padding: 0,
                listStyle: "none",
                display: "flex",
                flexWrap: "wrap",
                gap: "6px 0",
                fontFamily: "var(--font-heading)",
                fontWeight: 500,
                fontSize: "clamp(22px, 2.05vw, 29px)",
                lineHeight: 1.35,
                letterSpacing: "-0.01em",
              }}
            >
              {INDUSTRIES.map((ind, i) => (
                <li key={ind} style={{ display: "flex", alignItems: "center" }}>
                  <span>{ind}</span>
                  {i < INDUSTRIES.length - 1 && (
                    <span aria-hidden="true" style={{ width: 8, height: 8, margin: "0 clamp(12px, 1.3vw, 20px)", background: "#F26A1B" }} />
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" style={{ background: "#F5F7F9", padding: "clamp(52px, 4.5vw, 65px) 0" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 4.45vw, 64px)", boxSizing: "border-box" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "44px clamp(40px, 6vw, 90px)" }}>
              <div style={{ flex: "1 1 400px", minWidth: 0 }}>
                <h2 style={h2}>Designed and built in-house in Thane</h2>
                <p style={{ margin: "20px 0 0", fontSize: 19, lineHeight: 1.6, color: "#4A6072" }}>
                  3R Massfin Equipments Pvt Ltd makes mass finishing machines in Dombivli. We also make the consumables, and run a demonstration and job shop for many kinds of finishing work.
                </p>
                <dl style={{ margin: "30px 0 0", display: "flex", flexWrap: "wrap", gap: "20px 48px" }}>
                  <div>
                    <dt style={{ fontWeight: 600 }}>Ranjith</dt>
                    <dd style={{ margin: 0, color: "#4A6072" }}>Managing Director</dd>
                  </div>
                  <div>
                    <dt style={{ fontWeight: 600 }}>Rakesh Nayak</dt>
                    <dd style={{ margin: 0, color: "#4A6072" }}>Director Technical</dd>
                  </div>
                </dl>
              </div>

              <figure style={{ flex: "1.3 1 480px", minWidth: 0, margin: 0 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1.25fr 1fr", gridTemplateRows: "195px 195px", gap: 12 }}>
                  <img src="/images/site-finishing-line.webp" alt="Finishing machines running at a customer site" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 4 }} />
                  <img src="/images/site-bowl-machine.webp" alt="Bowl vibratory machine installed in a factory" style={{ gridRow: "span 2", width: "100%", height: "100%", objectFit: "cover", borderRadius: 4 }} />
                  <img src="/images/site-barrel-machine.webp" alt="Centrifugal barrel machine with control panel" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%", borderRadius: 4 }} />
                </div>
                <figcaption style={{ marginTop: 12, fontSize: 15, color: "#4A6072" }}>Our machines, installed and in use</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="contact" style={{ background: "#FFFFFF", padding: "clamp(52px, 4.5vw, 65px) 0" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 4.45vw, 64px)", boxSizing: "border-box" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "44px clamp(40px, 6vw, 90px)" }}>
              <div style={{ flex: "1 1 360px", minWidth: 0 }}>
                <h2 style={h2}>Send us your part</h2>
                <p style={{ margin: "16px 0 28px", color: "#4A6072" }}>
                  Tell us the material and the finish you need. We will run a free trial and share what we find.
                </p>
                <div style={{ padding: "18px 0", borderTop: "1px solid #DCE3E8" }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#4A6072" }}>Call Us</div>
                  <div style={{ marginTop: 4, fontSize: 18, lineHeight: 1.55 }}>
                    <a href={PHONE2_HREF}>+91 8828869984</a>
                    <br />
                    <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
                  </div>
                </div>
                <div style={{ padding: "18px 0", borderTop: "1px solid #DCE3E8" }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#4A6072" }}>Email Us</div>
                  <div style={{ marginTop: 4, fontSize: 18, lineHeight: 1.55 }}>
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  </div>
                </div>
                <div style={{ padding: "18px 0", borderTop: "1px solid #DCE3E8" }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#4A6072" }}>Visit Us</div>
                  <div style={{ marginTop: 4, fontSize: 18, lineHeight: 1.55 }}>
                    11, GNP Solitaire Industrial Co-op Soc. Ltd., MIDC Phase 1, Opp. Fire Station, Dombivli East, Thane 421203, Maharashtra
                  </div>
                </div>
              </div>

              <form
                style={{
                  flex: "1.35 1 460px",
                  minWidth: 0,
                  boxSizing: "border-box",
                  margin: 0,
                  padding: "clamp(24px, 3vw, 44px)",
                  background: "#E8F2F8",
                  borderRadius: 4,
                  display: "flex",
                  flexDirection: "column",
                  gap: 22,
                }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))", gap: 22 }}>
                  {[
                    ["n", "Name", "text", "Your name"],
                    ["co", "Company", "text", "Your company"],
                    ["ph", "Phone or WhatsApp", "tel", "+91"],
                    ["em", "Email", "email", "you@company.com"],
                    ["mt", "Part material", "text", "For example: aluminium"],
                    ["qt", "Quantity per batch", "text", "For example: 200 parts"],
                  ].map(([id, label, type, placeholder]) => (
                    <div key={id} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      <label htmlFor={id} style={{ fontSize: 15, fontWeight: 600, color: "#0F2A3D" }}>
                        {label}
                      </label>
                      <input
                        id={id}
                        type={type}
                        placeholder={placeholder}
                        style={{ boxSizing: "border-box", width: "100%", padding: "14px 16px", border: "1.5px solid #8FA3B1", borderRadius: 4, background: "#FFFFFF", color: "#0F2A3D", font: "inherit", fontSize: 17, minHeight: 52 }}
                      />
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <label htmlFor="fi" style={{ fontSize: 15, fontWeight: 600, color: "#0F2A3D" }}>
                    Finish you need
                  </label>
                  <textarea
                    id="fi"
                    rows={4}
                    placeholder="For example: remove burrs and get a bright finish"
                    style={{ boxSizing: "border-box", width: "100%", padding: "14px 16px", border: "1.5px solid #8FA3B1", borderRadius: 4, background: "#FFFFFF", color: "#0F2A3D", font: "inherit", fontSize: 17, resize: "vertical" }}
                  />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <label htmlFor="file" style={{ fontSize: 15, fontWeight: 600 }}>
                    Photo or drawing of the part
                  </label>
                  <input
                    id="file"
                    type="file"
                    style={{ boxSizing: "border-box", width: "100%", padding: 12, border: "1.5px dashed #8FA3B1", borderRadius: 4, background: "#FFFFFF", color: "#0F2A3D", font: "inherit", fontSize: 16 }}
                  />
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
                  <button
                    type="button"
                    className="btn"
                    style={{ minHeight: 54, padding: "0 30px", border: 0, borderRadius: 4, background: "#004A77", color: "#FFFFFF", font: "inherit", fontSize: 17, fontWeight: 600, cursor: "pointer" }}
                  >
                    Book a free trial
                  </button>
                  <a href={WHATSAPP_HREF} className="btn2" style={{ ...btn2, minHeight: 54 }}>
                    <WhatsAppIcon />
                    <span>WhatsApp us</span>
                  </a>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer style={{ background: "#F5F7F9", borderTop: "1px solid #DCE3E8" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "48px clamp(20px, 4.45vw, 64px) 26px", boxSizing: "border-box" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "40px 48px" }}>
            <div style={{ flex: "1.5 1 280px" }}>
              <img src="/images/logo.png" alt="3R Massfin" style={{ display: "block", height: 92, width: "auto" }} />
              <p style={{ margin: "20px 0 0", maxWidth: 320, color: "#4A6072" }}>Destination for Complete Surface Finishing Solutions</p>
            </div>
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} style={{ flex: "1 1 180px" }}>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>{col.title}</div>
                {col.links.map((link) =>
                  typeof link === "string" ? (
                    <a key={link} href={col.href} style={{ display: "flex", alignItems: "center", minHeight: 36, color: "#4A6072", textDecoration: "none", fontSize: 16 }}>
                      {link}
                    </a>
                  ) : (
                    <a key={link.label} href={link.href} style={{ display: "flex", alignItems: "center", minHeight: 36, color: "#4A6072", textDecoration: "none", fontSize: 16 }}>
                      {link.label}
                    </a>
                  )
                )}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 44, paddingTop: 22, borderTop: "1px solid #DCE3E8", fontSize: 15, color: "#4A6072" }}>
            © 3R Massfin Equipments Pvt Ltd
          </div>
        </div>
      </footer>

      <div
        className="mbar"
        style={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 15, background: "#FFFFFF", borderTop: "1px solid #DCE3E8", boxShadow: "0 -8px 24px rgba(15,42,61,.10)" }}
      >
        <a href={PHONE_HREF} style={{ flex: 1, minHeight: 58, display: "flex", alignItems: "center", justifyContent: "center", color: "#004A77", background: "#FFFFFF", fontSize: 16, fontWeight: 600, textDecoration: "none" }}>
          Call
        </a>
        <a href={WHATSAPP_HREF} style={{ flex: 1, minHeight: 58, display: "flex", alignItems: "center", justifyContent: "center", color: "#004A77", background: "#FFFFFF", fontSize: 16, fontWeight: 600, textDecoration: "none" }}>
          WhatsApp
        </a>
        <a href="#contact" style={{ flex: 1, minHeight: 58, display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF", background: "#004A77", fontSize: 16, fontWeight: 600, textDecoration: "none" }}>
          Enquire
        </a>
      </div>
    </div>
  );
}
