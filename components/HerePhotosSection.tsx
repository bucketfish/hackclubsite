"use client";

import { assets } from "./assets";

const photos = [
  {
    src: assets.herePhoto1,
    logo: (
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {/* Daydream — two-part logo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={assets.hereLogoDaydream1} alt="Daydream" style={{ height: 52, width: "auto", display: "block" }} />
      </div>
    ),
    caption: "100 high school game jams in 100 cities around the world, all on the same weekend",
  },
  {
    src: assets.herePhoto2,
    logo: (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={assets.hereLogoUndercity}
        alt="Undercity"
        style={{
          height: 58,
          width: "auto",
          display: "block",
          filter: "drop-shadow(2px 2px 0px #000)",
        }}
      />
    ),
    caption: "A 4-day hardware hackathon in GitHub HQ, San Francisco.",
  },
  {
    src: assets.herePhoto3,
    logo: (
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={assets.sticker} alt="" style={{ height: 56, width: "auto", display: "block" }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={assets.hereLogoJuice1} alt="Juice" style={{ height: 44, width: "auto", display: "block" }} />
      </div>
    ),
    caption: "100 teenagers ran a popup games cafe in Shanghai for seven days.",
  },
];

export function HerePhotosSection() {
  return (
    <section
      className="section-padded"
      style={{
        background: "#ffffff",
        paddingTop: 48,
        paddingBottom: 80,
        paddingLeft: "clamp(24px, 14.29%, 220px)",
        paddingRight: "clamp(24px, 14.29%, 220px)",
      }}
    >
      {/* Tagline */}
      <p
        style={{
          fontFamily: "'Phantom Sans', system-ui, sans-serif",
          fontSize: "clamp(15px, 1.6vw, 20px)",
          color: "#17171d",
          textAlign: "center",
          marginBottom: 36,
          marginTop: 0,
          lineHeight: 1.2,
        }}
      >
        We&apos;ve done this countless times before.
        <br />
        See more on our{" "}
        <a
          href="https://www.youtube.com/@HackClubHQ"
          style={{ color: "#ec3750", textDecoration: "none" }}
          onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
          onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
        >
          Youtube.
        </a>
      </p>

      {/* 3-column photo + logo + caption grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "clamp(8px, 1.2vw, 16px)",
          marginBottom: 56,
        }}
        className="here-photos-grid"
      >
        {photos.map((photo, i) => (
          <div key={i}>
            {/* Photo thumbnail / video embed */}
            <div
              style={{
                borderRadius: 8,
                overflow: "hidden",
                aspectRatio: "16 / 9",
                marginBottom: 14,
                position: "relative",
              }}
            >
              <iframe
                src={[
                  "https://www.youtube.com/embed/vvdoW2gh9YU",
                  "https://www.youtube.com/embed/kaEFv7e49mo",
                  "https://www.youtube.com/embed/Gtjyyu82pw4",
                ][i]}
                title="Hack Club video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ width: "100%", height: "100%", border: "none", display: "block" }}
              />
            </div>

            {/* Event logo — centered */}
            <div style={{ marginBottom: 10, display: "flex", justifyContent: "center" }}>
              {photo.logo}
            </div>

            {/* Caption — centered */}
            <p
              style={{
                fontFamily: "'Phantom Sans', system-ui, sans-serif",
                fontSize: "clamp(15px, 1.6vw, 20px)",
                color: "#17171d",
                margin: 0,
                lineHeight: 1.2,
                textAlign: "center",
              }}
            >
              {photo.caption}
            </p>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 640px) {
          .here-photos-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
        @media (min-width: 641px) and (max-width: 900px) {
          .here-photos-grid {
            display: flex !important;
            flex-wrap: wrap;
            justify-content: center;
            gap: 32px !important;
          }
          .here-photos-grid > div {
            flex: 0 0 calc(50% - 16px);
          }
        }
      `}</style>
    </section>
  );
}
