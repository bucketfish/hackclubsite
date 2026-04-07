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
        width: "min(616px, calc(100vw - 48px))",
        height: 54,
        boxShadow: "none",
      }}
    >
      <style>{`
        #ready-email-input::placeholder { opacity: 0.5; color: #17171d; }
      `}</style>
      <input
        id="ready-email-input"
        type="email"
        placeholder="email@email.email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          flex: 1,
          background: "transparent",
          border: "none",
          outline: "none",
          paddingLeft: 28,
          paddingRight: 160,
          fontFamily: "'Phantom Sans', system-ui, sans-serif",
          fontSize: 20,
          color: "#17171d",
        }}
      />
      <button
        onClick={() => {}}
        style={{
          position: "absolute",
          right: 6,
          background: "#ffffff",
          color: "#17171d",
          border: "none",
          borderRadius: 9999,
          width: 100,
          height: 40,
          fontFamily: "'Phantom Sans', system-ui, sans-serif",
          fontWeight: "normal",
          fontSize: 18,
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

export function ReadySection() {
  return (
    <section
      style={{
        position: "relative",
        background: "#f9fafc",
        paddingTop: "clamp(80px, 15vw, 192px)",
        paddingBottom: "clamp(60px, 10vw, 120px)",
        paddingLeft: 24,
        paddingRight: 24,
        textAlign: "center",
      }}
    >
      {/* Centred content — Figma order: headline → email → description → button → italic */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 720,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* "Ready?" headline */}
        <h2
          style={{
            fontFamily: "'Zarathustra', serif",
            fontWeight: 400,
            fontSize: "clamp(48px, 7vw, 80px)",
            lineHeight: 1,
            color: "#17171d",
            margin: "0 0 24px",
          }}
        >
          Ready?
        </h2>

        {/* Email pill */}
        <EmailSignup />

        {/* "Get started" body copy */}
        <p
          style={{
            fontFamily: "'Phantom Sans', system-ui, sans-serif",
            fontWeight: 400,
            fontSize: "clamp(15px, 1.6vw, 20px)",
            color: "#17171d",
            margin: "48px 0 0",
            lineHeight: 1.2,
          }}
        >
          Get started with building something real.
        </p>

        {/* "Explore current programs" button */}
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
            paddingLeft: 36,
            paddingRight: 36,
            fontFamily: "'Phantom Sans', system-ui, sans-serif",
            fontSize: "clamp(14px, 1.6vw, 20px)",
            fontWeight: "normal",
            textDecoration: "none",
            whiteSpace: "nowrap",
            cursor: "pointer",
            marginTop: 16,
          }}
        >
          Explore current programs →
        </a>

        {/* Italic subtitle */}
        <p
          style={{
            fontFamily: "'Phantom Sans', system-ui, sans-serif",
            fontWeight: 400,
            fontStyle: "italic",
            fontSize: "clamp(13px, 1.5vw, 18px)",
            color: "#17171d",
            margin: "20px 0 0",
            lineHeight: 1.2,
          }}
        >
          For all teens aged 13–18.
        </p>
      </div>
    </section>
  );
}
