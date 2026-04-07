"use client";

import { assets } from "./assets";


// ── Date badge shared across all cards ──────────────────────────────────────
function DateBadge({ date }: { date: string }) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        right: 0,
        width: "auto",
        minWidth: 120,
        height: 34,
        paddingLeft: 16,
        paddingRight: 16,
        background: "#ec3750",
        borderTopLeftRadius: 8,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span
        style={{
          fontFamily: "'Phantom Sans', system-ui, sans-serif",
          fontWeight: "bold",
          fontSize: 16,
          color: "#ffffff",
          whiteSpace: "nowrap",
          letterSpacing: 0,
        }}
      >
        {date}
      </span>
    </div>
  );
}

// ── Card 1 – Austin hardware hackathon ──────────────────────────────────────
function Card1() {
  return (
    <div
      style={{
        position: "relative",
        background: "#d9d2c1",
        borderRadius: 16,
        boxShadow: "2px 4px 6px rgba(0,0,0,0.25)",
        overflow: "hidden",
        width: "100%",
        minHeight: 250,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        padding: "28px 28px 50px",
        boxSizing: "border-box",
      }}
    >
      {/* Logo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={assets.eventCard1Logo}
        alt="Epoch logo"
        style={{ width: 240, height: 44, objectFit: "contain", marginBottom: 16 }}
      />

      {/* Description */}
      <p
        style={{
          fontFamily: "'Phantom Sans', system-ui, sans-serif",
          fontWeight: "normal",
          fontSize: "clamp(15px, 1.6vw, 20px)",
          color: "#17171d",
          textAlign: "center",
          maxWidth: 440,
          margin: "0 0 16px",
          lineHeight: 1.2,
        }}
      >
        Get your hardware projects funded and fly to the coolest hardware
        hackathon in Austin, Texas this May.
      </p>

      {/* Button */}
      <div
        style={{
          width: 140,
          height: 40,
          background: "#ca6544",
          borderRadius: 8,
          flexShrink: 0,
        }}
      />

      <DateBadge date="15-18 May 2026" />
    </div>
  );
}

// ── Card 2 – Chicago slumber party ──────────────────────────────────────────
function Card2() {
  return (
    <div
      style={{
        position: "relative",
        borderRadius: 16,
        boxShadow: "2px 4px 6px rgba(0,0,0,0.25)",
        overflow: "hidden",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        padding: "14px 28px 18px",
        boxSizing: "border-box",
      }}
    >
      {/* Full background photo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={assets.eventCard2Bg}
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Logo */}
      <div style={{ position: "relative", zIndex: 1, marginBottom: 8 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assets.eventCard2Logo}
          alt="Slumber party logo"
          style={{ width: 120, height: 90, objectFit: "contain" }}
        />
      </div>

      {/* Description */}
      <p
        style={{
          position: "relative",
          zIndex: 1,
          fontFamily: "'Phantom Sans', system-ui, sans-serif",
          fontWeight: "bold",
          fontSize: "clamp(15px, 1.6vw, 20px)",
          color: "#6a8ae1",
          textAlign: "center",
          maxWidth: 440,
          margin: "0 0 12px",
          lineHeight: 1.2,
        }}
      >
        Spend 30 hours learning to code, fly to a slumber party themed
        hackathon in Chicago this April!
      </p>

      {/* Button */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: 140,
          height: 40,
          background: "linear-gradient(90deg, #b8c2f2 0%, #c58aa4 100%)",
          borderRadius: 8,
          flexShrink: 0,
        }}
      />

      <DateBadge date="24-26 Apr 2026" />
    </div>
  );
}

// ── Card 3 – Ongoing / cookies program ──────────────────────────────────────
function Card3() {
  return (
    <div
      style={{
        position: "relative",
        background: "#815c57",
        borderRadius: 16,
        boxShadow: "2px 4px 6px rgba(0,0,0,0.25)",
        overflow: "hidden",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-evenly",
        padding: "20px 28px 50px",
        boxSizing: "border-box",
      }}
    >
      {/* Full background photo overlay */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={assets.eventCard3Bg}
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Logo */}
      <div style={{ position: "relative", zIndex: 1, marginBottom: 8 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assets.eventCard3Logo}
          alt="Cookies program logo"
          style={{ width: 160, height: 44, objectFit: "contain" }}
        />
      </div>

      {/* Description */}
      <p
        style={{
          position: "relative",
          zIndex: 1,
          fontFamily: "'Phantom Sans', system-ui, sans-serif",
          fontWeight: "normal",
          fontSize: "clamp(15px, 1.6vw, 20px)",
          color: "#edddcb",
          textAlign: "center",
          maxWidth: 460,
          margin: "0 0 12px",
          lineHeight: 1.2,
        }}
      >
        Make anything your heart desires, share your project with others, get
        virtual cookies to exchange for iPads, MacBooks, Raspberry Pis and so
        many more things — all for free!
      </p>

      {/* Button */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: 140,
          height: 40,
          background: "#c25a5e",
          borderRadius: 47,
          flexShrink: 0,
        }}
      />

      <DateBadge date="Ongoing 2026" />
    </div>
  );
}

// ── Card 4 – Shenzhen hardware hackathon ────────────────────────────────────
function Card4() {
  return (
    <div
      style={{
        position: "relative",
        borderRadius: 16,
        boxShadow: "2px 4px 6px rgba(0,0,0,0.25)",
        overflow: "hidden",
        width: "100%",
        minHeight: 250,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        padding: "24px 28px 50px",
        boxSizing: "border-box",
      }}
    >
      {/* Full background photo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={assets.eventCard4Bg}
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Logo */}
      <div style={{ position: "relative", zIndex: 1, marginBottom: 16 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assets.eventCard4Logo}
          alt="Shenzhen hackathon logo"
          style={{ width: 180, height: 56, objectFit: "contain" }}
        />
      </div>

      {/* Description */}
      <p
        style={{
          position: "relative",
          zIndex: 1,
          fontFamily: "'Phantom Sans', system-ui, sans-serif",
          fontWeight: "normal",
          fontSize: "clamp(15px, 1.6vw, 20px)",
          color: "#ffffff",
          textAlign: "center",
          maxWidth: 400,
          margin: "0 0 16px",
          lineHeight: 1.2,
        }}
      >
        Build hardware projects, track your hours, then attend a hardware
        hackathon in Shenzhen!
      </p>

      {/* Badge image — bottom left */}
      <div
        style={{
          position: "absolute",
          bottom: 6,
          left: 16,
          zIndex: 1,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assets.eventCard4Badge}
          alt=""
          style={{ width: 90, height: 92, objectFit: "contain" }}
        />
      </div>

      {/* Button */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: 140,
          height: 40,
          background: "#987360",
          borderRadius: 44,
          border: "2px solid #5d463c",
          flexShrink: 0,
        }}
      />

      <DateBadge date="1-7 Jul 2026" />
    </div>
  );
}

// ── Section ──────────────────────────────────────────────────────────────────
export function EventsSection() {
  return (
    <section
      className="section-padded"
      style={{
        background: "#ffffff",
        paddingTop: 80,
        paddingBottom: 60,
        paddingLeft: "clamp(24px, 14.29%, 220px)",
        paddingRight: "clamp(24px, 14.29%, 220px)",
        position: "relative",
      }}
    >
      {/* Creature 2 overlay */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={assets.creature2}
        alt=""
        style={{
          position: "absolute",
          left: 0,
          top: -20,
          width: "calc(3.5 * 100vw / 12)",
          height: "auto",
          pointerEvents: "none",
          zIndex: 15,
        }}
      />

      {/* Red gradient — top of section, below wave borders */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "50%",
          background: "linear-gradient(180deg, rgba(236,55,80,0.15) 0%, transparent 100%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Headline — right-aligned */}
      <div style={{ textAlign: "right", marginBottom: 4, marginTop: 100, position: "relative", zIndex: 1 }}>
        <p
          style={{
            fontFamily: "'Zarathustra', Georgia, serif",
            fontSize: "clamp(26px, 3.2vw, 44px)",
            lineHeight: 1,
            color: "#17171d",
            margin: 0,
            fontWeight: "normal",
          }}
        >
          Imagine a world where
        </p>
        <p
          style={{
            fontFamily: "'Zarathustra', Georgia, serif",
            fontSize: "clamp(26px, 3.2vw, 44px)",
            lineHeight: 1.15,
            margin: 0,
            fontWeight: "normal",
            display: "inline-block",
            background: "linear-gradient(90deg, #ec3750 0%, #ff8c37 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            paddingBottom: 4,
          }}
        >
          you were here:
        </p>
      </div>

      {/* Subtext — right-aligned */}
      <p
        style={{
          fontFamily: "'Phantom Sans', system-ui, sans-serif",
          fontSize: "clamp(15px, 1.6vw, 20px)",
          color: "#17171d",
          textAlign: "right",
          marginBottom: 32,
          marginTop: 8,
          lineHeight: 1.2,
          position: "relative",
          zIndex: 1,
        }}
      >
        Every event below is free, open to any teen, and happening right now.
        Yes, you can go.
      </p>

      {/* 2×2 Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
          position: "relative",
          zIndex: 1,
          alignItems: "stretch",
        }}
        className="events-grid"
      >
        <Card1 />
        <Card4 />
        <Card2 />
        <Card3 />
      </div>

      {/* Bottom CTA */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: 24,
        }}
      >
        <p
          style={{
            fontFamily: "'Phantom Sans', system-ui, sans-serif",
            fontSize: "clamp(15px, 1.6vw, 20px)",
            color: "#17171d",
            margin: 0,
            marginTop: 40,
            marginBottom: 8,
          }}
        >
          Don&apos;t see something you like?
        </p>
        <a
          href="#"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#17171d",
            color: "#ffffff",
            borderRadius: 41,
            height: 48,
            paddingLeft: 28,
            paddingRight: 28,
            fontFamily: "'Phantom Sans', system-ui, sans-serif",
            fontSize: "clamp(15px, 1.6vw, 20px)",
            fontWeight: "normal",
            textDecoration: "none",
            whiteSpace: "nowrap",
            cursor: "pointer",
          }}
        >
          Explore all programs →
        </a>
      </div>

      {/* Responsive: stack cards on small screens */}
      <style>{`
        @media (max-width: 640px) {
          .events-grid {
            grid-template-columns: 1fr !important;
          }
          /* Remove locked aspect ratio so cards grow vertically to fit text */
          .events-grid > div {
            aspect-ratio: unset !important;
            min-height: 280px;
          }
        }
      `}</style>
    </section>
  );
}
