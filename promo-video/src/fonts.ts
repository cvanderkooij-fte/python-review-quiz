import { loadFont } from "@remotion/google-fonts/NunitoSans";

// Nunito Sans is the open stand-in for Avenir named in the FTE house style.
export const { fontFamily } = loadFont("normal", {
  weights: ["400", "600", "800", "900"],
  subsets: ["latin"],
});
