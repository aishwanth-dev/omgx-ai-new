import { COUNTRIES } from "./content";

/** Organisations served, as listed in the existing delivery record. */
export const CLIENTS = [
  "TVS Motor Company",
  "IFB",
  "Bosch",
  "Southern Railways",
  "Indian Railways",
  "BMTC",
  "GVK",
  "Ashok Leyland",
  "APC",
  "Wrigley's",
];

/** Logo files in public/clients (cropped, transparent background). `h` is the display height in px. */
export const CLIENT_LOGOS: Record<string, { src: string; h: number }> = {
  "TVS Motor Company": { src: "/clients/tvs.svg", h: 30 },
  IFB: { src: "/clients/ifb.png", h: 40 },
  Bosch: { src: "/clients/bosch.svg", h: 26 },
  "Southern Railways": { src: "/clients/southern-railway.png", h: 46 },
  "Indian Railways": { src: "/clients/indian-railways.png", h: 46 },
  BMTC: { src: "/clients/bmtc.png", h: 46 },
  GVK: { src: "/clients/gvk.png", h: 32 },
  "Ashok Leyland": { src: "/clients/ashok-leyland.svg", h: 34 },
  APC: { src: "/clients/apc.svg", h: 32 },
  "Wrigley's": { src: "/clients/wrigley.svg", h: 24 },
};

const KEYS = ["india", "vietnam", "china", "singapore", "indonesia", "kenya"];

export const MARKERS = COUNTRIES.map((c, i) => ({
  key: KEYS[i] ?? `m-${i}`,
  name: c.name,
  lat: c.lat,
  lon: c.lon,
  role: c.role,
  relation: c.relation,
}));

export const SHORT: Record<string, string> = {
  India: "IN",
  Vietnam: "VN",
  China: "CN",
  Singapore: "SG",
  Indonesia: "ID",
  Kenya: "KE",
};
