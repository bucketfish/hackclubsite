"use client";

import { useState, useEffect, useRef } from "react";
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
        placeholder="orpheus@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          flex: 1,
          background: "transparent",
          border: "none",
          outline: "none",
          paddingLeft: 24,
          paddingRight: 140,
          fontFamily: "'Phantom Sans', system-ui, sans-serif",
          fontSize: 20,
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
          fontFamily: "'Phantom Sans', system-ui, sans-serif",
          fontWeight: "normal",
          fontSize: 20,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        className="dark-btn"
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
function DraggableSticker({
  src, initialLeft, initialRight, initialTop, rotate, width,
}: {
  src: string;
  initialLeft?: number;
  initialRight?: number;
  initialTop: number;
  rotate: number;
  width: number;
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const dragOrigin = useRef({ mx: 0, my: 0, ox: 0, oy: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    dragOrigin.current = { mx: e.clientX, my: e.clientY, ox: offset.x, oy: offset.y };
    const onMove = (e: MouseEvent) => {
      setOffset({
        x: dragOrigin.current.ox + (e.clientX - dragOrigin.current.mx),
        y: dragOrigin.current.oy + (e.clientY - dragOrigin.current.my),
      });
    };
    const onUp = () => {
      setIsDragging(false);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  const lifted = isHovered || isDragging;
  const lift = isDragging ? 14 : isHovered ? 6 : 0;
  const scale = isDragging ? 1.1 : isHovered ? 1.05 : 1;
  const extraTilt = isDragging ? 4 : 0;

  const posStyle: React.CSSProperties = initialLeft !== undefined
    ? { left: initialLeft + offset.x }
    : { right: (initialRight ?? 0) - offset.x };

  return (
    <div
      onMouseDown={handleMouseDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => !isDragging && setIsHovered(false)}
      style={{
        position: "absolute",
        ...posStyle,
        top: initialTop + offset.y,
        width,
        zIndex: isDragging ? 1000 : 20,
        pointerEvents: "auto",
        cursor: isDragging ? "grabbing" : "grab",
        transform: `translateY(${-lift}px) scale(${scale})`,
        transition: isDragging ? "none" : "transform 0.25s cubic-bezier(0.25, 0.46, 0.45, 0.94), filter 0.25s ease",
        filter: lifted
          ? `drop-shadow(0 ${lift}px ${lift + 6}px rgba(0,0,0,0.28))`
          : "drop-shadow(0 2px 4px rgba(0,0,0,0.12))",
        userSelect: "none",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        draggable={false}
        style={{
          width: "100%",
          height: "auto",
          display: "block",
          transform: `rotate(${rotate + (isDragging ? extraTilt : 0)}deg)`,
          transition: isDragging ? "none" : "transform 0.25s ease",
        }}
      />
    </div>
  );
}

function Photo({
  src,
  bbX, bbY, bbW, bbH,
  w, h,
  rotate,
  zIndex = 8,
  border = true,
  side = "left",
  scale = 1,
  parallaxRate = 0.1,
}: {
  src: string;
  bbX: number; bbY: number; bbW: number; bbH: number;
  w: number; h: number;
  rotate: number;
  zIndex?: number;
  border?: boolean;
  side?: "left" | "right";
  scale?: number;
  parallaxRate?: number;
}) {
  const [hovered, setHovered] = useState(false);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const edgeStyle: React.CSSProperties =
    side === "right"
      ? { right: -(bbX + bbW - 1920) }
      : { left: bbX };

  const slideX = side === "right" ? -90 : 90;
  const slideY = bbY + bbH / 2 < 450 ? 40 : -40;

  return (
    // Outer: parallax target — JS updates translateY via data-parallax-rate
    <div
      data-parallax-rate={parallaxRate}
      style={{
        position: "absolute",
        ...edgeStyle,
        top: bbY,
        width: bbW,
        height: bbH,
        zIndex,
        pointerEvents: "none",
        willChange: "transform",
      }}
    >
      {/* Middle: hover slide */}
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: hovered ? `translateX(${slideX}px) translateY(${slideY}px)` : "none",
          transition: "transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}
      >
        {/* Inner: photo with rotate/scale and event handlers */}
        <div
          onMouseEnter={() => { if (leaveTimer.current) clearTimeout(leaveTimer.current); setHovered(true); }}
          onMouseLeave={() => { leaveTimer.current = setTimeout(() => setHovered(false), 200); }}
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
            pointerEvents: "auto",
            cursor: "pointer",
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
  const magazineRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number | null>(null);
  const [magHover, setMagHover] = useState<"idle" | "in" | "out">("idle");

  useEffect(() => {
    const animate = () => {
      const y = window.scrollY;

      if (magazineRef.current) {
        magazineRef.current.style.transform = `translateY(${y * 0.4}px)`;
      }
      // Per-photo parallax: each photo scrolls slower than the page by its own rate
      sectionRef.current?.querySelectorAll<HTMLElement>("[data-parallax-rate]").forEach(el => {
        const rate = parseFloat(el.dataset.parallaxRate ?? "0");
        el.style.transform = `translateY(${y * rate}px)`;
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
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
       * Wrapped in overflow:hidden so photos are clipped to section bounds
       * while the creature (outside this wrapper) can extend below.
       */}
      <style>{`
        @media (max-width: 767px) { .hero-photos-left, .hero-photos-right { display: none; } }
      `}</style>
      {/* Magazine background — behind photos */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
        <div
          ref={magazineRef}
          style={{
            position: "absolute",
            bottom: -60,
            left: 0,
            width: "100%",
            maskImage: "linear-gradient(to top, black 30%, transparent 65%)",
            WebkitMaskImage: "linear-gradient(to top, black 30%, transparent 65%)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assets.magazineBg}
            alt=""
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>
      </div>

      {/* Photos — in front of magazine bg */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 1 }}>
        <div className="hero-photos-left">
          <Photo src={assets.heroPhoto1}  bbX={-140} bbY={65}  bbW={390} bbH={290} w={370} h={260} rotate={-8}  zIndex={8}  scale={0.78} parallaxRate={0.15} />
          <Photo src={assets.heroPhoto2}  bbX={-185} bbY={225} bbW={390} bbH={290} w={370} h={260} rotate={16}  zIndex={7}  scale={0.78} parallaxRate={0.12} />
          <Photo src={assets.heroPhoto3}  bbX={-170} bbY={365} bbW={390} bbH={290} w={370} h={260} rotate={-14} zIndex={7}  scale={0.78} parallaxRate={0.09} />
          <Photo src={assets.heroPhoto4}  bbX={-140} bbY={495} bbW={390} bbH={290} w={370} h={260} rotate={11}  zIndex={8}  scale={0.78} parallaxRate={0.07} />
          <Photo src={assets.heroPhoto5}  bbX={-95}  bbY={610} bbW={390} bbH={290} w={370} h={260} rotate={-20} zIndex={9}  scale={0.78} parallaxRate={0.05} />
          <Photo src={assets.heroPhoto6}  bbX={-100} bbY={695} bbW={390} bbH={290} w={370} h={260} rotate={22}  zIndex={8}  scale={0.78} parallaxRate={0.04} />
          <Photo src={assets.heroPhoto7}  bbX={-5}   bbY={725} bbW={390} bbH={290} w={370} h={260} rotate={-9}  zIndex={10} scale={0.78} parallaxRate={0.03} />
        </div>
        <div className="hero-photos-right">
          <Photo src={assets.heroPhoto8}  bbX={1680} bbY={70}  bbW={390} bbH={290} w={370} h={260} rotate={10}  zIndex={8}  side="right" scale={0.78} parallaxRate={0.15} />
          <Photo src={assets.heroPhoto9}  bbX={1710} bbY={230} bbW={390} bbH={290} w={370} h={260} rotate={-16} zIndex={7}  side="right" scale={0.78} parallaxRate={0.12} />
          <Photo src={assets.heroPhoto10} bbX={1690} bbY={370} bbW={390} bbH={290} w={370} h={260} rotate={13}  zIndex={7}  side="right" scale={0.78} parallaxRate={0.09} />
          <Photo src={assets.heroPhoto11} bbX={1665} bbY={500} bbW={390} bbH={290} w={370} h={260} rotate={-11} zIndex={8}  side="right" scale={0.78} parallaxRate={0.07} />
          <Photo src={assets.heroPhoto12} bbX={1640} bbY={615} bbW={390} bbH={290} w={370} h={260} rotate={20}  zIndex={8}  side="right" scale={0.78} parallaxRate={0.05} />
          <Photo src={assets.heroPhoto13} bbX={1555} bbY={715} bbW={390} bbH={290} w={370} h={260} rotate={-10} zIndex={10} side="right" scale={0.78} parallaxRate={0.03} />
        </div>

      </div>

      {/* ── STICKERS — draggable, outside overflow clip ── */}
      <DraggableSticker src={assets.heroSticker1} initialLeft={ 75}  initialTop={266} rotate={ 18} width={141} />
      <DraggableSticker src={assets.heroSticker2} initialLeft={215}  initialTop={663} rotate={-24} width={ 65} />
      <DraggableSticker src={assets.heroSticker3} initialLeft={300}  initialTop={768} rotate={ 13} width={ 81} />
      <DraggableSticker src={assets.heroSticker4} initialRight={100} initialTop={285} rotate={-16} width={112} />
      <DraggableSticker src={assets.heroSticker5} initialRight={155} initialTop={528} rotate={ 22} width={ 89} />
      <DraggableSticker src={assets.heroSticker6} initialRight={280} initialTop={767} rotate={ -9} width={ 65} />

      {/* ── CENTER CONTENT ── */}
      <style>{`.hero-center { padding-left: 0; padding-right: 0; }
        @media (max-width: 767px) { .hero-center { padding-left: 24px; padding-right: 24px; } }
        @keyframes teens-gradient {
          0%   { background-position: 0% 50%; }
          100% { background-position: 50% 50%; }
        }
        @keyframes mag-bg-in  { from { transform: translateX(-101%); } to { transform: translateX(0%); } }
        @keyframes mag-bg-out { from { transform: translateX(0%); } to { transform: translateX(101%); } }
        .mag-link { position: relative; overflow: hidden; padding: 0 1px; transition: color 0.15s; }
        .mag-link::before {
          content: '';
          position: absolute;
          inset: 0;
          background: #ec3750;
          transform: translateX(-101%);
          z-index: -1;
        }
        .mag-link[data-state="in"]::before  { animation: mag-bg-in  0.25s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards; }
        .mag-link[data-state="out"]::before { animation: mag-bg-out 0.25s cubic-bezier(0.55, 0, 1, 0.45) forwards; }`}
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
          pointerEvents: "none",
        }}
      >
        {/* Magazine link — consistent body font size, underlined */}
        <a
          href="https://magazine.hackclub.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mag-link"
          data-state={magHover}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 8,
            fontFamily: "'Phantom Sans', system-ui, sans-serif",
            fontSize: 20,
            color: magHover === "in" ? "#ffffff" : "rgba(23,23,29,0.5)",
            textDecoration: "none",
            textAlign: "center",
            marginBottom: "clamp(16px, 2.5vh, 28px)",
            pointerEvents: "auto",
          }}
          onMouseEnter={() => setMagHover("in")}
          onMouseLeave={() => setMagHover("out")}
        >
          <span style={{ color: magHover === "in" ? "#ffffff" : "#ec3750" }}>✦</span>
          {"Check out our 2025 magazine, featuring 150 amazing projects →"}
        </a>

        {/* Headline — forced 2-line wrap */}
        <h1
          style={{
            fontFamily: "'Zarathustra', serif",
            fontSize: 90,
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
              background: "linear-gradient(105deg, #ec3750 0%, #ff8c37 11%, #ffd700 15%, #ffd700 18%, #ff8c37 22%, #ec3750 33%, #ec3750 33%, #ff8c37 44%, #ffd700 48%, #ffd700 51%, #ff8c37 55%, #ec3750 67%, #ec3750 67%, #ff8c37 78%, #ffd700 82%, #ffd700 85%, #ff8c37 89%, #ec3750 100%)",
              backgroundSize: "300% 100%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "teens-gradient 6s linear infinite",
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
            fontFamily: "'Phantom Sans', system-ui, sans-serif",
            fontWeight: "normal",
            fontSize: 20,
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
        <div style={{ pointerEvents: "auto" }}>
          <EmailSignup />
        </div>

        {/* Italic subtext */}
        <p
          style={{
            fontFamily: "'Phantom Sans', system-ui, sans-serif",
            fontStyle: "italic",
            fontWeight: "normal",
            fontSize: 16,
            color: "#17171d",
            margin: 0,
            marginTop: 8,
          }}
        >
          For all teens aged 13–18.
        </p>
      </div>

      {/* Creature — sits above the wave on the right */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={assets.creature1}
        alt=""
        style={{
          position: "absolute",
          right: 0,
          bottom: 20,
          width: "calc(544 / 1920 * 100vw)",
          height: "auto",
          transform: "translateY(calc(50% - 8px))",
          zIndex: 25,
          pointerEvents: "none",
        }}
      />

      {/* Mountain-bump wave — small & compressed */}
      <WaveDivider />
    </section>
  );
}
