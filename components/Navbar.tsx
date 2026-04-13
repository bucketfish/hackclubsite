"use client";

import { useState, useRef } from "react";
import { usePathname } from "next/navigation";
import { assets } from "./assets";

const aboutItems = [
  { label: "Philosophy", href: "/philosophy" },
  { label: "Philanthropy", href: "/philanthropy" },
  { label: "Team & Board", href: "/team" },
  { label: "Jobs", href: "/jobs" },
  { label: "Branding Guide", href: "/brand" },
  { label: "Press Inquiries", href: "/press" },
];

const resourceItems = [
  { label: "HCB Fiscal Sponsorship", href: "/fiscal-sponsorship" },
  { label: "Hacker Toolbox", href: "https://hackclub.com/toolbox" },
  { label: "Newsletter", href: "https://hackclub.com/newsletter" },
  { label: "Code of Conduct", href: "/conduct" },
  { label: "Privacy & Terms", href: "/privacy" },
];

const navLinks = [
  { label: "About ▾", href: "#", dropdown: aboutItems },
  { label: "Projects", href: "#" },
  { label: "Programs", href: "/programs" },
  { label: "Clubs", href: "#" },
  { label: "Resources ▾", href: "#", dropdown: resourceItems },
  { label: "Donate", href: "#" },
];

function DropdownMenu({ items }: { items: { label: string; href: string }[] }) {
  return (
    <div
      style={{
        position: "absolute",
        top: "calc(100% + 8px)",
        left: "50%",
        transform: "translateX(-50%)",
        background: "#ffffff",
        borderRadius: 12,
        boxShadow: "0 8px 32px rgba(0,0,0,0.13)",
        padding: "8px 0",
        minWidth: 220,
        zIndex: 100,
        pointerEvents: "auto",
      }}
    >
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          style={{
            display: "block",
            padding: "10px 20px",
            fontFamily: "'Phantom Sans', system-ui, sans-serif",
            fontSize: 18,
            color: "#17171d",
            textDecoration: "none",
            whiteSpace: "nowrap",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#f9fafc")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          {item.label}
        </a>
      ))}
    </div>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  const handleMouseEnter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 120);
  };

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
        {/* Logo */}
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
          {navLinks.map(({ label, href, dropdown }) => {
            const active = href !== "#" && pathname.startsWith(href);
            if (dropdown) {
              return (
                <div
                  key={label}
                  style={{ position: "relative" }}
                  onMouseEnter={() => handleMouseEnter(label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <a
                    href={href}
                    style={{
                      fontFamily: "'Phantom Sans', system-ui, sans-serif",
                      fontWeight: active ? "bold" : "normal",
                      fontSize: 20,
                      color: "#17171d",
                      textDecoration: "none",
                      whiteSpace: "nowrap",
                      opacity: openDropdown === label ? 0.6 : 1,
                      transition: "opacity 0.15s",
                      display: "block",
                    }}
                  >
                    {label}
                  </a>
                  {openDropdown === label && (
                    <DropdownMenu items={dropdown} />
                  )}
                </div>
              );
            }
            return (
              <a
                key={label}
                href={href}
                style={{
                  fontFamily: "'Phantom Sans', system-ui, sans-serif",
                  fontWeight: active ? "bold" : "normal",
                  fontSize: 20,
                  color: "#17171d",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  opacity: 1,
                  transition: "opacity 0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.6")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                {label}
              </a>
            );
          })}

          {/* Join the community pill button */}
          <a
            href="https://slack.hackclub.com"
            className="dark-btn"
            style={{
              fontFamily: "'Phantom Sans', system-ui, sans-serif",
              fontWeight: "normal",
              fontSize: 20,
              color: "#ffffff",
              textDecoration: "none",
              background: "#17171d",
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
          >
            Join the community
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
          {navLinks.map(({ label, href, dropdown }) => {
            const active = href !== "#" && pathname.startsWith(href);
            return (
              <div key={label}>
                <a href={href} style={{ fontFamily: "'Phantom Sans', system-ui, sans-serif", fontWeight: active ? "bold" : "normal", fontSize: 20, color: "#17171d", textDecoration: "none" }}>
                  {label}
                </a>
                {dropdown && (
                  <div style={{ paddingLeft: 16, marginTop: 6, display: "flex", flexDirection: "column", gap: 8 }}>
                    {dropdown.map((item) => (
                      <a key={item.label} href={item.href} style={{ fontFamily: "'Phantom Sans', system-ui, sans-serif", fontSize: 17, color: "#17171d", textDecoration: "none", opacity: 0.7 }}>
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <a href="https://slack.hackclub.com" className="dark-btn" style={{ fontFamily: "'Phantom Sans', system-ui, sans-serif", fontSize: 20, color: "#ffffff", textDecoration: "none", background: "#17171d", borderRadius: 9999, padding: "10px 24px", textAlign: "center", marginTop: 4, display: "block" }}>
            Join the community
          </a>
        </div>
      )}
    </>
  );
}
