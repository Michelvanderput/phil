import { useId } from "react";

/** Generieke filmstills (placeholders), puur SVG. Vervang later door echte frames of video. */
const mountains1 = "M0 650 L180 540 L320 610 L520 450 L720 620 L900 520 L1120 650 L1340 490 L1600 630 V900 H0Z";
const mountains2 = "M0 740 L220 650 L420 720 L640 620 L900 730 L1160 640 L1400 730 L1600 680 V900 H0Z";
const skyline = "M0 900V650H80V560H150V620H230V470H320V600H400V540H500V640H600V500H700V610H800V430H880V590H980V520H1080V640H1180V480H1280V600H1380V550H1480V630H1600V900Z";
const lit = [[250,500],[270,540],[340,620],[430,580],[530,560],[630,540],[650,600],[830,470],[850,520],[1010,560],[1210,520],[1230,580],[1410,590],[120,600],[760,640]];
const rain = Array.from({ length: 46 }, (_, i) => [(i * 137) % 1600, (i * 89) % 900]);

function Defs({ id, sky, extra }) {
  return (
    <defs>
      <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
        {sky.map((c, i) => <stop key={i} offset={i / (sky.length - 1)} stopColor={c} />)}
      </linearGradient>
      <radialGradient id={`${id}v`} cx="50%" cy="50%" r="75%">
        <stop offset="55%" stopColor="#000" stopOpacity="0" />
        <stop offset="100%" stopColor="#000" stopOpacity=".6" />
      </radialGradient>
      <radialGradient id={`${id}g`}>
        <stop offset="0" stopColor="#fff" stopOpacity=".95" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
      <filter id={`${id}b`}><feGaussianBlur stdDeviation="3 .6" /></filter>
      {extra}
    </defs>
  );
}

const Flare = ({ id, x, y, w = 1100 }) => (
  <rect x={x - w / 2} y={y - 2} width={w} height="4" fill="#fff" opacity=".55" filter={`url(#${id}b)`} />
);

export default function Still({ kind = "dusk", className = "" }) {
  const id = "st" + useId().replace(/[^a-z0-9]/gi, "");
  let scene;
  switch (kind) {
    case "neon":
      scene = (<>
        <Defs id={id} sky={["#16041f", "#6b1fd1", "#e22cf0"]} />
        <rect width="1600" height="900" fill={`url(#${id}s)`} />
        <path d={skyline} fill="#12031c" />
        {lit.map(([x, y], i) => <rect key={i} x={x} y={y} width="14" height="20" fill={i % 3 ? "#7dff8a" : "#f4ffe9"} />)}
        <rect y="760" width="1600" height="140" fill="#e22cf0" opacity=".25" />
        {rain.map(([x, y], i) => <line key={i} x1={x} y1={y} x2={x - 18} y2={y + 70} stroke="#cfe" strokeOpacity=".28" strokeWidth="2" />)}
        <Flare id={id} x={800} y={600} />
      </>);
      break;
    case "window":
      scene = (<>
        <Defs id={id} sky={["#2a0d3a", "#14041f"]} extra={<linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4ffe9" /><stop offset="1" stopColor="#f0a0ff" /></linearGradient>} />
        <rect width="1600" height="900" fill={`url(#${id}s)`} />
        <polygon points="480,640 1120,640 1500,900 120,900" fill="#f0c8ff" opacity=".18" />
        <rect x="480" y="150" width="640" height="490" fill={`url(#${id}w)`} />
        <path d="M800 150V640M480 395H1120" stroke="#14041f" strokeWidth="14" />
        <circle cx="610" cy="470" r="44" fill="#0d0216" />
        <path d="M545 640 Q550 520 610 515 Q670 520 675 640Z" fill="#0d0216" />
      </>);
      break;
    case "ocean":
      scene = (<>
        <Defs id={id} sky={["#1c0f6e", "#7a45e8", "#f7b8ff"]} extra={<linearGradient id={`${id}o`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b1fb0" /><stop offset="1" stopColor="#0d0640" /></linearGradient>} />
        <rect width="1600" height="900" fill={`url(#${id}s)`} />
        <circle cx="800" cy="520" r="150" fill={`url(#${id}g)`} />
        <circle cx="800" cy="520" r="62" fill="#f4ffe9" />
        <rect y="540" width="1600" height="360" fill={`url(#${id}o)`} />
        <rect x="735" y="540" width="130" height="360" fill="#f7d8ff" opacity=".5" filter={`url(#${id}b)`} />
        <path d="M0 640 Q200 620 400 640 T800 640 T1200 640 T1600 640" stroke="#fff" strokeOpacity=".16" strokeWidth="3" fill="none" />
        <path d="M0 740 Q200 715 400 740 T800 740 T1200 740 T1600 740" stroke="#fff" strokeOpacity=".12" strokeWidth="4" fill="none" />
        <Flare id={id} x={800} y={522} />
      </>);
      break;
    case "dunes":
      scene = (<>
        <Defs id={id} sky={["#ffd0f6", "#e22cf0", "#4a0f58"]} />
        <rect width="1600" height="900" fill={`url(#${id}s)`} />
        <circle cx="400" cy="310" r="220" fill={`url(#${id}g)`} opacity=".6" />
        <circle cx="400" cy="310" r="105" fill="#f4ffe9" />
        <path d="M0 640 Q400 520 800 630 T1600 590 V900 H0Z" fill="#c53be0" />
        <path d="M0 740 Q500 620 900 730 T1600 700 V900 H0Z" fill="#7a1f9a" />
        <path d="M0 830 Q600 740 1100 820 T1600 800 V900 H0Z" fill="#2a0838" />
        <Flare id={id} x={400} y={312} />
      </>);
      break;
    case "stage":
      scene = (<>
        <Defs id={id} sky={["#1d0630", "#0c0216"]} extra={<linearGradient id={`${id}l`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>} />
        <rect width="1600" height="900" fill={`url(#${id}s)`} />
        <polygon points="700,0 900,0 1180,900 420,900" fill={`url(#${id}l)`} />
        <polygon points="250,0 330,0 620,900 60,900" fill={`url(#${id}l)`} opacity=".4" />
        <polygon points="1270,0 1350,0 1540,900 980,900" fill={`url(#${id}l)`} opacity=".4" />
        <ellipse cx="800" cy="840" rx="330" ry="40" fill="#fff" opacity=".18" />
        <circle cx="800" cy="560" r="30" fill="#000" />
        <path d="M758 700 Q762 600 800 596 Q838 600 842 700 V840 H758Z" fill="#000" />
      </>);
      break;
    default: // dusk
      scene = (<>
        <Defs id={id} sky={["#2b1fb0", "#e22cf0", "#ffc2f6"]} />
        <rect width="1600" height="900" fill={`url(#${id}s)`} />
        <circle cx="1060" cy="560" r="210" fill={`url(#${id}g)`} opacity=".55" />
        <circle cx="1060" cy="560" r="70" fill="#f4ffe9" />
        <path d={mountains1} fill="#5a1470" opacity=".92" />
        <path d={mountains2} fill="#1a0830" />
        <Flare id={id} x={1060} y={562} />
      </>);
  }
  return (
    <svg className={`still ${className}`} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {scene}
      <rect width="1600" height="900" fill={`url(#${id}v)`} />
    </svg>
  );
}
