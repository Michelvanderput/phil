// Gedithered "grainy gradient" texturen, eenmalig gegenereerd op een canvas.
const rng = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
const hex = (c) => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };

/**
 * Horizontaal naadloze golfband. `mode`:
 *  - down:  scherpe rand bovenaan, korrel die naar beneden uitdooft
 *  - up:    scherpe rand onderaan, korrel die naar boven uitdooft
 *  - solid: alles onder de golflijn is gevuld
 */
export function waveTexture({ W = 720, H = 405, color, color2, edgeColor, base = 0.3, amp = 0.05, cycles = 3, phase = 0, mode = "down", fade = 0.3, edge = 3, seed = 1, specks = 0, speckColor = "#3b2bff" }) {
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d");
  const img = ctx.createImageData(W, H);
  const d = img.data, R = rng(seed);
  const [r, g, b] = hex(color), [sr, sg, sb] = hex(speckColor), c2 = color2 ? hex(color2) : null, ec = edgeColor ? hex(edgeColor) : null;
  const A = (Math.PI * 2 * cycles) / W;
  const put = (x, y, rr, gg, bb) => { const i = (y * W + x) * 4; d[i] = rr; d[i + 1] = gg; d[i + 2] = bb; d[i + 3] = 255; };

  for (let x = 0; x < W; x++) {
    const e = (base + amp * (Math.sin(x * A + phase) + 0.45 * Math.sin(x * A * 2 + phase * 1.7 + 1))) * H;
    const len = fade * H;
    if (mode === "solid") {
      for (let y = Math.max(0, Math.ceil(e)); y < H; y++) put(x, y, r, g, b);
    } else if (mode === "down") {
      for (let y = Math.max(0, Math.floor(e)); y < Math.min(H, e + len); y++) {
        const t = (y - e) / len;
        const dens = y - e < edge ? 1 : Math.pow(1 - t, 1.6);
        if (R() < dens) {
          if (ec && y - e < edge) put(x, y, ec[0], ec[1], ec[2]);
          else if (c2 && R() < Math.pow(t, 0.9)) put(x, y, c2[0], c2[1], c2[2]);
          else put(x, y, r, g, b);
        } else if (specks && R() < specks * dens) put(x, y, sr, sg, sb);
      }
    } else {
      for (let y = Math.max(0, Math.floor(e - len)); y < Math.min(H, e); y++) {
        const t = (e - y) / len;
        const dens = e - y < edge ? 1 : Math.pow(1 - t, 1.6);
        if (R() < dens) {
          if (ec && e - y < edge) put(x, y, ec[0], ec[1], ec[2]);
          else if (c2 && R() < Math.pow(t, 0.9)) put(x, y, c2[0], c2[1], c2[2]);
          else put(x, y, r, g, b);
        } else if (specks && R() < specks * dens) put(x, y, sr, sg, sb);
      }
    }
  }
  ctx.putImageData(img, 0, 0);
  return cv.toDataURL();
}

const BODY = "M49 56A8 8 0 0 1 57 48H149A20 20 0 0 1 169 68V132A20 20 0 0 1 149 152H97V200A8 8 0 0 1 89 208H57A8 8 0 0 1 49 200Z M147 100A22 22 0 1 0 103 100A22 22 0 1 0 147 100Z";
const CONE = "M167 84A8 8 0 0 1 170.76 77.22L194.76 62.22A8 8 0 0 1 207 69L207 131A8 8 0 0 1 194.76 137.78L170.76 122.78A8 8 0 0 1 167 116Z";

function blurOnce(a, w, h, rad) {
  const tmp = new Float32Array(w * h), out = new Float32Array(w * h), n = 2 * rad + 1;
  const cx = (v) => Math.min(w - 1, Math.max(0, v)), cy = (v) => Math.min(h - 1, Math.max(0, v));
  for (let y = 0; y < h; y++) {
    let sum = 0;
    for (let x = -rad; x <= rad; x++) sum += a[y * w + cx(x)];
    for (let x = 0; x < w; x++) {
      tmp[y * w + x] = sum / n;
      sum += a[y * w + cx(x + rad + 1)] - a[y * w + cx(x - rad)];
    }
  }
  for (let x = 0; x < w; x++) {
    let sum = 0;
    for (let y = -rad; y <= rad; y++) sum += tmp[cy(y) * w + x];
    for (let y = 0; y < h; y++) {
      out[y * w + x] = sum / n;
      sum += tmp[cy(y + rad + 1) * w + x] - tmp[cy(y - rad) * w + x];
    }
  }
  return out;
}
const boxBlur = (a, w, h, rad) => blurOnce(blurOnce(a, w, h, rad), w, h, rad);

/** Randgrain (magenta/indigo stipple) dat alleen binnen de vorm valt. */
function rim(d, rule, box, scale, seed, radius = 6) {
  const w = Math.round(box.w * scale), h = Math.round(box.h * scale);
  const cv = document.createElement("canvas");
  cv.width = w; cv.height = h;
  const ctx = cv.getContext("2d", { willReadFrequently: true });
  ctx.scale(scale, scale); ctx.translate(-box.x, -box.y);
  ctx.fillStyle = "#000"; ctx.fill(new Path2D(d), rule);
  const raw = ctx.getImageData(0, 0, w, h).data;
  const mask = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) mask[i] = raw[i * 4 + 3] / 255;
  const blur = boxBlur(mask, w, h, Math.round(radius * scale));
  const out = ctx.createImageData(w, h), R = rng(seed);
  for (let i = 0; i < w * h; i++) {
    if (mask[i] < 0.99) continue;
    const dens = Math.pow(Math.min(1, Math.max(0, (0.93 - blur[i]) / 0.5)), 1.1);
    if (R() < dens) {
      const k = R();
      const c = k < 0.8 ? [226, 44, 240] : k < 0.93 ? [107, 31, 209] : [43, 31, 176];
      out.data[i * 4] = c[0]; out.data[i * 4 + 1] = c[1]; out.data[i * 4 + 2] = c[2]; out.data[i * 4 + 3] = 255;
    }
  }
  const o = document.createElement("canvas");
  o.width = w; o.height = h;
  o.getContext("2d").putImageData(out, 0, 0);
  return o.toDataURL();
}

let logo;
/** Drie korrelvarianten per vorm: wisselen ze snel af dan "kookt" de korrel zoals handgetekende animatie. */
export function logoTextures() {
  if (!logo) {
    logo = {
      body: [7, 19, 31].map((sd) => rim(BODY, "evenodd", { x: 49, y: 48, w: 120, h: 160 }, 2, sd)),
      cone: [11, 23, 37].map((sd) => rim(CONE, "nonzero", { x: 166, y: 60, w: 44, h: 80 }, 2, sd, 2.5)),
    };
  }
  return logo;
}
