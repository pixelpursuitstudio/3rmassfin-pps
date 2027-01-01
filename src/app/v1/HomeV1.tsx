"use client";

import { useEffect, useRef, useState } from "react";

const PHONE_DISPLAY = "+91 91373 53728";
const PHONE_HREF = "tel:+919137353728";
const PHONE2_HREF = "tel:+918828869984";
const EMAIL = "sales@3rmassfin.com";

const NAV_LINKS = [
  { label: "Machines", href: "#machines", nav: "machines" },
  { label: "Free trial", href: "#trial", nav: "trial" },
  { label: "Results", href: "#results", nav: "results" },
  { label: "Media and compounds", href: "#media", nav: "media" },
  { label: "Industries", href: "#industries", nav: "industries" },
  { label: "About", href: "#about", nav: "about" },
] as const;

const SECTION_IDS = [
  "top",
  "clients",
  "machines",
  "trial",
  "results",
  "media",
  "industries",
  "about",
  "contact",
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

function PhoneIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#004A77" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

function ArrowIcon({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={dir === "prev" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

type Slide = {
  src: string;
  alt: string;
  title: string;
  body: string;
  cta2: string;
  see?: number;
  thumbTitle: string;
  thumbSub: string;
};

const SLIDES: Slide[] = [
  {
    src: "/images/hero-vibratory.webp",
    alt: "The rectangular vibratory finishing machine",
    title: "Mass finishing machines, proven on your parts",
    body: "We design and build deburring, polishing, washing and drying machines in Thane. A free trial on your own components settles the process before you buy.",
    cta2: "See the machines",
    thumbTitle: "Vibratory finishing",
    thumbSub: "Castings, longer parts",
  },
  {
    src: "/images/hero-centrifugal.webp",
    alt: "The centrifugal disc finishing machine",
    title: "Deburring at 10 to 30 times the speed",
    body: "Our centrifugal disc machines outpace vibratory finishers on a wide range of deburring and polishing jobs, and cost less to run.",
    cta2: "See this machine",
    see: 1,
    thumbTitle: "Centrifugal finishing",
    thumbSub: "High-speed deburring",
  },
  {
    src: "/images/hero-drag.webp",
    alt: "The drag finishing machine",
    title: "A precise finish for delicate parts",
    body: "Drag finishing suits surgical implants, turbine blades and pump parts with complicated geometry. We build each machine around your component.",
    cta2: "See this machine",
    see: 3,
    thumbTitle: "Drag finishing",
    thumbSub: "Implants, turbine blades",
  },
  {
    src: "/images/hero-plasma.webp",
    alt: "The plasma polishing machine",
    title: "Polish, deburr and clean in one process",
    body: "Plasma polishing smooths the metal surface, removes burrs and leaves a passivation layer on the workpiece.",
    cta2: "See this machine",
    see: 4,
    thumbTitle: "Plasma polishing",
    thumbSub: "Smooth, clean metal",
  },
  {
    src: "/images/hero-electropolishing.webp",
    alt: "The DLyte PRO500 dry electropolishing machine",
    title: "Mirror-like finishes without liquid electrolyte",
    body: "DLyte systems from our partner GPA Innova polish steel, cobalt-chrome and titanium while preserving part geometry.",
    cta2: "See this machine",
    see: 5,
    thumbTitle: "Dry electropolishing",
    thumbSub: "Mirror-like finishes",
  },
];

type Machine = {
  name: string;
  src: string;
  alt: string;
  desc: string;
  k1: string;
  v1: string;
  k2: string;
  v2: string;
};

const MACHINES: Machine[] = [
  {
    name: "Vibratory finishing",
    src: "/images/machine-vibratory.webp",
    alt: "Vibratory finishing machine",
    desc: "Rectangular tubs take bigger and longer parts such as castings, sheet metal and engine covers. Bowl machines come with manual, automatic or 100 percent separation.",
    k1: "Tub volume",
    v1: "50 to 900 litres",
    k2: "Motor",
    v2: "0.5 to 12.5 HP",
  },
  {
    name: "Centrifugal finishing",
    src: "/images/machine-centrifugal.webp",
    alt: "Centrifugal finishing machine",
    desc: "Disc machines deburr and polish at 10 to 30 times the speed of vibratory finishers, at a lower operating cost. Barrel, zero-gap and automated versions are available.",
    k1: "Control",
    v1: "PLC panel",
    k2: "Drum lining",
    v2: "Polyurethane",
  },
  {
    name: "Magnetic finishing",
    src: "/images/machine-magnetic.webp",
    alt: "Magnetic finishing machine",
    desc: "Strong magnetic fields deburr and polish many small precision parts in one batch, including stainless steel and freshly machined components.",
    k1: "Versions",
    v1: "Stand-alone, automatic",
    k2: "Use",
    v2: "Batch processing",
  },
  {
    name: "Drag finishing",
    src: "/images/machine-drag.webp",
    alt: "Drag finishing machine",
    desc: "For delicate parts, complicated geometry and very strong materials. Each machine is customised to the component it will finish.",
    k1: "Suits",
    v1: "Implants, turbine blades, pump parts",
    k2: "Build",
    v2: "Made to your demand",
  },
  {
    name: "Plasma polishing",
    src: "/images/machine-plasma.webp",
    alt: "Plasma polishing machine",
    desc: "Ion discharge in a heated polishing liquid smooths and deburrs the surface, cleans it and leaves a passivation layer on the workpiece.",
    k1: "Process",
    v1: "Ion discharge",
    k2: "Result",
    v2: "Polished, deburred, passivated",
  },
  {
    name: "Dry electropolishing",
    src: "/images/machine-electropolishing.webp",
    alt: "Dry electropolishing machine",
    desc: "DLyte systems from our partner GPA Innova give mirror-like finishes without liquid electrolyte, and preserve part geometry.",
    k1: "Materials",
    v1: "Steel, cobalt-chrome, titanium",
    k2: "Sizes",
    v2: "Workshop to production scale",
  },
  {
    name: "Washing and drying lines",
    src: "/images/machine-washing.webp",
    alt: "Washing and drying lines machine",
    desc: "High-pressure washing, ultrasonic cleaning and steam cleaning for parts that must meet strict cleanliness specifications.",
    k1: "Layouts",
    v1: "Batch or conveyor",
    k2: "Build",
    v2: "Standard or custom",
  },
  {
    name: "Driers",
    src: "/images/machine-drier.webp",
    alt: "Driers machine",
    desc: "Heated maize media dries wet parts after vibratory finishing, which helps when workpieces must not oxidise. Centrifugal driers are also available.",
    k1: "Bowl volume",
    v1: "50 to 800 litres",
    k2: "Heater",
    v2: "0.75 to 6 kW",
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
  { src: "/images/client-indian-institute-of-science-bangalore.webp", alt: "Indian Institute of Science, Bangalore" },
  { src: "/images/client-nebula-surgical.webp", alt: "Nebula Surgical" },
  { src: "/images/client-brakes-india.webp", alt: "Brakes India" },
  { src: "/images/client-bharat-forge.webp", alt: "Bharat Forge" },
  { src: "/images/client-hal.webp", alt: "HAL" },
  { src: "/images/client-ifb.webp", alt: "IFB" },
  { src: "/images/client-wendt.webp", alt: "Wendt" },
];

const MEDIA_CARDS = [
  { src: "/images/media-steel.webp", alt: "Steel media", fit: "cover" as const, title: "Steel media", desc: "Balls and shaped pieces for bright, compact surfaces.", flex: "1 1 340px" },
  { src: "/images/media-ceramic.webp", alt: "Ceramic media", fit: "cover" as const, title: "Ceramic media", desc: "Triangles, cylinders, ellipses and cones.", flex: "1 1 340px" },
  { src: "/images/media-plastic.webp", alt: "Plastic media", fit: "cover" as const, title: "Plastic media", desc: "Cones, tetras, triangles and tristars.", flex: "1 1 340px" },
  { src: "/images/media-dry.webp", alt: "Dry media", fit: "contain" as const, title: "Dry media", desc: "Corn cob and walnut shell in graded sizes.", flex: "1 1 440px" },
  { src: "/images/compounds.webp", alt: "Finishing compounds", fit: "contain" as const, title: "Finishing compounds", desc: "Liquids for deburring, descaling, polishing and rust prevention.", flex: "1 1 440px" },
];

const INDUSTRIES = [
  "Additive manufacturing",
  "Aerospace",
  "Automotive",
  "Transmission parts",
  "Foundry",
  "Chain manufacturing",
  "Plastics processing",
  "Painting and coating",
  "Machine engineering",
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
  { title: "Machines", href: "#machines", links: ["Vibratory finishing", "Centrifugal finishing", "Magnetic finishing", "Drag finishing"] },
  { title: "More machines", href: "#machines", links: ["Plasma polishing", "Dry electropolishing", "Washing and drying lines", "Driers"] },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Results", href: "#results" },
      { label: "Industries", href: "#industries" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState("top");
  const mobileDetailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let at = "";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 170) at = id;
      }
      setCurrent(at);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenus = () => {
    if (mobileDetailsRef.current) mobileDetailsRef.current.open = false;
  };

  const navCurrent = (key: string) => (current === key ? "true" : undefined);

  return (
    <header
      className={scrolled ? "is-scrolled" : undefined}
      style={{ position: "sticky", top: 0, zIndex: 20, background: "#FFFFFF", borderBottom: "1px solid #DCE3E8", transition: "box-shadow .2s ease" }}
    >
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "11px clamp(20px, 4.45vw, 64px)", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
        <a href="#top" aria-label="3R Massfin home" style={{ display: "block", flex: "none" }}>
          <img src="/images/logo.png" alt="3R Massfin" style={{ display: "block", height: 58, width: "auto" }} />
        </a>

        <nav className="wide" aria-label="Main" style={{ display: "flex", gap: 4, fontSize: 16 }}>
          {NAV_LINKS.map((l) => (
            <a
              key={l.nav}
              href={l.href}
              className="nl"
              aria-current={navCurrent(l.nav)}
              style={{ display: "inline-flex", alignItems: "center", minHeight: 48, padding: "0 clamp(8px, 0.95vw, 14px)", boxSizing: "border-box", fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap" }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="wide" style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <a href={PHONE_HREF} className="nl" style={{ display: "inline-flex", alignItems: "center", gap: 9, minHeight: 48, color: "#0F2A3D", fontSize: 16, fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap" }}>
            <PhoneIcon />
            <span>{PHONE_DISPLAY}</span>
          </a>
          <a href="#contact" className="btn" style={{ ...btn, minHeight: 48, fontSize: 16, padding: "0 20px" }}>
            Request a free trial
          </a>
        </div>

        <div className="small" style={{ alignItems: "center", gap: 10 }}>
          <a href="#contact" className="btn" style={{ ...btn, minHeight: 48, fontSize: 16, padding: "0 18px" }}>
            Free trial
          </a>
          <details ref={mobileDetailsRef} style={{ position: "relative" }}>
            <summary style={{ listStyle: "none", cursor: "pointer", display: "flex", alignItems: "center", minHeight: 48, padding: "0 16px", boxSizing: "border-box", border: "1.5px solid #9DB0BD", borderRadius: 4, color: "#004A77", fontWeight: 600 }}>
              Menu
            </summary>
            <div style={{ position: "absolute", right: 0, top: 60, width: 260, padding: "12px 20px", display: "flex", flexDirection: "column", background: "#FFFFFF", border: "1px solid #DCE3E8", borderRadius: 4, boxShadow: "0 16px 36px rgba(15,42,61,.16)" }}>
              {NAV_LINKS.map((l) => (
                <a
                  key={l.nav}
                  href={l.href}
                  className="nl"
                  aria-current={navCurrent(l.nav)}
                  onClick={closeMenus}
                  style={{ display: "inline-flex", alignItems: "center", minHeight: 48, padding: "0 4px", boxSizing: "border-box", fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap" }}
                >
                  {l.label}
                </a>
              ))}
              <a href={PHONE_HREF} className="nl" style={{ display: "inline-flex", alignItems: "center", gap: 9, minHeight: 48, color: "#0F2A3D", fontSize: 16, fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap", borderTop: "1px solid #DCE3E8", marginTop: 8, paddingTop: 8 }}>
                <PhoneIcon />
                <span>{PHONE_DISPLAY}</span>
              </a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

function HeroCarousel({ onSeeMachine }: { onSeeMachine: (i: number) => void }) {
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
        setNow((n) => (n + 1) % SLIDES.length);
      }
    }, 5500);
    return () => clearInterval(id);
  }, [playing]);

  const pick = (i: number) => {
    setNow((i + SLIDES.length) % SLIDES.length);
    setPlaying(false);
  };

  return (
    <section
      id="top"
      aria-label="Featured machines"
      aria-roledescription="carousel"
      onMouseEnter={() => (heldRef.current = true)}
      onMouseLeave={() => (heldRef.current = false)}
      style={{ background: "#F5F7F9" }}
    >
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "clamp(36px, 3.6vw, 52px) clamp(20px, 4.45vw, 64px) 0", boxSizing: "border-box" }}>
        <div aria-live={playing ? "off" : "polite"} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)" }}>
          {SLIDES.map((s, i) => (
            <div
              key={s.title}
              className={"slide" + (i === now ? " is-active" : i < now ? " is-before" : "")}
              aria-hidden={i !== now ? "true" : "false"}
              style={{ gridArea: "1 / 1", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "24px 40px" }}
            >
              <div style={{ flex: "1 1 460px", minWidth: 0, display: "flex", flexDirection: "column", gap: 24 }}>
                <h1
                  style={{ margin: 0, fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: "clamp(40px, 4.9vw, 70px)", lineHeight: 1.04, letterSpacing: "-0.022em", textWrap: "balance" }}
                >
                  {s.title}
                </h1>
                <p style={{ margin: 0, maxWidth: 530, fontSize: "clamp(18px, 1.4vw, 20px)", lineHeight: 1.55, color: "#4A6072" }}>{s.body}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 6 }}>
                  <a href="#contact" className="btn" style={btn}>
                    Request a free trial
                  </a>
                  <a
                    href="#machines"
                    className="btn2"
                    style={btn2}
                    onClick={() => {
                      if (s.see !== undefined) onSeeMachine(s.see);
                    }}
                  >
                    {s.cta2}
                  </a>
                </div>
              </div>

              <div className="stage" style={{ flex: "1.15 1 440px", minWidth: 0, height: "clamp(300px, 38vw, 540px)", position: "relative", display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
                <div aria-hidden="true" style={{ position: "absolute", left: "50%", bottom: -14, width: "74%", height: 34, transform: "translateX(-50%)", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(15,42,61,.30), rgba(15,42,61,0))" }} />
                <img className="mach" src={s.src} alt={s.alt} style={{ position: "relative", display: "block", maxWidth: "92%", maxHeight: "92%", width: "auto", height: "auto" }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "26px 0 30px" }}>
          <button type="button" className="ctl" aria-label="Previous slide" onClick={() => pick(now - 1)} style={{ width: 48, height: 48, display: "inline-flex", alignItems: "center", justifyContent: "center", padding: 0, border: "1.5px solid #9DB0BD", borderRadius: 4, background: "#FFFFFF", color: "#004A77", cursor: "pointer" }}>
            <ArrowIcon dir="prev" />
          </button>
          <button type="button" className="ctl" aria-label="Next slide" onClick={() => pick(now + 1)} style={{ width: 48, height: 48, display: "inline-flex", alignItems: "center", justifyContent: "center", padding: 0, border: "1.5px solid #9DB0BD", borderRadius: 4, background: "#FFFFFF", color: "#004A77", cursor: "pointer" }}>
            <ArrowIcon dir="next" />
          </button>
          <button type="button" className="ctl" onClick={() => setPlaying((p) => !p)} style={{ minHeight: 48, padding: "0 16px", border: 0, borderRadius: 4, background: "transparent", color: "#004A77", font: "inherit", fontSize: 16, fontWeight: 600, cursor: "pointer" }}>
            {playing ? "Pause" : "Play"}
          </button>
          <span style={{ marginLeft: "auto", fontSize: 16, color: "#4A6072", fontVariantNumeric: "tabular-nums" }}>
            {now + 1} of {SLIDES.length}
          </span>
        </div>
      </div>

      <div className="htabs" style={{ background: "#FFFFFF", borderTop: "1px solid #DCE3E8", borderBottom: "1px solid #DCE3E8" }}>
        <div role="group" aria-label="Choose a featured machine" style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 4.45vw, 64px)", boxSizing: "border-box" }}>
          <div style={{ display: "flex", borderRight: "1px solid #DCE3E8" }}>
            {SLIDES.map((s, i) => (
              <button
                key={s.title}
                type="button"
                className="htab"
                aria-pressed={i === now ? "true" : "false"}
                onClick={() => pick(i)}
                style={{ flex: "1 1 0", minWidth: 0, minHeight: 104, display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", boxSizing: "border-box", border: 0, borderLeft: "1px solid #DCE3E8", color: "#0F2A3D", font: "inherit", textAlign: "left", cursor: "pointer" }}
              >
                <span className="hth" style={{ flex: "none", width: 62, height: 66, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <img src={s.src} alt="" style={{ maxWidth: "100%", maxHeight: "100%" }} />
                </span>
                <span style={{ minWidth: 0 }}>
                  <span style={{ display: "block", fontSize: 16, fontWeight: 600, lineHeight: 1.3 }}>{s.thumbTitle}</span>
                  <span style={{ display: "block", marginTop: 3, fontSize: 15, lineHeight: 1.35, color: "#4A6072" }}>{s.thumbSub}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MachinesSection({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  const m = MACHINES[selected];
  return (
    <section id="machines" style={{ background: "#F5F7F9", padding: "clamp(64px, 7.6vw, 110px) 0" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 4.45vw, 64px)", boxSizing: "border-box" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px 56px" }}>
          <h2 style={{ ...h2, flex: "1 1 520px" }}>Machines for every stage of finishing</h2>
          <p style={{ flex: "0 1 430px", margin: 0, color: "#4A6072" }}>From the first deburr to the final dry, you can source the whole line from one maker.</p>
        </div>
        <div style={{ marginTop: "clamp(32px, 3.6vw, 52px)", display: "flex", flexWrap: "wrap", background: "#FFFFFF", border: "1px solid #DCE3E8", borderRadius: 4, overflow: "hidden" }}>
          <div role="group" aria-label="Choose a machine type" style={{ flex: "1 1 320px", maxWidth: "100%", borderRight: "1px solid #DCE3E8", display: "flex", flexDirection: "column" }}>
            {MACHINES.map((mm, i) => (
              <button
                key={mm.name}
                type="button"
                className="tab"
                aria-pressed={i === selected ? "true" : "false"}
                onClick={() => onSelect(i)}
                style={{ flex: "1 0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, width: "100%", minHeight: 66, padding: "0 26px", boxSizing: "border-box", border: 0, borderBottom: "1px solid #DCE3E8", font: "inherit", fontSize: 18, fontWeight: 600, textAlign: "left", cursor: "pointer" }}
              >
                <span>{mm.name}</span>
                <span aria-hidden="true" style={{ flex: "none", width: 10, height: 10 }} />
              </button>
            ))}
          </div>

          <div style={{ flex: "999 1 560px", minWidth: 0, padding: "clamp(24px, 3vw, 44px)", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 32 }}>
            <div style={{ height: "clamp(240px, 25vw, 360px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={m.src} alt={m.alt} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 48px" }}>
              <div style={{ flex: "1.3 1 320px" }}>
                <h3 style={{ margin: 0, fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: 30, lineHeight: 1.15 }}>
                  <span>{m.name}</span>
                </h3>
                <p style={{ margin: "12px 0 0", color: "#4A6072" }}>
                  <span>{m.desc}</span>
                </p>
              </div>
              <dl style={{ flex: "1 1 240px", margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ borderTop: "2px solid #004A77", paddingTop: 10 }}>
                  <dt style={{ fontSize: 15, color: "#4A6072" }}>
                    <span>{m.k1}</span>
                  </dt>
                  <dd style={{ margin: "2px 0 0", fontWeight: 600 }}>
                    <span>{m.v1}</span>
                  </dd>
                </div>
                <div style={{ borderTop: "1px solid #DCE3E8", paddingTop: 10 }}>
                  <dt style={{ fontSize: 15, color: "#4A6072" }}>
                    <span>{m.k2}</span>
                  </dt>
                  <dd style={{ margin: "2px 0 0", fontWeight: 600 }}>
                    <span>{m.v2}</span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomeV1() {
  const [selectedMachine, setSelectedMachine] = useState(2);

  return (
    <div style={{ minWidth: 0, background: "#FFFFFF", color: "#0F2A3D", fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.6 }}>
      <Header />
      <main>
        <HeroCarousel onSeeMachine={setSelectedMachine} />

        <section id="clients" style={{ background: "#FFFFFF", padding: "0 0", paddingTop: "clamp(44px, 4.4vw, 64px)", paddingBottom: "clamp(64px, 7vw, 100px)" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 4.45vw, 64px)", boxSizing: "border-box" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 1, background: "#DCE3E8", border: "1px solid #DCE3E8", borderRadius: 4, overflow: "hidden" }}>
              {[
                ["ISO 9001:2015", "Certified company"],
                ["100% in-house", "Machine design"],
                ["Pan-India", "Service network"],
                ["10+ years", "Of experience"],
              ].map(([big, small]) => (
                <div key={big} style={{ flex: "1 1 230px", padding: "26px 28px", boxSizing: "border-box", background: "#F5F7F9" }}>
                  <div style={{ fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: 30, lineHeight: 1.15, color: "#004A77" }}>{big}</div>
                  <div style={{ marginTop: 4, color: "#4A6072" }}>{small}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "clamp(44px, 4.5vw, 64px)" }}>
              <h2 style={{ margin: "0 0 20px", fontSize: 18, fontWeight: 600, lineHeight: 1.4 }}>
                Our clients include manufacturers, implant makers and research institutes
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(165px, 45%), 1fr))", borderTop: "1px solid #DCE3E8", borderLeft: "1px solid #DCE3E8" }}>
                {CLIENT_LOGOS.map((c) => (
                  <div key={c.alt} style={{ height: 116, display: "flex", alignItems: "center", justifyContent: "center", borderRight: "1px solid #DCE3E8", borderBottom: "1px solid #DCE3E8", background: "#FFFFFF" }}>
                    <img src={c.src} alt={c.alt} style={{ width: 124, height: 92, objectFit: "contain" }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <MachinesSection selected={selectedMachine} onSelect={setSelectedMachine} />

        <section id="trial" style={{ background: "#FFFFFF", padding: "clamp(64px, 7.6vw, 110px) 0" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 4.45vw, 64px)", boxSizing: "border-box" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px clamp(40px, 6vw, 96px)" }}>
              <figure style={{ flex: "1.25 1 480px", minWidth: 0, margin: 0 }}>
                <img src="/images/parts-before-after.webp" alt="A rusty raw casting beside the same type of casting after finishing" style={{ display: "block", width: "100%", height: "auto" }} />
                <figcaption style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 24, marginTop: 8, paddingTop: 16, borderTop: "2px solid #0F2A3D", fontWeight: 600 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span aria-hidden="true" style={{ width: 10, height: 10, background: "#F26A1B" }} />
                    Before finishing
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span aria-hidden="true" style={{ width: 10, height: 10, background: "#004A77" }} />
                    After finishing
                  </span>
                </figcaption>
              </figure>

              <div style={{ flex: "1 1 400px", minWidth: 0 }}>
                <h2 style={h2}>Send us a part. See the finish before you buy.</h2>
                <ol style={{ listStyle: "none", margin: "32px 0 0", padding: 0 }}>
                  {[
                    ["1", "Send sample parts", "Tell us the material, the size and the finish you need."],
                    ["2", "We run the trial", "Our demonstration and job shop tests machine, media and compound together."],
                    ["3", "You get the process on paper", "Each machine comes with a documented process report, so your team can repeat the result."],
                  ].map(([n, title, desc]) => (
                    <li key={n} style={{ display: "grid", gridTemplateColumns: "44px minmax(0, 1fr)", padding: "20px 0", borderTop: "1px solid #DCE3E8" }}>
                      <span style={{ fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: 30, lineHeight: 1, color: "#004A77" }}>{n}</span>
                      <div>
                        <h3 style={{ margin: 0, fontSize: 19, fontWeight: 600, lineHeight: 1.35 }}>{title}</h3>
                        <p style={{ margin: "4px 0 0", color: "#4A6072" }}>{desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div style={{ marginTop: 20 }}>
                  <a href="#contact" className="btn" style={btn}>
                    Request a free trial
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="results" style={{ background: "#F5F7F9", padding: "clamp(64px, 7.6vw, 110px) 0" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 4.45vw, 64px)", boxSizing: "border-box" }}>
            <h2 style={{ ...h2, maxWidth: 800 }}>What changed on the customer&#39;s line</h2>
            <div style={{ marginTop: "clamp(32px, 3.6vw, 52px)", display: "flex", flexWrap: "wrap", gap: 24 }}>
              <article className="lift" style={{ background: "#FFFFFF", border: "1px solid #DCE3E8", borderRadius: 4, padding: "clamp(24px, 2.8vw, 40px)", boxSizing: "border-box", flex: "1.15 1 460px", minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 32 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#4A6072" }}>Chain and sprocket maker, pressed parts</div>
                  <h3 style={{ margin: "10px 0 0", fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: 32, lineHeight: 1.15 }}>Rejection fell from 40% to under 10%</h3>
                  <p style={{ margin: "14px 0 0", color: "#4A6072" }}>Poor descaling after hardening made the plating peel. We developed a new process and supplied new machines.</p>
                </div>
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <img src="/images/case-pressed-part.webp" alt="Pressed steel part before and after descaling" style={{ width: "100%", maxWidth: 290, height: "auto" }} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16 }}>
                      <span style={{ fontWeight: 600 }}>Rejected before</span>
                      <span style={{ fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: "clamp(36px, 3.6vw, 52px)", lineHeight: 1, color: "#B04308", fontVariantNumeric: "tabular-nums" }}>40%</span>
                    </div>
                    <div style={{ marginTop: 12, height: 18, background: "#F5F7F9" }}>
                      <div style={{ width: "100%", height: 18, background: "#F26A1B" }} />
                    </div>
                  </div>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16 }}>
                      <span style={{ fontWeight: 600 }}>Rejected after</span>
                      <span style={{ fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: "clamp(36px, 3.6vw, 52px)", lineHeight: 1, color: "#004A77", fontVariantNumeric: "tabular-nums" }}>5 to 8%</span>
                    </div>
                    <div style={{ marginTop: 12, height: 18, background: "#F5F7F9" }}>
                      <div style={{ width: "20%", height: 18, background: "#004A77" }} />
                    </div>
                  </div>
                </div>
              </article>

              <div style={{ flex: "1 1 460px", minWidth: 0, display: "flex", flexDirection: "column", gap: 24 }}>
                <article className="lift" style={{ background: "#FFFFFF", border: "1px solid #DCE3E8", borderRadius: 4, padding: "clamp(24px, 2.8vw, 40px)", boxSizing: "border-box", flex: "1 1 auto" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 24 }}>
                    <div>
                      <img src="/images/case-cover-before.webp" alt="Die-cast engine cover, before" style={{ display: "block", width: "100%", height: 150, objectFit: "contain" }} />
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 12, fontSize: 15, fontWeight: 600 }}>
                        <span aria-hidden="true" style={{ width: 10, height: 10, background: "#F26A1B" }} />
                        Before
                      </div>
                    </div>
                    <div>
                      <img src="/images/case-cover-after.webp" alt="Die-cast engine cover, after" style={{ display: "block", width: "100%", height: 150, objectFit: "contain" }} />
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 12, fontSize: 15, fontWeight: 600 }}>
                        <span aria-hidden="true" style={{ width: 10, height: 10, background: "#004A77" }} />
                        After
                      </div>
                    </div>
                  </div>
                  <div style={{ marginTop: 24, fontSize: 15, fontWeight: 600, color: "#4A6072" }}>Aluminium die-casting, two-wheelers</div>
                  <h3 style={{ margin: "8px 0 0", fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: 26, lineHeight: 1.2 }}>Manual buffing replaced by automated vibratory finishing</h3>
                  <p style={{ margin: "10px 0 0", color: "#4A6072" }}>Parts now go straight from fettling to final finish, with less rejection.</p>
                </article>

                <article className="lift" style={{ background: "#FFFFFF", border: "1px solid #DCE3E8", borderRadius: 4, padding: "clamp(24px, 2.8vw, 40px)", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 32 }}>
                  <img src="/images/case-implants.webp" alt="Polished hip implant stems" style={{ flex: "none", width: 92, height: "auto" }} />
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#4A6072" }}>Surgical implants, Gujarat</div>
                    <h3 style={{ margin: "8px 0 0", fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: 26, lineHeight: 1.2 }}>Six months spent getting the process right</h3>
                    <p style={{ margin: "10px 0 0", color: "#4A6072" }}>No media marks, dents or scratches allowed. The customer has since recommended us to two other implant makers.</p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section id="media" style={{ background: "#FFFFFF", padding: "clamp(64px, 7.6vw, 110px) 0" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 4.45vw, 64px)", boxSizing: "border-box" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px 56px" }}>
              <h2 style={{ ...h2, flex: "1 1 520px" }}>Media and compounds to match</h2>
              <p style={{ flex: "0 1 430px", margin: 0, color: "#4A6072" }}>The right media and chemistry decide the finish. We supply both for the machines we build.</p>
            </div>
            <div style={{ marginTop: "clamp(32px, 3.6vw, 52px)", display: "flex", flexWrap: "wrap", gap: "36px 24px" }}>
              {MEDIA_CARDS.map((c) => (
                <div key={c.title} style={{ flex: c.flex, minWidth: 0 }}>
                  <div className="lift" style={{ height: 300, border: "1px solid #DCE3E8", borderRadius: 4, overflow: "hidden" }}>
                    <img src={c.src} alt={c.alt} style={{ display: "block", width: "100%", height: "100%", objectFit: c.fit }} />
                  </div>
                  <h3 style={{ margin: "18px 0 0", fontSize: 19, fontWeight: 600, lineHeight: 1.3 }}>{c.title}</h3>
                  <p style={{ margin: "4px 0 0", color: "#4A6072" }}>{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="industries" style={{ background: "#FFFFFF", padding: "0 0", paddingBottom: "clamp(64px, 7.6vw, 110px)" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 4.45vw, 64px)", boxSizing: "border-box" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "36px clamp(40px, 6vw, 96px)", borderTop: "1px solid #DCE3E8", paddingTop: "clamp(56px, 6vw, 88px)" }}>
              <div style={{ flex: "1 1 320px" }}>
                <h2 style={h2}>Industries we work with</h2>
                <p style={{ margin: "18px 0 0", color: "#4A6072", maxWidth: 380 }}>If your part is not on the list, send it anyway. That is what the free trial is for.</p>
              </div>
              <ul style={{ flex: "2.2 1 560px", minWidth: 0, margin: 0, padding: 0, listStyle: "none", columns: "3 200px", columnGap: 32 }}>
                {INDUSTRIES.map((ind) => (
                  <li key={ind} style={{ breakInside: "avoid", padding: "13px 0", borderBottom: "1px solid #DCE3E8", fontSize: 18, fontWeight: 500, lineHeight: 1.35 }}>
                    {ind}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="about" style={{ background: "#F5F7F9", padding: "clamp(64px, 7.6vw, 110px) 0" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 4.45vw, 64px)", boxSizing: "border-box" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "44px clamp(40px, 6vw, 96px)" }}>
              <div style={{ flex: "1 1 400px", minWidth: 0 }}>
                <h2 style={h2}>Designed, built and tested in Thane</h2>
                <p style={{ margin: "22px 0 0", fontSize: 19, lineHeight: 1.6, color: "#4A6072" }}>
                  3R Massfin Equipments makes mass finishing machines and consumables in a purpose-built factory. We also run a demonstration and job shop, where customers&#39; parts are tried before a machine is chosen.
                </p>
                <dl style={{ margin: "32px 0 0", display: "flex", flexWrap: "wrap", gap: "20px 48px" }}>
                  <div>
                    <dt style={{ fontWeight: 600 }}>Ranjith</dt>
                    <dd style={{ margin: 0, color: "#4A6072" }}>Managing Director</dd>
                  </div>
                  <div>
                    <dt style={{ fontWeight: 600 }}>Rakesh Nayak</dt>
                    <dd style={{ margin: 0, color: "#4A6072" }}>Director, Technical</dd>
                  </div>
                </dl>
              </div>
              <img
                src="/images/factory-illustration.webp"
                alt="The 3R Massfin office and factory building"
                style={{ flex: "1.35 1 480px", minWidth: 0, width: "100%", aspectRatio: "3 / 2", objectFit: "cover", borderRadius: 4 }}
              />
            </div>
          </div>
        </section>

        <section id="contact" style={{ background: "#FFFFFF", padding: "clamp(64px, 7.6vw, 110px) 0" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 4.45vw, 64px)", boxSizing: "border-box" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "48px clamp(40px, 6vw, 96px)" }}>
              <div style={{ flex: "1 1 380px", minWidth: 0 }}>
                <h2 style={h2}>Tell us about your part</h2>
                <p style={{ margin: "18px 0 32px", color: "#4A6072" }}>Share the material and the finish you want. Our team will help you plan a trial.</p>
                <div style={{ padding: "18px 0", borderTop: "1px solid #DCE3E8" }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#4A6072" }}>Call</div>
                  <div style={{ marginTop: 4, fontSize: 18, lineHeight: 1.55 }}>
                    <a href={PHONE2_HREF}>+91 88288 69984</a>
                    <br />
                    <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
                  </div>
                </div>
                <div style={{ padding: "18px 0", borderTop: "1px solid #DCE3E8" }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#4A6072" }}>Email</div>
                  <div style={{ marginTop: 4, fontSize: 18, lineHeight: 1.55 }}>
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  </div>
                </div>
                <div style={{ padding: "18px 0", borderTop: "1px solid #DCE3E8" }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#4A6072" }}>Visit</div>
                  <div style={{ marginTop: 4, fontSize: 18, lineHeight: 1.55 }}>
                    11, GNP Solitaire Industrial Co-op Soc. Ltd., MIDC Phase 1, Opp. Fire Station, Dombivli East, Thane 421203, Maharashtra
                  </div>
                </div>
              </div>

              <form style={{ flex: "1.25 1 460px", minWidth: 0, boxSizing: "border-box", margin: 0, padding: "clamp(24px, 3vw, 44px)", background: "#E8F2F8", borderRadius: 4, display: "flex", flexDirection: "column", gap: 22 }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))", gap: 22 }}>
                  {[
                    ["name", "Name", "text", "Your name"],
                    ["company", "Company", "text", "Your company"],
                    ["phone", "Phone", "tel", "+91"],
                    ["email", "Email", "email", "you@company.com"],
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
                  <label htmlFor="part" style={{ fontSize: 15, fontWeight: 600, color: "#0F2A3D" }}>
                    Part and finish
                  </label>
                  <textarea
                    id="part"
                    rows={4}
                    placeholder="For example: aluminium casting, 120 mm, needs deburring and a bright finish"
                    style={{ boxSizing: "border-box", width: "100%", padding: "14px 16px", border: "1.5px solid #8FA3B1", borderRadius: 4, background: "#FFFFFF", color: "#0F2A3D", font: "inherit", fontSize: 17, resize: "vertical" }}
                  />
                </div>
                <div>
                  <button type="button" className="btn" style={{ minHeight: 54, padding: "0 30px", border: 0, borderRadius: 4, background: "#004A77", color: "#FFFFFF", font: "inherit", fontSize: 17, fontWeight: 600, cursor: "pointer" }}>
                    Request a free trial
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer style={{ background: "#F5F7F9", borderTop: "1px solid #DCE3E8" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "64px clamp(20px, 4.45vw, 64px) 32px", boxSizing: "border-box" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "40px 48px" }}>
            <div style={{ flex: "1.6 1 300px" }}>
              <img src="/images/logo.png" alt="3R Massfin" style={{ display: "block", height: 92, width: "auto" }} />
              <p style={{ margin: "20px 0 0", maxWidth: 320, color: "#4A6072" }}>Destination for complete surface finishing solutions.</p>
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
          <div style={{ marginTop: 48, paddingTop: 24, borderTop: "1px solid #DCE3E8", fontSize: 15, color: "#4A6072" }}>© 3R Massfin Equipments Pvt Ltd</div>
        </div>
      </footer>
    </div>
  );
}
