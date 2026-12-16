import type { Locale } from "./timeline";
import type { Labels } from "./types";

export const LABELS: Record<Locale, Labels> = {
  en: {
    phases: ["Propose", "Vote", "Schedule"],
    phase: "Phase",
    schellingPoint: "Schelling point",
    openSource: "Free & open source",
    live: "Live",
    optional: "optional",
  },
  de: {
    phases: ["Vorschlagen", "Abstimmen", "Planen"],
    phase: "Phase",
    schellingPoint: "Schelling-Punkt",
    openSource: "Kostenlos & Open Source",
    live: "Live",
    optional: "optional",
  },
  "es-ES": {
    phases: ["Proponer", "Votar", "Programar"],
    phase: "Fase",
    schellingPoint: "Punto de Schelling",
    openSource: "Gratis y de código abierto",
    live: "En directo",
    optional: "opcional",
  },
  "pt-PT": {
    phases: ["Propor", "Votar", "Programar"],
    phase: "Fase",
    schellingPoint: "Ponto de Schelling",
    openSource: "Gratuito e de código aberto",
    live: "Em direto",
    optional: "opcional",
  },
};
