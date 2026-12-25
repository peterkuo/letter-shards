// Generates minimalist laid-stationery & wax-seal PNG icons for Letter Shards (zero dependencies).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([u32(data.length), input, u32(crc32(input))]);
}

function blend(bg, fg, alpha) {
  const a = Math.max(0, Math.min(1, alpha));
  return [
    Math.round(bg[0] * (1 - a) + fg[0] * a),
    Math.round(bg[1] * (1 - a) + fg[1] * a),
    Math.round(bg[2] * (1 - a) + fg[2] * a)
  ];
}

function sdRoundedBox(px, py, bx, by, r) {
  const qx = Math.abs(px) - bx + r;
  const qy = Math.abs(py) - by + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

function sdSegment(px, py, ax, ay, bx, by) {
  const pax = px - ax, pay = py - ay;
  const bax = bx - ax, bay = by - ay;
  const h = Math.max(0, Math.min(1, (pax * bax + pay * bay) / (bax * bax + bay * bay)));
  return Math.hypot(pax - bax * h, pay - bay * h);
}

const bgSeal = [0x6e, 0x32, 0x30];     // sealing-wax burgundy cover
const paperBack = [0xe8, 0xde, 0xcf];  // tucked stationery edge
const paperFront = [0xf9, 0xf4, 0xeb]; // warm laid letter paper
const ink = [0x2b, 0x22, 0x1c];        // sepia ink crease
const crease = [0xc8, 0xba, 0xa8];     // soft envelope fold
const sealGold = [0xa6, 0x76, 0x3a];   // brass-gold inner ring
const sealRed = [0x8c, 0x33, 0x2c];    // wax seal dot

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const raw = Buffer.alloc((n * 3 + 1) * n);
  const aa = 1.6 / n;
  for (let y = 0; y < n; y++) {
    const rowOffset = y * (n * 3 + 1);
    raw[rowOffset] = 0;
    for (let x = 0; x < n; x++) {
      const u = (x + 0.5) / n - 0.5;
      const v = (y + 0.5) / n - 0.5;
      let col = bgSeal;

      // Subtle rotated tucked sheet peeking above the envelope
      const cos = Math.cos(0.09), sin = Math.sin(0.09);
      const su = u * cos - v * sin;
      const sv = u * sin + v * cos + 0.055;
      const dSheet = sdRoundedBox(su, sv, 0.255, 0.195, 0.025);
      if (dSheet < aa) col = blend(col, paperBack, 0.65 * (0.5 - dSheet / aa + 0.5));

      // Main folded stationery envelope body
      const ey = v - 0.03;
      const dEnv = sdRoundedBox(u, ey, 0.305, 0.205, 0.032);
      col = blend(col, paperFront, 0.5 - dEnv / (aa * 1.2));

      // Delicate bottom envelope diagonal folds (inside envelope bounds)
      if (dEnv < 0) {
        // Subtle horizontal laid-paper fiber texture
        if (Math.sin(y * 1.35) > 0.72) col = blend(col, crease, 0.12);

        const dBotL = sdSegment(u, ey, -0.295, 0.195, -0.05, -0.015) - 0.006;
        const dBotR = sdSegment(u, ey, 0.295, 0.195, 0.05, -0.015) - 0.006;
        if (dBotL < aa) col = blend(col, crease, 0.65 * (0.5 - dBotL / aa));
        if (dBotR < aa) col = blend(col, crease, 0.65 * (0.5 - dBotR / aa));

        // Top envelope triangular flap crease
        const dFlapL = sdSegment(u, ey, -0.295, -0.195, 0, 0.032) - 0.0085;
        const dFlapR = sdSegment(u, ey, 0.295, -0.195, 0, 0.032) - 0.0085;
        if (dFlapL < aa) col = blend(col, ink, 0.42 * (0.5 - dFlapL / aa));
        if (dFlapR < aa) col = blend(col, ink, 0.42 * (0.5 - dFlapR / aa));
      }

      // Centered wax seal stamp closing the flap
      const dWaxOuter = Math.hypot(u, ey - 0.032) - 0.072;
      const dWaxRing = Math.abs(Math.hypot(u, ey - 0.032) - 0.048) - 0.006;
      const dWaxInner = Math.hypot(u, ey - 0.032) - 0.022;
      if (dWaxOuter < aa) col = blend(col, sealRed, 0.5 - dWaxOuter / aa);
      if (dWaxRing < aa) col = blend(col, sealGold, 0.62 * (0.5 - dWaxRing / aa));
      if (dWaxInner < aa) col = blend(col, sealGold, 0.42 * (0.5 - dWaxInner / aa));

      const px = rowOffset + 1 + x * 3;
      raw[px] = col[0];
      raw[px + 1] = col[1];
      raw[px + 2] = col[2];
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([u32(n), u32(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync(`icons/app-${n}.png`, png);
}
console.log('Generated icons/app-180.png, app-192.png, app-512.png');
