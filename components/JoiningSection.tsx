"use client";

import { assets } from "./assets";

const slackStats = [
  { label: "2,132 Currently Online", icon: "green-dot" },
  { label: "26,225 Total Channels", icon: "hash" },
  { label: "114,119 Daily Messages", icon: "envelope" },
  { label: "104,064 Total Members", icon: "person" },
];

function SlackStatBadge({
  icon,
  label,
}: {
  icon: string;
  label: string;
}) {
  const iconContent = () => {
    if (icon === "green-dot") {
      return (
        <span
          style={{
            display: "inline-block",
            width: 12,
            height: 12,
            borderRadius: "50%",
            background: "#22c55e",
            flexShrink: 0,
          }}
        />
      );
    }
    if (icon === "hash") {
      return (
        <span
          style={{
            fontFamily: "'Zarathustra', serif",
            fontSize: 20,
            lineHeight: 1,
            color: "#000",
            flexShrink: 0,
          }}
        >
          #
        </span>
      );
    }
    if (icon === "envelope") {
      return (
        <span
          style={{
            fontSize: 16,
            lineHeight: 1,
            color: "#000",
            flexShrink: 0,
          }}
        >
          ✉
        </span>
      );
    }
    // person
    return (
      <span
        style={{
          fontSize: 16,
          lineHeight: 1,
          color: "#000",
          flexShrink: 0,
        }}
      >
        👤
      </span>
    );
  };

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        background: "#ffffff",
        border: "1px solid #000000",
        borderRadius: 52,
        height: 50,
        paddingLeft: 20,
        paddingRight: 24,
        whiteSpace: "nowrap",
        flexShrink: 0,
        minWidth: 260,
      }}
    >
      {iconContent()}
      <span
        style={{
          fontFamily: "'Phantom Sans', system-ui, sans-serif",
          fontSize: 20,
          color: "#000000",
          fontWeight: "normal",
        }}
      >
        {label}
      </span>
    </div>
  );
}

export function JoiningSection() {
  return (
    <section
      style={{
        background: "#f9fafc",
        paddingTop: 80,
        paddingBottom: 96,
        position: "relative",
      }}
    >
      {/* Creature1 — right side, centered on top wave */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={assets.creature1}
        alt=""
        style={{
          position: "absolute",
          right: 0,
          top: -22,
          width: "calc(544 / 1920 * 100vw)",
          height: "auto",
          transform: "translateY(calc(-50% - 8px))",
          zIndex: 30,
          pointerEvents: "none",
        }}
      />

      {/* Wavy top border — matches HeroSection WaveDivider exactly */}
      <div
        className="wave-container"
        style={{
          position: "absolute",
          top: -54,
          left: 0,
          right: 0,
          lineHeight: 0,
          zIndex: 25,
          pointerEvents: "none",
        }}
      >
        {/* Thin stroke wave on top */}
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
        {/* Main fill wave */}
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
      <div
        className="section-padded"
        style={{
          maxWidth: 1366,
          margin: "0 auto",
          paddingLeft: "clamp(24px, 14.29%, 195px)",
          paddingRight: "clamp(24px, 14.29%, 195px)",
        }}
      >
        {/* Section headline */}
        <h2
          style={{
            fontFamily: "'Zarathustra', serif",
            fontSize: 40,
            fontWeight: "normal",
            lineHeight: 0.9,
            color: "#000000",
            margin: "0 0 20px",
            width: 1022,
            maxWidth: "100%",
          }}
        >
          Everything that comes with joining.
        </h2>

        {/* Sub-headline */}
        <p
          style={{
            fontFamily: "'Phantom Sans', system-ui, sans-serif",
            fontSize: 20,
            color: "#000000",
            margin: "0 0 48px",
            lineHeight: 1.2,
          }}
        >
          {"Hack Club isn\u2019t just events \u2014 here\u2019s what you get as part of the community."}
        </p>

        {/* Cards stack */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 30,
          }}
        >
          {/* ── Card 1: Our online community ── */}
          <div
            style={{
              position: "relative",
              borderRadius: 16,
              overflow: "visible",
            }}
          >
            {/* Background + overlay clipped to rounded corners */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 16,
                overflow: "hidden",
              }}
            >
              {/* Background photo */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assets.joiningCard1Bg}
                alt=""
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                }}
              />
              {/* Dark overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(0,0,0,0.7)",
                }}
              />
            </div>

            {/* Content — normal flow so card shrinks to fit */}
            <div className="joining-card1-content" style={{ position: "relative", zIndex: 1, padding: "32px 44px 32px", maxWidth: "calc(100% - 260px)" }}>
              {/* Icon + title row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  marginBottom: 12,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assets.joiningCard1Icon}
                  alt="Slack"
                  style={{
                    width: 40,
                    height: 40,
                    objectFit: "contain",
                    borderRadius: 12,
                    flexShrink: 0,
                    marginRight: 8,
                  }}
                />
                <h3
                  style={{
                    fontFamily: "'Zarathustra', serif",
                    fontSize: 40,
                    fontWeight: "normal",
                    lineHeight: 1,
                    color: "#ffffff",
                    margin: 0,
                  }}
                >
                  Our online community
                </h3>
              </div>

              {/* Body text */}
              <p
                style={{
                  fontFamily: "'Phantom Sans', system-ui, sans-serif",
                  fontSize: 20,
                  color: "#ffffff",
                  margin: 0,
                  lineHeight: 1.2,
                }}
              >
                Chat, collaborate, and hang out with tens of thousands of teen makers from around the world. Find people working on the same weird projects as you, get help when you&rsquo;re stuck, or just #lounge.
              </p>
              <p
                style={{
                  fontFamily: "'Phantom Sans', system-ui, sans-serif",
                  fontSize: 20,
                  color: "#ffffff",
                  margin: "1em 0 0",
                  lineHeight: 1.2,
                }}
              >
                We also host AMAs with people like Sal Khan, George Hotz, and Lady Ada &mdash; people we really wanted to talk to, so we just invited them.
              </p>
              {/* CTA Button */}
              <a
                href="#"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  paddingLeft: 20,
                  paddingRight: 20,
                  height: 44,
                  background: "#ec3750",
                  color: "#ffffff",
                  borderRadius: 32,
                  fontFamily: "'Phantom Sans', system-ui, sans-serif",
                  fontSize: 20,
                  fontWeight: "normal",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                  marginTop: 16,
                }}
              className="cta-btn"
              >
                Join the Slack <span className="btn-arrow">→</span>
              </a>
            </div>

            {/* Slack stats badges — overflow off right edge, hidden on mobile */}
            <div
              className="joining-slack-stats"
              style={{
                position: "absolute",
                right: -60,
                top: 32,
                bottom: 32,
                display: "flex",
                flexDirection: "column",
                gap: 10,
                alignItems: "flex-end",
                justifyContent: "center",
              }}
            >
              {slackStats.map((stat) => (
                <SlackStatBadge key={stat.label} icon={stat.icon} label={stat.label} />
              ))}
            </div>
          </div>

          {/* ── Card 2: HCB ── */}
          <div
            style={{
              position: "relative",
              borderRadius: 16,
              overflow: "visible",
            }}
          >
            {/* Background + overlay clipped to rounded corners */}
            <div style={{ position: "absolute", inset: 0, borderRadius: 16, overflow: "hidden" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assets.joiningCard2Bg}
                alt=""
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(0,0,0,0.7)",
                }}
              />
            </div>

            {/* Right decorative image — hangs off right edge, hidden on mobile */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assets.joiningCard2Right}
              alt=""
              className="joining-card2-deco"
              style={{
                position: "absolute",
                right: -60,
                top: 110,
                width: 380,
                height: 216,
                objectFit: "cover",
                zIndex: 1,
              }}
            />

            {/* Content — normal flow */}
            <div className="joining-card-content" style={{ position: "relative", zIndex: 2, padding: "32px 44px 32px" }}>
              {/* Icon + title — full width since image is below the header */}
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assets.joiningCard2Icon}
                  alt="HCB"
                  style={{ width: 50, height: 50, objectFit: "contain", flexShrink: 0 }}
                />
                <h3
                  style={{
                    fontFamily: "'Zarathustra', serif",
                    fontSize: 40,
                    fontWeight: "normal",
                    lineHeight: 1,
                    color: "#ffffff",
                    margin: 0,
                  }}
                >
                  HCB &mdash; run your event like a nonprofit
                </h3>
              </div>
              {/* Body text — constrained to leave room for right image */}
              <div className="joining-card2-body" style={{ maxWidth: "calc(100% - 340px)" }}>
              <p style={{ fontFamily: "'Phantom Sans', system-ui, sans-serif", fontSize: 20, color: "#ffffff", margin: 0, lineHeight: 1.2 }}>
                Got an idea for a hackathon, club, or event? HCB gives your team the financial tools to accept donations, manage money, and operate under a real 501(c)(3) umbrella &mdash; no paperwork nightmare.
              </p>
              <p style={{ fontFamily: "'Phantom Sans', system-ui, sans-serif", fontSize: 20, color: "#ffffff", margin: "1em 0 0", lineHeight: 1.2 }}>
                Already used by 700+ student teams running world-class events
              </p>
              </div>
              <a
                href="#"
                style={{
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  paddingLeft: 20, paddingRight: 20, height: 44,
                  background: "#ec3750", color: "#ffffff", borderRadius: 32,
                  fontFamily: "'Phantom Sans', system-ui, sans-serif", fontSize: 20,
                  fontWeight: "normal", textDecoration: "none", whiteSpace: "nowrap", cursor: "pointer", marginTop: 16,
                }}
              className="cta-btn"
              >
                Start fundraising <span className="btn-arrow">→</span>
              </a>
            </div>
          </div>

          {/* ── Card 3: Clubs ── */}
          <div style={{ position: "relative", borderRadius: 16 }}>
            {/* Background + overlay */}
            <div style={{ position: "absolute", inset: 0, borderRadius: 16, overflow: "hidden" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assets.joiningCard3Bg}
                alt=""
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
              />
              <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.7)" }} />
            </div>

            {/* Content — normal flow */}
            <div className="joining-card-content" style={{ position: "relative", zIndex: 1, padding: "32px 44px 32px", maxWidth: "calc(100% - 88px)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 12 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={assets.joiningCard3Icon} alt="" style={{ width: 48, height: 48, objectFit: "contain", flexShrink: 0 }} />
                <h3 style={{ fontFamily: "'Zarathustra', serif", fontSize: 40, fontWeight: "normal", lineHeight: 1, color: "#ffffff", margin: 0 }}>
                  1,500+ in-person clubs
                </h3>
              </div>
              <p style={{ fontFamily: "'Phantom Sans', system-ui, sans-serif", fontSize: 20, color: "#ffffff", margin: 0, lineHeight: 1.2 }}>
                There are Hack Clubs at high schools all over the world. Each one is a place where you build real projects from day one &mdash; no boring lectures, no prerequisites.
              </p>
              <p style={{ fontFamily: "'Phantom Sans', system-ui, sans-serif", fontSize: 20, color: "#ffffff", margin: "1em 0 0", lineHeight: 1.2 }}>
                Find one near you, or start your own and we&rsquo;ll help you get it off the ground.
              </p>
              <a
                href="#"
                style={{
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  paddingLeft: 20, paddingRight: 20, height: 44,
                  background: "#ec3750", color: "#ffffff", borderRadius: 32,
                  fontFamily: "'Phantom Sans', system-ui, sans-serif", fontSize: 20,
                  fontWeight: "normal", textDecoration: "none", whiteSpace: "nowrap", cursor: "pointer", marginTop: 16,
                }}
              className="cta-btn"
              >
                Start or find a club <span className="btn-arrow">→</span>
              </a>
            </div>
          </div>

          {/* ── Card 4: Free stuff ── */}
          <div style={{ position: "relative", borderRadius: 16 }}>
            {/* Background + overlay */}
            <div style={{ position: "absolute", inset: 0, borderRadius: 16, overflow: "hidden" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assets.joiningCard4Bg}
                alt=""
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
              />
              <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.7)" }} />
            </div>

            {/* Content — normal flow */}
            <div className="joining-card-content" style={{ position: "relative", zIndex: 1, padding: "32px 44px 32px", maxWidth: "calc(100% - 88px)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 12 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={assets.joiningCard4Icon} alt="" style={{ width: 58, height: 58, objectFit: "contain", flexShrink: 0 }} />
                <h3 style={{ fontFamily: "'Zarathustra', serif", fontSize: 40, fontWeight: "normal", lineHeight: 1, color: "#ffffff", margin: 0 }}>
                  Free stuff, just for joining
                </h3>
              </div>
              <p style={{ fontFamily: "'Phantom Sans', system-ui, sans-serif", fontSize: 20, color: "#ffffff", margin: 0, lineHeight: 1.2 }}>
                GitHub Education, Brilliant Premium, CodeCrafters membership, and a bunch more &mdash; all unlocked just by being part of Hack Club. No catch, no cost.
              </p>
              <a
                href="#"
                style={{
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  paddingLeft: 20, paddingRight: 20, height: 44,
                  background: "#ec3750", color: "#ffffff", borderRadius: 32,
                  fontFamily: "'Phantom Sans', system-ui, sans-serif", fontSize: 20,
                  fontWeight: "normal", textDecoration: "none", whiteSpace: "nowrap", cursor: "pointer", marginTop: 16,
                }}
              className="cta-btn"
              >
                See all perks <span className="btn-arrow">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .joining-slack-stats { display: none !important; }
          .joining-card1-content { max-width: 100% !important; padding: 24px 20px !important; }
          .joining-card-content { max-width: 100% !important; padding: 24px 20px !important; }
          .joining-card2-deco { display: none !important; }
          .joining-card2-body { max-width: 100% !important; }
        }
      `}</style>
    </section>
  );
}
