import { loadFont } from "@remotion/google-fonts/Montserrat";

export const { fontFamily } = loadFont("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin", "latin-ext"],
});

export const colors = {
  paper: "#fbf7f0",
  gridLine: "#ece4d6",
  ink: "#1a1a1a",
  muted: "#6b7280",
  pip: "#e05a5a",
  pipDark: "#b83f3f",
  brand: "#e11d48",
  friend: "#3a86c8",
  notes: ["#ffe27a", "#ffb3c1", "#a8e6cf", "#a0c4ff", "#ffd6a5"],
};
