"use client";

import { assets } from "./assets";

const projectCards = [
  {
    username: "Candy",
    age: 14,
    country: "Malaysia",
    projectName: "Royally Unemployed",
    timeAgo: "yesterday",
    event: "Hack Club Overglade",
    hearts: 15,
    comments: 5,
  },
  {
    username: "Aryan",
    age: 16,
    country: "India",
    projectName: "Pixel Forge",
    timeAgo: "2 days ago",
    event: "Hack Club Arcade",
    hearts: 24,
    comments: 8,
  },
  {
    username: "Sofia",
    age: 15,
    country: "Brazil",
    projectName: "Tide Runner",
    timeAgo: "3 days ago",
    event: "Hack Club Sprig Jam",
    hearts: 31,
    comments: 12,
  },
  {
    username: "Lena",
    age: 17,
    country: "Germany",
    projectName: "Echo Valley",
    timeAgo: "last week",
    event: "Hack Club Blot",
    hearts: 18,
    comments: 6,
  },
  {
    username: "Marcus",
    age: 15,
    country: "Canada",
    projectName: "NovaDrift",
    timeAgo: "last week",
    event: "Hack Club Overglade",
    hearts: 42,
    comments: 14,
  },
];

function ProjectCard({
  username,
  age,
  country,
  projectName,
  timeAgo,
  event,
  hearts,
  comments,
}: (typeof projectCards)[0]) {
  return (
    <div
      style={{
        flexShrink: 0,
        width: 240,
        borderRadius: 16,
        overflow: "hidden",
        background: "#ffffff",
        boxShadow: "0 2px 16px rgba(0,0,0,0.10)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Project screenshot */}
      <div style={{ width: "100%", height: 190, overflow: "hidden", flexShrink: 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assets.projectCardPhoto}
          alt={projectName}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>

      {/* Card body */}
      <div style={{ padding: "16px 18px 18px", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        {/* Description text */}
        <p
          style={{
            fontFamily: "'Phantom Sans', system-ui, sans-serif",
            fontSize: "clamp(15px, 1.6vw, 20px)",
            color: "#17171d",
            margin: 0,
            lineHeight: 1.2,
            flex: 1,
          }}
        >
          <strong>{username}</strong> ({age}) from {country} made{" "}
          <strong>{projectName}</strong> {timeAgo}, a game for {event}.
        </p>

        {/* Stats row */}
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontFamily: "'Phantom Sans', system-ui, sans-serif",
              fontSize: "clamp(15px, 1.6vw, 20px)",
              color: "#555",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ec3750" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            {hearts}
          </span>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontFamily: "'Phantom Sans', system-ui, sans-serif",
              fontSize: "clamp(15px, 1.6vw, 20px)",
              color: "#555",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            {comments}
          </span>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section
      style={{
        position: "relative",
        background: "#f9fafc",
        paddingTop: 80,
        paddingBottom: 100,
      }}
    >
      {/* Background texture overlay */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assets.projectsBg}
          alt=""
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.15 }}
        />
      </div>

      {/* Creature overlay — 3.5 waves wide, front of everything including hero wave and images */}
      <div style={{ position: "absolute", right: 0, top: -500, width: "calc(3.5 * 100vw / 12)", pointerEvents: "none", zIndex: 100 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={assets.creatureOverlay} alt="" style={{ width: "100%", height: "auto", display: "block" }} />
      </div>

      {/* Headline */}
      <div
        className="section-padded"
        style={{
          position: "relative",
          zIndex: 5,
          paddingLeft: "clamp(24px, 15vw, 260px)",
          paddingRight: 32,
          marginBottom: 8,
          maxWidth: 1017 + 260,
        }}
      >
        <h2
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
        </h2>
        <h2
          style={{
            fontFamily: "'Zarathustra', Georgia, serif",
            fontSize: "clamp(26px, 3.2vw, 44px)",
            lineHeight: 1,
            margin: 0,
            fontWeight: "normal",
            background: "linear-gradient(90deg, #ec3750 0%, #ff8c37 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            display: "inline",
          }}
        >
          you made this:
        </h2>
      </div>

      {/* Subtext */}
      <div
        className="section-padded"
        style={{
          position: "relative",
          zIndex: 5,
          paddingLeft: "clamp(24px, 15vw, 260px)",
          paddingRight: 32,
          marginBottom: 40,
          maxWidth: 1279 + 260,
        }}
      >
        <p
          style={{
            fontFamily: "'Phantom Sans', system-ui, sans-serif",
            fontSize: "clamp(15px, 1.6vw, 20px)",
            color: "#17171d",
            lineHeight: 1.2,
            margin: 0,
          }}
        >
          100,000 teens started exactly where you are. We&rsquo;re here to help
          you build your first crazy thing.
        </p>
      </div>

      {/* Project card autoscrolling carousel */}
      <div style={{ position: "relative", zIndex: 5, marginBottom: 24, overflow: "hidden" }}>
        {/* Edge fade overlays */}
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 120, background: "linear-gradient(90deg, #f9fafc 0%, transparent 100%)", zIndex: 2, pointerEvents: "none" }} />
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 120, background: "linear-gradient(270deg, #f9fafc 0%, transparent 100%)", zIndex: 2, pointerEvents: "none" }} />

        <div
          className="carousel-track"
          style={{
            display: "flex",
            gap: 20,
            paddingTop: 8,
            paddingBottom: 16,
            width: "max-content",
          }}
        >
          {/* 3× the cards for seamless loop */}
          {[...projectCards, ...projectCards, ...projectCards].map((card, i) => (
            <ProjectCard key={i} {...card} />
          ))}
        </div>

        <style>{`
          .carousel-track {
            animation: carousel-scroll 55s linear infinite;
          }
          .carousel-track:hover {
            animation-play-state: paused;
          }
          @keyframes carousel-scroll {
            from { transform: translateX(0); }
            to { transform: translateX(-${5 * (300 + 20)}px); }
          }
        `}</style>
      </div>

      {/* CTA button — left-aligned, matching headline indent */}
      <div
        className="section-padded"
        style={{
          paddingLeft: "clamp(24px, 15vw, 260px)",
          paddingRight: 32,
          position: "relative",
          zIndex: 5,
          marginTop: 8,
        }}
      >
        <a
          href="#"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#17171d",
            color: "#ffffff",
            borderRadius: 41,
            height: 52,
            paddingLeft: 32,
            paddingRight: 32,
            fontFamily: "'Phantom Sans', system-ui, sans-serif",
            fontSize: "clamp(15px, 1.5vw, 20px)",
            fontWeight: "normal",
            textDecoration: "none",
            whiteSpace: "nowrap",
            cursor: "pointer",
          }}
        >
          Explore projects &amp; guides →
        </a>
      </div>

      {/* Downward wave — matches HeroSection wave height/amplitude */}
      <div
        className="wave-container"
        style={{
          position: "absolute",
          bottom: -40,
          left: 0,
          right: 0,
          lineHeight: 0,
          zIndex: 10,
          pointerEvents: "none",
        }}
      >
        {/* Back shadow layer — matches HeroSection shadow */}
        <svg viewBox="0 0 1920 40" preserveAspectRatio="none" style={{ width: "100%", height: 40, display: "block", position: "absolute", bottom: 0 }}>
          <path d="M0,0 L0,8 C40,8 40,27 80,27 C120,27 120,8 160,8 C200,8 200,27 240,27 C280,27 280,8 320,8 C360,8 360,27 400,27 C440,27 440,8 480,8 C520,8 520,27 560,27 C600,27 600,8 640,8 C680,8 680,27 720,27 C760,27 760,8 800,8 C840,8 840,27 880,27 C920,27 920,8 960,8 C1000,8 1000,27 1040,27 C1080,27 1080,8 1120,8 C1160,8 1160,27 1200,27 C1240,27 1240,8 1280,8 C1320,8 1320,27 1360,27 C1400,27 1400,8 1440,8 C1480,8 1480,27 1520,27 C1560,27 1560,8 1600,8 C1640,8 1640,27 1680,27 C1720,27 1720,8 1760,8 C1800,8 1800,27 1840,27 C1880,27 1880,8 1920,8 L1920,0 Z" fill="#f9fafc" />
        </svg>
        {/* Main fill layer — 40px, amplitude 19px matching HeroSection */}
        <svg viewBox="0 0 1920 40" preserveAspectRatio="none" style={{ width: "100%", height: 40, display: "block" }}>
          <path d="M0,0 L0,8 C40,8 40,27 80,27 C120,27 120,8 160,8 C200,8 200,27 240,27 C280,27 280,8 320,8 C360,8 360,27 400,27 C440,27 440,8 480,8 C520,8 520,27 560,27 C600,27 600,8 640,8 C680,8 680,27 720,27 C760,27 760,8 800,8 C840,8 840,27 880,27 C920,27 920,8 960,8 C1000,8 1000,27 1040,27 C1080,27 1080,8 1120,8 C1160,8 1160,27 1200,27 C1240,27 1240,8 1280,8 C1320,8 1320,27 1360,27 C1400,27 1400,8 1440,8 C1480,8 1480,27 1520,27 C1560,27 1560,8 1600,8 C1640,8 1640,27 1680,27 C1720,27 1720,8 1760,8 C1800,8 1800,27 1840,27 C1880,27 1880,8 1920,8 L1920,0 Z" fill="#f9fafc" />
        </svg>
        {/* Thin stroke wave — same as HeroSection stroke, positioned at fill edge */}
        <svg
          viewBox="0 0 1920 22"
          preserveAspectRatio="none"
          style={{ width: "100%", height: 22, display: "block", position: "absolute", top: 24, left: 0 }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,2 C40,2 40,18 80,18 C120,18 120,2 160,2 C200,2 200,18 240,18 C280,18 280,2 320,2 C360,2 360,18 400,18 C440,18 440,2 480,2 C520,2 520,18 560,18 C600,18 600,2 640,2 C680,2 680,18 720,18 C760,18 760,2 800,2 C840,2 840,18 880,18 C920,18 920,2 960,2 C1000,2 1000,18 1040,18 C1080,18 1080,2 1120,2 C1160,2 1160,18 1200,18 C1240,18 1240,2 1280,2 C1320,2 1320,18 1360,18 C1400,18 1400,2 1440,2 C1480,2 1480,18 1520,18 C1560,18 1560,2 1600,2 C1640,2 1640,18 1680,18 C1720,18 1720,2 1760,2 C1800,2 1800,18 1840,18 C1880,18 1880,2 1920,2"
            fill="none"
            stroke="#f9fafc"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </section>
  );
}
