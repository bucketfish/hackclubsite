const theme = {
  config: {
    useColorSchemeMediaQuery: false,
  },

  colors: {
    text: "#17171d",
    background: "#ffffff",
    primary: "#ec3750",
    secondary: "#ff8c37",
    muted: "#f9fafc",
    dark: "#17171d",
    smoke: "#e0e6ed",
    slate: "#8492a6",
    sunken: "#f9fafc",
    accent: "#ec3750",
    // Legacy @hackclub/theme names used by ported pages
    red: "#ec3750",
    orange: "#ff8c37",
    yellow: "#ffd700",
    green: "#33d6a6",
    cyan: "#5bc0de",
    blue: "#338eda",
    purple: "#a633d6",
    modes: {},
  },

  fonts: {
    body: "'Phantom Sans', system-ui, -apple-system, sans-serif",
    heading: "'Zarathustra', serif",
    monospace: "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace",
  },

  fontSizes: [12, 14, 16, 20, 24, 32, 40, 48, 60, 72],
  // indices:  0   1   2   3   4   5   6   7   8   9

  fontWeights: {
    body: 400,
    heading: 400,
    bold: 700,
  },

  lineHeights: {
    body: 1.2,
    heading: 1,
    title: 0.95,
  },

  space: [0, 4, 8, 16, 24, 32, 48, 64, 80, 128, 192],
  // idx:  0  1  2   3   4   5   6   7   8    9   10

  radii: {
    default: 8,
    small: 4,
    extra: 12,
    card: 16,
    pill: 9999,
    circle: 99999,
    // compat
    base: 8,
  },

  shadows: {
    card: "0 2px 16px rgba(0,0,0,0.10)",
    cardHover: "2px 4px 6px rgba(0,0,0,0.25)",
    elevated: "0 4px 16px rgba(0,0,0,0.12)",
    sm: "0 2px 8px rgba(0,0,0,0.08)",
  },

  // ─── Text variants ────────────────────────────────────────────────────────
  text: {
    default: {
      fontFamily: "body",
      fontSize: 3,        // 20px
      color: "text",
      lineHeight: "body",
    },
    caption: {
      fontFamily: "body",
      fontSize: 2,        // 16px
      color: "slate",
      lineHeight: "body",
    },
    title: {
      fontFamily: "heading",
      fontWeight: "heading",
      lineHeight: "title",
      fontSize: [6, 7],   // 40–48px
      color: "text",
    },
    headline: {
      fontFamily: "heading",
      fontWeight: "heading",
      lineHeight: "heading",
      fontSize: 6,        // 40px
      color: "text",
    },
    subtitle: {
      fontFamily: "body",
      fontWeight: "body",
      fontSize: 3,        // 20px
      lineHeight: "body",
      color: "text",
    },
  },

  // ─── Button variants ──────────────────────────────────────────────────────
  buttons: {
    primary: {
      fontFamily: "body",
      fontSize: 3,        // 20px
      fontWeight: "body",
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      whiteSpace: "nowrap",
      textDecoration: "none",
      border: "none",
      borderRadius: "pill",
      height: 48,
      px: 5,              // 32px
      bg: "dark",
      color: "white",
      transition: "opacity 0.2s ease",
      "&:hover": { opacity: 0.85 },
    },
    cta: {
      variant: "buttons.primary",
      bg: "primary",
      color: "white",
    },
    outline: {
      variant: "buttons.primary",
      bg: "transparent",
      color: "primary",
      border: "2.5px solid",
      borderColor: "primary",
    },
    outlineDark: {
      variant: "buttons.primary",
      bg: "transparent",
      color: "text",
      border: "2px solid",
      borderColor: "text",
    },
  },

  // ─── Layout variants ──────────────────────────────────────────────────────
  layout: {
    container: {
      maxWidth: 1280,
      mx: "auto",
      px: ["clamp(24px, 14.29%, 220px)"],
    },
    wide: {
      maxWidth: 1440,
      mx: "auto",
      px: ["clamp(24px, 14.29%, 220px)"],
    },
    copy: {
      maxWidth: 680,
      mx: "auto",
    },
    copyPlus: {
      maxWidth: 720,
      mx: "auto",
    },
    narrow: {
      maxWidth: 540,
      mx: "auto",
    },
  },

  // ─── Card variants ────────────────────────────────────────────────────────
  cards: {
    primary: {
      bg: "background",
      borderRadius: "card",
      boxShadow: "cardHover",
      overflow: "hidden",
      p: 4,
    },
    sunken: {
      bg: "sunken",
      borderRadius: "card",
      p: 4,
    },
    outline: {
      bg: "background",
      borderRadius: "card",
      border: "1px solid",
      borderColor: "smoke",
      p: 4,
    },
    interactive: {
      bg: "background",
      borderRadius: "card",
      boxShadow: "card",
      overflow: "hidden",
      transition: "transform 0.06s ease, box-shadow 0.2s ease",
      willChange: "transform",
      cursor: "pointer",
      "&:hover": { boxShadow: "cardHover" },
    },
  },

  // ─── Forms ────────────────────────────────────────────────────────────────
  forms: {
    input: {
      fontFamily: "body",
      fontSize: 3,
      color: "text",
      bg: "smoke",
      border: "none",
      borderRadius: "pill",
      px: 4,
      py: 2,
      outline: "none",
      "::placeholder": { color: "slate" },
    },
  },

  // ─── Styles (MDX/global prose) ────────────────────────────────────────────
  styles: {
    root: {
      fontFamily: "body",
      fontSize: 3,
      color: "text",
      bg: "background",
      lineHeight: "body",
    },
    h1: { variant: "text.title", mt: 0, mb: 3 },
    h2: { variant: "text.headline", mt: 0, mb: 3 },
    h3: { fontFamily: "heading", fontSize: 4, fontWeight: "heading", mt: 0, mb: 2 },
    p: { fontFamily: "body", fontSize: 3, lineHeight: "body", mt: 0, mb: 3 },
    a: { color: "primary", textDecoration: "none", "&:hover": { textDecoration: "underline" } },
    pre: { fontFamily: "monospace", fontSize: 1, p: 3, borderRadius: "default", bg: "sunken", overflow: "auto" },
    code: { fontFamily: "monospace", fontSize: 1 },
    hr: { border: 0, borderBottom: "1px solid", borderColor: "smoke", my: 4 },
  },
} as const;

export default theme;
