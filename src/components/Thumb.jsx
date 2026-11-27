/** Abstract projectbeeld, opgebouwd uit de vormtaal van het logo (afgeronde blok, lens, kegel). */
const layouts = [
  (p) => (<><rect x="60" y="70" width="190" height="230" rx="26" fill={p.a} /><circle cx="260" cy="320" r="82" fill={p.b} /><circle cx="260" cy="320" r="30" fill={p.bg} /></>),
  (p) => (<><circle cx="200" cy="250" r="140" fill="none" stroke={p.a} strokeWidth="2" /><circle cx="200" cy="250" r="90" fill="none" stroke={p.a} strokeWidth="2" /><circle cx="200" cy="250" r="40" fill={p.b} /><circle cx="285" cy="170" r="10" fill={p.a} /></>),
  (p) => (<><path d="M60 360 L340 210 V400 Z" fill={p.a} /><rect x="70" y="90" width="150" height="150" rx="75" fill={p.b} /></>),
  (p) => (<><rect x="50" y="60" width="300" height="70" rx="35" fill={p.a} /><rect x="50" y="160" width="210" height="70" rx="35" fill={p.a} /><rect x="50" y="260" width="130" height="70" rx="35" fill={p.a} /><circle cx="300" cy="360" r="38" fill={p.b} /></>),
  (p) => (<>{[0,1,2,3,4,5].map((i) => <rect key={i} x={50 + i * 48} y={400 - (i + 2) * 48} width="34" height={(i + 2) * 48} rx="17" fill={i === 4 ? p.b : p.a} />)}</>),
  (p) => (<><rect x="80" y="60" width="240" height="300" rx="120" fill={p.a} /><circle cx="200" cy="190" r="56" fill={p.b} /><circle cx="214" cy="184" r="20" fill={p.a} /></>),
];

export default function Thumb({ p, className = "" }) {
  return (
    <svg className={`thumb ${className}`} viewBox="0 0 400 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="480" fill={p.bg} />
      {layouts[p.shape](p)}
    </svg>
  );
}
