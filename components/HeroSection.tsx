"use client";

import { useState } from "react";
import { assets } from "./assets";
import { Navbar } from "./Navbar";

function EmailSignup() {
  const [email, setEmail] = useState("");

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        background: "#ffffff",
        borderRadius: 9999,
        width: "min(560px, calc(100vw - 48px))",
        height: 54,
        boxShadow: "none",
      }}
    >
      <style>{`
        input[data-hero-email]::placeholder { opacity: 0.5; }
      `}</style>
      <input
        data-hero-email
        type="email"
        placeholder="email@email.email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          flex: 1,
          background: "transparent",
          border: "none",
          outline: "none",
          paddingLeft: 24,
          paddingRight: 140,
          fontFamily: "'Phantom Sans', sans-serif",
          fontSize: "clamp(15px, 1.6vw, 20px)",
          color: "#17171d",
        }}
      />
      <button
        style={{
          position: "absolute",
          right: 4,
          background: "#17171d",
          color: "#ffffff",
          border: "none",
          borderRadius: 9999,
          width: 110,
          height: 44,
          fontFamily: "'Phantom Sans', sans-serif",
          fontWeight: "normal",
          fontSize: "clamp(15px, 1.6vw, 20px)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        onClick={() => {}}
      >
        Join!
      </button>
    </div>
  );
}

/**
 * Renders a polaroid photo matched to its Figma bounding box.
 * bbX/bbY: Figma bounding box top-left (x = local to 1920px canvas)
 * bbW/bbH: Figma bounding box dimensions
 * w/h: original (pre-rotation) image dimensions
 * rotate: rotation angle in degrees
 */
function Photo({
  src,
  bbX, bbY, bbW, bbH,
  w, h,
  rotate,
  zIndex = 8,
  border = true,
  side = "left",
  scale = 1,
}: {
  src: string;
  bbX: number; bbY: number; bbW: number; bbH: number;
  w: number; h: number;
  rotate: number;
  zIndex?: number;
  border?: boolean;
  side?: "left" | "right";
  scale?: number;
}) {
  // Left photos: anchored to left viewport edge (bbX is negative = off-screen left)
  // Right photos: anchored to right viewport edge using `right` CSS property
  // This keeps photos visible at any viewport width instead of hiding off-screen
  const edgeStyle: React.CSSProperties =
    side === "right"
      ? { right: -(bbX + bbW - 1920) } // distance from right viewport edge
      : { left: bbX };                  // distance from left viewport edge

  return (
    <div
      style={{
        position: "absolute",
        ...edgeStyle,
        top: bbY,
        width: bbW,
        height: bbH,
        zIndex,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: w,
          height: h,
          transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${scale})`,
          border: border ? "4px solid #ffffff" : "none",
          borderRadius: 10,
          overflow: "hidden",
          boxShadow: border ? "0 4px 20px rgba(0,0,0,0.18)" : "none",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>
    </div>
  );
}

// Small compressed mountain-bump wave
function WaveDivider() {
  return (
    <div
      className="wave-container"
      style={{
        position: "absolute",
        bottom: -2,
        left: 0,
        right: 0,
        lineHeight: 0,
        zIndex: 20,
        pointerEvents: "none",
      }}
    >
      {/* Thin wave on top — stroke only */}
      <svg
        viewBox="0 0 1920 22"
        preserveAspectRatio="none"
        style={{ width: "100%", height: 22, display: "block", marginBottom: -8 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,18 C40,18 40,2 80,2 C120,2 120,18 160,18 C200,18 200,2 240,2 C280,2 280,18 320,18 C360,18 360,2 400,2 C440,2 440,18 480,18 C520,18 520,2 560,2 C600,2 600,18 640,18 C680,18 680,2 720,2 C760,2 760,18 800,18 C840,18 840,2 880,2 C920,2 920,18 960,18 C1000,18 1000,2 1040,2 C1080,2 1080,18 1120,18 C1160,18 1160,2 1200,2 C1240,2 1240,18 1280,18 C1320,18 1320,2 1360,2 C1400,2 1400,18 1440,18 C1480,18 1480,2 1520,2 C1560,2 1560,18 1600,18 C1640,18 1640,2 1680,2 C1720,2 1720,18 1760,18 C1800,18 1800,2 1840,2 C1880,2 1880,18 1920,18"
          fill="none"
          stroke="#f9fafc"
          strokeWidth="2.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {/* Main wave — reduced amplitude */}
      <svg
        viewBox="0 0 1920 40"
        preserveAspectRatio="none"
        style={{ width: "100%", height: 40, display: "block" }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,40 L0,27 C40,27 40,8 80,8 C120,8 120,27 160,27 C200,27 200,8 240,8 C280,8 280,27 320,27 C360,27 360,8 400,8 C440,8 440,27 480,27 C520,27 520,8 560,8 C600,8 600,27 640,27 C680,27 680,8 720,8 C760,8 760,27 800,27 C840,27 840,8 880,8 C920,8 920,27 960,27 C1000,27 1000,8 1040,8 C1080,8 1080,27 1120,27 C1160,27 1160,8 1200,8 C1240,8 1240,27 1280,27 C1320,27 1320,8 1360,8 C1400,8 1400,27 1440,27 C1480,27 1480,8 1520,8 C1560,8 1560,27 1600,27 C1640,27 1640,8 1680,8 C1720,8 1720,27 1760,27 C1800,27 1800,8 1840,8 C1880,8 1880,27 1920,27 L1920,40 Z"
          fill="#f9fafc"
        />
      </svg>
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background:
          "linear-gradient(180deg, rgba(236,55,80,0.04) 60%, rgba(236,55,80,0.40) 100%)",
      }}
    >
      <Navbar />

      {/*
       * ── PHOTOS ──
       * All coordinates from Figma metadata (bounding box, 1920px canvas)
       * Left-side photos: bbX is negative (start off-screen left)
       * Right-side photos: bbX is large positive (extend off-screen right)
       * Hidden on mobile to avoid overlapping center content.
       */}
      <style>{`
        @media (max-width: 767px) { .hero-photos { display: none; } }
      `}</style>
      <div className="hero-photos">
        {/* LEFT SIDE — all normalized to 370×260 landscape */}
        <Photo src={assets.heroLeft1}  bbX={-34}  bbY={101}  bbW={427} bbH={353} w={370} h={260} rotate={19.59}  zIndex={8}  scale={0.78} />
        <Photo src={assets.heroLeft2}  bbX={-151} bbY={358}  bbW={387} bbH={276} w={370} h={260} rotate={-9.38}  zIndex={9}  scale={0.78} />
        <Photo src={assets.heroLeft3}  bbX={-153} bbY={423}  bbW={397} bbH={296} w={370} h={260} rotate={13.11}  zIndex={8}  scale={0.78} />
        <Photo src={assets.heroLeft4}  bbX={-144} bbY={710}  bbW={393} bbH={288} w={370} h={260} rotate={-11.72} zIndex={9}  scale={0.78} />
        <Photo src={assets.heroLeft5}  bbX={-5}   bbY={760}  bbW={409} bbH={316} w={370} h={260} rotate={-12.15} zIndex={8}  scale={0.78} />
        <Photo src={assets.heroLeft6}  bbX={-57}  bbY={903}  bbW={413} bbH={322} w={370} h={260} rotate={-13.44} zIndex={7}  scale={0.78} />

        {/* Circle sticker: image466 at bbX=194, bbY=269, 157×157, rotate=+13.65° */}
        <Photo src={assets.heroStickerCircle} bbX={194} bbY={269} bbW={157} bbH={157} w={150} h={150} rotate={13.65} zIndex={10} border={false} scale={0.78} />

        {/* RIGHT SIDE — all normalized to 370×260 landscape */}
        <Photo src={assets.heroRight1} bbX={1700} bbY={181}  bbW={396} bbH={294} w={370} h={260} rotate={12.87}  zIndex={8}  side="right" scale={0.78} />
        <Photo src={assets.heroRight2} bbX={1615} bbY={341}  bbW={414} bbH={342} w={370} h={260} rotate={-23.05} zIndex={9}  side="right" scale={0.78} />
        <Photo src={assets.heroRight3} bbX={1713} bbY={417}  bbW={379} bbH={260} w={370} h={260} rotate={6.62}   zIndex={8}  side="right" scale={0.78} />
        <Photo src={assets.heroRight4} bbX={1618} bbY={622}  bbW={388} bbH={277} w={370} h={260} rotate={-9.69}  zIndex={9}  side="right" scale={0.78} />
        <Photo src={assets.heroRight5} bbX={1713} bbY={726}  bbW={381} bbH={265} w={370} h={260} rotate={-7.44}  zIndex={8}  side="right" scale={0.78} />

        {/* Small sticker: image468 at bbX=1720, bbY=399, 118×119, rotate=-25.38° */}
        <Photo src={assets.heroStickerSmall} bbX={1720} bbY={399} bbW={118} bbH={119} w={110} h={111} rotate={-25.38} zIndex={10} border={false} side="right" scale={0.78} />

        {/* Creature: image461 at bbX=38, bbY=661, 155×190, rotate=+6.23° */}
        <Photo src={assets.heroCreature} bbX={38} bbY={-100} bbW={155} bbH={190} w={137} h={176} rotate={6.23} zIndex={15} border={false} />
      </div>

      {/* Magazine background — bottom extends past the wavy border, fades in from top */}
      <div
        style={{
          position: "absolute",
          bottom: -130,
          left: 0,
          width: "100%",
          zIndex: 1,
          pointerEvents: "none",
          maskImage: "linear-gradient(to bottom, transparent 0%, black 55%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 55%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assets.magazineBg}
          alt=""
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>

      {/* ── CENTER CONTENT ── */}
      <style>{`.hero-center { padding-left: 0; padding-right: 0; }
        @media (max-width: 767px) { .hero-center { padding-left: 24px; padding-right: 24px; } }`}
      </style>
      <div
        className="hero-center"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 10,
          paddingTop: 80,
          paddingBottom: 100,
          gap: 0,
        }}
      >
        {/* Magazine link — consistent body font size, underlined */}
        <a
          href="#"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 8,
            fontFamily: "'Phantom Sans', system-ui, sans-serif",
            fontSize: "clamp(15px, 1.7vw, 20px)",
            color: "#17171d",
            textDecoration: "none",
            textAlign: "center",
            marginBottom: "clamp(16px, 2.5vh, 28px)",
            opacity: 0.45,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.6")}
        >
          <span style={{ color: "#ec3750", textDecoration: "none" }}>✦</span>
          {"Check out our 2025 magazine, featuring 150 amazing projects →"}
        </a>

        {/* Headline — forced 2-line wrap */}
        <h1
          style={{
            fontFamily: "'Zarathustra', serif",
            fontSize: "clamp(52px, 7.5vw, 108px)",
            fontWeight: "normal",
            lineHeight: 0.92,
            color: "#17171d",
            margin: 0,
            marginBottom: "clamp(8px, 1.5vh, 16px)",
            textAlign: "center",
          }}
        >
          {"Where "}
          <span
            style={{
              background: "linear-gradient(90deg, #ec3750 0%, #ff8c37 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            teens
          </span>
          <br />
          {"make cool stuff."}
        </h1>

        {/* Subtext */}
        <p
          style={{
            fontFamily: "'Phantom Sans', sans-serif",
            fontWeight: "normal",
            fontSize: "clamp(15px, 1.6vw, 20px)",
            color: "#17171d",
            margin: 0,
            marginBottom: "clamp(32px, 5vh, 56px)",
            lineHeight: 1.2,
            textAlign: "center",
            maxWidth: "min(600px, calc(100vw - 64px))",
          }}
        >
          Hack Club is the world&rsquo;s largest nonprofit movement of teenagers making cool projects.
        </p>

        {/* Email signup */}
        <EmailSignup />

        {/* Italic subtext */}
        <p
          style={{
            fontFamily: "'Phantom Sans', sans-serif",
            fontStyle: "italic",
            fontWeight: "normal",
            fontSize: "clamp(15px, 1.6vw, 20px)",
            color: "#17171d",
            margin: 0,
            marginTop: 8,
          }}
        >
          For all teens aged 13–18.
        </p>
      </div>

      {/* Mountain-bump wave — small & compressed */}
      <WaveDivider />
    </section>
  );
}
