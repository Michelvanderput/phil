export const C = {
  night: "#16041f", plum: "#35083f", plum2: "#4a0f58", violet: "#6b1fd1", indigo: "#2b1fb0", deep: "#170a52",
  magenta: "#e22cf0", lilac: "#c58bef", pale: "#f0c8ff", green: "#4cb848", cream: "#f4ffe9",
};

// Hero: gestapelde golven (achter -> voor) in de stijl van de referentie; eindigt in effen pruim.
export const heroLayers = [
  { color: C.magenta, color2: "#ff8cf0", edgeColor: "#1d0630", base: 0.1, amp: 0.055, cycles: 3, phase: 0.4, fade: 0.34, seed: 3, specks: 0.05, speckColor: C.indigo, dur: 90 },
  { color: C.indigo, color2: C.violet, edgeColor: "#10063a", base: 0.24, amp: 0.055, cycles: 4, phase: 1.9, fade: 0.3, seed: 5, specks: 0.04, speckColor: C.magenta, dur: 70 },
  { color: C.lilac, color2: C.pale, edgeColor: "#2a0a4a", base: 0.38, amp: 0.065, cycles: 3, phase: 3.1, fade: 0.32, seed: 8, specks: 0.05, speckColor: C.indigo, dur: 110 },
  { color: C.plum2, color2: C.violet, edgeColor: "#14031c", base: 0.5, amp: 0.055, cycles: 5, phase: 0.9, fade: 0.26, seed: 13, dur: 80 },
  { color: C.magenta, color2: C.lilac, edgeColor: "#1d0630", base: 0.6, amp: 0.065, cycles: 3, phase: 2.4, fade: 0.3, seed: 17, specks: 0.05, speckColor: C.violet, dur: 100 },
  { color: C.lilac, color2: "#ffe3ff", edgeColor: "#2a0a4a", base: 0.72, amp: 0.055, cycles: 4, phase: 4.0, fade: 0.22, seed: 21, dur: 75 },
  { color: C.plum, edgeColor: "#14031c", base: 0.86, amp: 0.045, cycles: 3, phase: 1.3, mode: "solid", seed: 25, dur: 95 },
];

// Subtiele donkere golven als texturen op donkere secties.
export const darkLayers = (a, b, c) => [
  { color: a, base: 0.08, amp: 0.06, cycles: 3, phase: 0.5, fade: 0.4, seed: 31, dur: 110 },
  { color: b, base: 0.4, amp: 0.06, cycles: 4, phase: 2.2, fade: 0.38, seed: 33, dur: 90 },
  { color: c, base: 0.7, amp: 0.06, cycles: 3, phase: 3.6, fade: 0.36, seed: 35, dur: 120 },
];

// Scheiding tussen twee secties: twee korrelbanden en dan de effen kleur van de volgende sectie.
export const dividerLayers = (t1, t2, to, s = 1) => [
  { color: t1, edgeColor: "#1d0630", base: 0.08, amp: 0.1, cycles: 3, phase: s, fade: 0.7, seed: 40 + s, specks: 0.04, speckColor: C.indigo, dur: 80 },
  { color: t2, edgeColor: "#1d0630", base: 0.3, amp: 0.12, cycles: 4, phase: s + 2, fade: 0.55, seed: 50 + s, specks: 0.04, speckColor: C.magenta, dur: 65 },
  { color: to, base: 0.58, amp: 0.13, cycles: 3, phase: s + 4, mode: "solid", seed: 60 + s, dur: 90 },
];
