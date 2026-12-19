// Generates favicon.ico (32x32, PNG-in-ICO) with zero dependencies.
const fs = require("fs");
const zlib = require("zlib");

const S = 32;
const px = Buffer.alloc(S * S * 4);

function inRounded(x, y, r) {
  const cx = Math.min(Math.max(x, r), S - 1 - r);
  const cy = Math.min(Math.max(y, r), S - 1 - r);
  return (x - cx) ** 2 + (y - cy) ** 2 <= r * r;
}

for (let y = 0; y < S; y++) {
  for (let x = 0; x < S; x++) {
    const i = (y * S + x) * 4;
    if (!inRounded(x, y, 8)) continue;
    // diagonal violet gradient
    const t = (x + y) / (2 * S - 2);
    px[i] = Math.round(143 - 68 * t);     // R  #8f74ff -> #4b2fd6
    px[i + 1] = Math.round(116 - 69 * t); // G
    px[i + 2] = Math.round(255 - 41 * t); // B
    px[i + 3] = 255;
    // simple white "C" mark
    const dx = x - 15.5, dy = y - 15.5;
    const d = Math.sqrt(dx * dx + dy * dy);
    const inRing = d >= 5.5 && d <= 8.5;
    const gap = dx > 1.5 && Math.abs(dy) < 2.6;
    if (inRing && !gap) { px[i] = 255; px[i + 1] = 255; px[i + 2] = 255; }
  }
}

// build PNG
const raw = Buffer.alloc((S * 4 + 1) * S);
for (let y = 0; y < S; y++) {
  raw[y * (S * 4 + 1)] = 0;
  px.copy(raw, y * (S * 4 + 1) + 1, y * S * 4, (y + 1) * S * 4);
}

function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(zlib.crc32 ? zlib.crc32(td) : crc32(td) >>> 0);
  return Buffer.concat([len, td, crc]);
}

function crc32(buf) {
  let c, crc = 0xffffffff;
  for (let n = 0; n < buf.length; n++) {
    c = (crc ^ buf[n]) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xffffffff) >>> 0;
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(S, 0); ihdr.writeUInt32BE(S, 4);
ihdr[8] = 8; ihdr[9] = 6; // 8-bit RGBA

const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk("IHDR", ihdr),
  chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
  chunk("IEND", Buffer.alloc(0)),
]);

// ICO wrapper
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
const entry = Buffer.alloc(16);
entry[0] = S; entry[1] = S; entry[2] = 0; entry[3] = 0;
entry.writeUInt16LE(1, 4); entry.writeUInt16LE(32, 6);
entry.writeUInt32LE(png.length, 8); entry.writeUInt32LE(22, 12);

const ico = Buffer.concat([header, entry, png]);
fs.writeFileSync("favicon.ico", ico);
console.log("favicon.ico written:", ico.length, "bytes");
