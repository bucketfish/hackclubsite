"use client";

import { assets } from "./assets";

const hackClubLinks = [
  "Philosophy",
  "Our Team & Board",
  "Jobs",
  "Branding",
  "Press Inquiries",
  "Donate",
  "Imprint",
];

const resourceLinks = [
  "Programs",
  "Community Events",
  "Perks",
  "Clubs",
  "HCB",
  "Code of Conduct",
  "Safeguarding Policy",
  "Privacy & Terms",
];

const socialIcons = [
  {
    label: "GitHub",
    path: "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z",
  },
  {
    label: "Twitter / X",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.629L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z",
  },
  {
    label: "YouTube",
    path: "M21.593 7.203a2.506 2.506 0 0 0-1.762-1.766C18.265 5.007 12 5 12 5s-6.264-.007-7.831.404a2.56 2.56 0 0 0-1.766 1.778c-.413 1.566-.417 4.814-.417 4.814s-.004 3.264.406 4.814c.23.857.905 1.534 1.763 1.765 1.582.43 7.83.437 7.83.437s6.265.007 7.831-.403a2.515 2.515 0 0 0 1.767-1.763c.414-1.565.417-4.812.417-4.812s.02-3.265-.407-4.831zM9.996 15.005l.005-6 5.207 3.005-5.212 2.995z",
  },
  {
    label: "Instagram",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z",
  },
];

export function Footer() {
  return (
    <footer
      style={{
        background: "#000000",
        color: "#ffffff",
        paddingTop: 80,
        paddingBottom: 60,
        paddingLeft: "clamp(24px, 6vw, 80px)",
        paddingRight: "clamp(24px, 6vw, 80px)",
        fontFamily: "'Phantom Sans', system-ui, sans-serif",
        position: "relative",
        overflow: "visible",
      }}
    >
      {/* Illustration — top edge exactly 300px above footer top */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={assets.illustration}
        alt=""
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          transform: "translateY(-40.5%)",
          width: "clamp(340px, 48vw, 680px)",
          height: "auto",
          display: "block",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-start",
          justifyContent: "flex-start",
          gap: "48px 64px",
          marginBottom: 64,
        }}
      >
        {/* ── Left column: branding + contact + socials ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 0, flexShrink: 0, width: 280 }}>
          {/* Flag logo */}
          <div style={{ marginBottom: 28 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assets.hackClubFlag}
              alt="Hack Club"
              style={{ width: 200, height: 70, display: "block", objectFit: "contain" }}
            />
          </div>

          {/* Tagline */}
          <p
            style={{
              fontWeight: 400,
              fontSize: 20,
              color: "#ffffff",
              margin: 0,
              marginBottom: 8,
              lineHeight: 1.2,
            }}
          >
            Where teens make cool stuff.
          </p>

          {/* Phone */}
          <p
            style={{
              fontWeight: 400,
              fontSize: 20,
              color: "#ffffff",
              margin: 0,
              marginBottom: 32,
              lineHeight: 1.2,
            }}
          >
            1-855-625-HACK (call toll-free)
          </p>

          {/* Social icons */}
          <div style={{ display: "flex", gap: 12 }}>
            {socialIcons.map((icon) => (
              <a
                key={icon.label}
                href="#"
                aria-label={icon.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 56,
                  height: 56,
                  borderRadius: 8,
                  background: "transparent",
                  flexShrink: 0,
                  transition: "opacity 0.15s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.8")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")
                }
              >
                <svg
                  width="44"
                  height="44"
                  viewBox="0 0 24 24"
                  fill="#ffffff"
                  aria-hidden="true"
                >
                  <path d={icon.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* ── Link columns: Hack Club + Resources side by side ── */}
        <div style={{ display: "flex", gap: 48, flexWrap: "wrap" }}>
        <div>
          <h4
            style={{
              fontWeight: 700,
              fontSize: 20,
              color: "#ffffff",
              margin: 0,
              marginBottom: 16,
              lineHeight: 1.2,
            }}
          >
            Hack Club
          </h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
            {hackClubLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  style={{
                    fontWeight: 400,
                    fontSize: 16,
                    color: "#ffffff",
                    textDecoration: "none",
                    opacity: 0.8,
                    transition: "opacity 0.15s",
                    display: "inline-block",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.8")
                  }
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Right column: Resources links ── */}
        <div style={{ minWidth: 140 }}>
          <h4
            style={{
              fontWeight: 700,
              fontSize: 20,
              color: "#ffffff",
              margin: 0,
              marginBottom: 16,
              lineHeight: 1.2,
            }}
          >
            Resources
          </h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
            {resourceLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  style={{
                    fontWeight: 400,
                    fontSize: 16,
                    color: "#ffffff",
                    textDecoration: "none",
                    opacity: 0.8,
                    transition: "opacity 0.15s",
                    display: "inline-block",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.8")
                  }
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
        </div>
      </div>

      {/* ── Copyright bar ── */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.12)",
          paddingTop: 32,
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        <p
          style={{
            fontWeight: 400,
            fontSize: 16,
            color: "#ffffff",
            opacity: 0.8,
            margin: 0,
          }}
        >
          © 2026 Hack Club. 501(c)(3) nonprofit (EIN: 81-2908499)
        </p>
      </div>
    </footer>
  );
}
