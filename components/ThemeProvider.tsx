"use client";

import { ThemeProvider as ThemeUIProvider } from "theme-ui";
import theme from "../lib/theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return <ThemeUIProvider theme={theme as any}>{children}</ThemeUIProvider>;
}
