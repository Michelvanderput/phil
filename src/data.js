// Placeholder-inhoud: vervang door echte films, cijfers en gegevens.
export const films = [
  { title: "Zout", type: "Documentaire", role: "Regie · Montage", runtime: "18:40", year: "2026", kind: "ocean" },
  { title: "Nachtdienst", type: "Korte film", role: "Regie · Grade", runtime: "12:05", year: "2026", kind: "neon" },
  { title: "Gouden Uur", type: "Commercial", role: "Camera · Montage", runtime: "01:00", year: "2025", kind: "dusk" },
  { title: "Stilte in Huis", type: "Korte film", role: "Regie · Montage", runtime: "09:32", year: "2025", kind: "window" },
  { title: "Zandzee", type: "Videoclip", role: "Regie · Grade", runtime: "03:48", year: "2024", kind: "dunes" },
  { title: "Voor het Doek", type: "Livefilm", role: "Camera · Montage", runtime: "52:10", year: "2024", kind: "stage" },
];

export const strip = [
  ["Regie", "dusk"], ["Camera", "neon"], ["Montage", "window"],
  ["Colorgrading", "ocean"], ["Sounddesign", "stage"], ["Motion", "dunes"],
];

export const steps = [
  { n: "01", t: "Script & storyboard", d: "Elke film begint met een scherpe vraag: wat moet de kijker voelen? Ik vertaal het naar scènes, shots en een ritme op papier.", kind: "window" },
  { n: "02", t: "Opname", d: "Compacte crew, natuurlijk licht waar het kan. Ik draai met een duidelijk plan en ruimte voor het toeval dat het beeld levend maakt.", kind: "dusk" },
  { n: "03", t: "Montage", d: "Hier wordt het verhaal gemaakt. Snijden, tempo, stilte, muziek: elke cut is een keuze die iets zegt.", kind: "neon" },
  { n: "04", t: "Grade & sound", d: "Kleur en geluid geven de film zijn gezicht. Van flat log-beeld naar een look die blijft hangen.", kind: "ocean" },
];

export const stats = [
  { value: 9, suffix: "", label: "jaar achter de camera" },
  { value: 70, suffix: "+", label: "films gemonteerd" },
  { value: 14, suffix: "", label: "festivalselecties" },
];

export const tools = ["DaVinci Resolve", "Premiere Pro", "After Effects", "Cinema camera's", "Sounddesign", "Drone"];

export const email = "hallo@phil.nl";
