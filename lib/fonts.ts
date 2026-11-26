import { IBM_Plex_Sans_Arabic } from "next/font/google";

// Thmanyah Sans (the app's font) waits on license confirmation for web use.
// IBM Plex Sans Arabic carries matching Latin glyphs, so English uses it too.
export const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-arabic",
  display: "swap",
});
