"use client";

import { useState } from "react";
import { assets } from "./assets";

function EmailSignup() {
  const [email, setEmail] = useState("");

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        background: "#e0e6ed",
        borderRadius: 9999,
        width: "min(380px, 100%)",
        height: 52,
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
      }}
    >
      <style>{`
        #video-email-input::placeholder { opacity: 0.5; color: #17171d; }
      `}</style>
      <input
        id="video-email-input"
        type="email"
        placeholder="orpheus@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          flex: 1,
          background: "transparent",
          border: "none",
          outline: "none",
          paddingLeft: 22,
          paddingRight: 130,
          fontFamily: "'Phantom Sans', system-ui, sans-serif",
          fontSize: "clamp(15px, 1.6vw, 20px)",
          color: "#17171d",
        }}
      />
      <button
        onClick={() => {}}
        style={{
          position: "absolute",
          right: 4,
          background: "#17171d",
          color: "#ffffff",
          border: "none",
          borderRadius: 9999,
          width: 108,
          height: 42,
          fontFamily: "'Phantom Sans', system-ui, sans-serif",
          fontWeight: "normal",
          fontSize: "clamp(15px, 1.6vw, 20px)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        Join!
      </button>
    </div>
  );
}

// Community back-img photos — repeated to fill taller section
const backImgsBase = [
  assets.backImg1, assets.backImg2, assets.backImg3, assets.backImg4, assets.backImg5, assets.backImg6,
  assets.backImg7, assets.backImg8, assets.backImg9, assets.backImg10, assets.backImg11, assets.backImg12,
  assets.backImg13, assets.backImg14, assets.backImg15, assets.backImg16, assets.backImg17,
];
const backImgs = [...backImgsBase, ...backImgsBase, ...backImgsBase];

export function VideoSection() {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        paddingTop: 0,
        paddingBottom: 0,
      }}
    >
      {/* White fade from top (blends out of prior section) */}
      <div
        style={{
          position: "absolute",
          top: 0, left: 0, right: 0,
          height: 180,
          background: "linear-gradient(180deg, #ffffff 0%, transparent 100%)",
          zIndex: 3,
          pointerEvents: "none",
        }}
      />

      {/* Community photo collage background — 6-col grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gridTemplateRows: "380px repeat(4, auto)",
          gap: 0,
          zIndex: 0,
        }}
      >
        {/* bigCollage as full-width first row */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assets.bigCollage}
          alt=""
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            gridColumn: "1 / -1",
          }}
        />
        {backImgs.map((src, i) => (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            key={i}
            src={src}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        ))}
      </div>


      {/* Content — centered card/block that floats over the photo grid */}
      <div
        style={{
          position: "relative",
          zIndex: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          paddingTop: "clamp(160px, 20vw, 320px)",
          paddingBottom: "clamp(160px, 20vw, 320px)",
          paddingLeft: 24,
          paddingRight: 24,
        }}
      >
        {/* Card background — doesn't extend to edges */}
        <div
          style={{
            background: "#ffffff",
            borderRadius: 24,
            padding: "clamp(32px, 5vw, 60px) clamp(24px, 5vw, 60px)",
            width: "min(640px, calc(100vw - 48px))",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Headline */}
          <h2
            style={{
              fontFamily: "'Zarathustra', serif",
              fontWeight: "normal",
              fontSize: "clamp(26px, 3.2vw, 44px)",
              lineHeight: 1.05,
              color: "#17171d",
              margin: "0 auto 32px",
              maxWidth: 640,
            }}
          >
            {"Imagine a world where"}
            <span className="video-headline-break" style={{ display: "inline" }}>{" "}</span>
            <span
              style={{
                background: "linear-gradient(90deg, #ec3750 0%, #ff8c37 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              you joined Hack Club:
            </span>
          </h2>

          {/* Hero video */}
          <div
            style={{
              width: "min(520px, calc(100vw - 96px))",
              borderRadius: 12,
              overflow: "hidden",
              aspectRatio: "16 / 9",
              background: "rgba(0,0,0,0.3)",
              marginBottom: 32,
            }}
          >
            <iframe
              src="https://www.youtube.com/embed/-sxRdKtKNa0"
              title="Hack Club video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ width: "100%", height: "100%", border: "none", display: "block" }}
            />
          </div>

          {/* Email signup */}
          <div style={{ marginBottom: 12 }}>
            <EmailSignup />
          </div>

          {/* Italic subtitle */}
          <p
            style={{
              fontFamily: "'Phantom Sans', system-ui, sans-serif",
              fontStyle: "italic",
              fontSize: "clamp(13px, 1.4vw, 17px)",
              color: "rgba(0,0,0,0.5)",
              margin: 0,
            }}
          >
            For all teens aged 13–18.
          </p>
        </div>
      </div>

      {/* White fade at bottom into DonorsSection */}
      <div
        style={{
          position: "absolute",
          bottom: 0, left: 0, right: 0,
          height: 280,
          background: "linear-gradient(0deg, #ffffff 40%, transparent 100%)",
          zIndex: 3,
          pointerEvents: "none",
        }}
      />
    </section>
  );
}
