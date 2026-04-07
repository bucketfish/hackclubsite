"use client";

import { useState } from "react";
import { assets } from "./assets";

const navLinks = ["About ▾", "Projects", "Programs", "Clubs", "Resources ▾", "Donate"];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav
        className="absolute left-0 right-0 z-50 flex items-center justify-between"
        style={{
          top: 0,
          paddingLeft: 32,
          paddingRight: 55,
          height: 80,
        }}
      >
        {/* Logo — Red Hack Club pennant */}
        <a href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assets.hackClubLogoRed}
            alt="Hack Club"
            style={{ height: 48, width: "auto", display: "block", objectFit: "contain" }}
          />
        </a>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center" style={{ gap: 24 }}>
          {navLinks.map((item) => (
            <a
              key={item}
              href="#"
              style={{
                fontFamily: "'Phantom Sans', sans-serif",
                fontWeight: "normal",
                fontSize: 18,
                color: "#17171d",
                textDecoration: "none",
                whiteSpace: "nowrap",
                opacity: 1,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.6")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              {item}
            </a>
          ))}

          {/* Start Hacking pill button */}
          <a
            href="#"
            style={{
              fontFamily: "'Phantom Sans', sans-serif",
              fontWeight: "normal",
              fontSize: 16,
              color: "#17171d",
              textDecoration: "none",
              background: "#e0e6ed",
              borderRadius: 9999,
              height: 44,
              paddingLeft: 20,
              paddingRight: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Start Hacking
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col justify-center items-center"
          style={{ width: 40, height: 40, gap: 5, background: "none", border: "none", cursor: "pointer", marginLeft: "auto" }}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: "block",
                width: 24,
                height: 2,
                background: "#17171d",
                borderRadius: 2,
                transform: i === 0 && mobileOpen ? "translateY(7px) rotate(45deg)" : i === 2 && mobileOpen ? "translateY(-7px) rotate(-45deg)" : "none",
                opacity: i === 1 && mobileOpen ? 0 : 1,
                transition: "transform 0.2s, opacity 0.2s",
              }}
            />
          ))}
        </button>
      </nav>

      {mobileOpen && (
        <div
          className="md:hidden absolute left-0 right-0 z-40 flex flex-col"
          style={{
            top: 80,
            background: "rgba(254,242,243,0.97)",
            backdropFilter: "blur(8px)",
            borderBottom: "1px solid rgba(0,0,0,0.08)",
            padding: "16px 32px 20px",
            gap: 14,
          }}
        >
          {navLinks.map((item) => (
            <a key={item} href="#" style={{ fontFamily: "'Phantom Sans', sans-serif", fontSize: 17, color: "#17171d", textDecoration: "none" }}>
              {item}
            </a>
          ))}
          <a href="#" style={{ fontFamily: "'Phantom Sans', sans-serif", fontSize: 16, color: "#17171d", textDecoration: "none", background: "#e0e6ed", borderRadius: 9999, padding: "10px 24px", textAlign: "center", marginTop: 4, display: "block" }}>
            Start Hacking
          </a>
        </div>
      )}
    </>
  );
}
