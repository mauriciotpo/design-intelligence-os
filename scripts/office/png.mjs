// Minimal PNG reader and writer for the virtual office art: 8-bit RGBA, not interlaced,
// which is what Pixel Agents and its previews use. No dependencies (Node's zlib only).
import { inflateSync, deflateSync } from 'node:zlib';

const SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

export function decode(buf) {
  if (!buf.subarray(0, 8).equals(SIGNATURE)) throw new Error('not a PNG');
  let pos = 8, width = 0, height = 0;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos), type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0); height = data.readUInt32BE(4);
      const [depth, colour, , , interlace] = data.subarray(8);
      if (depth !== 8 || colour !== 6 || interlace !== 0) throw new Error('only 8-bit RGBA, non-interlaced PNGs are supported');
    } else if (type === 'IDAT') idat.push(data);
    else if (type === 'IEND') break;
    pos += 12 + len;
  }
  const raw = inflateSync(Buffer.concat(idat)), stride = width * 4;
  const out = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)], line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let x = 0; x < stride; x++) {
      const a = x >= 4 ? out[y * stride + x - 4] : 0, b = y > 0 ? out[(y - 1) * stride + x] : 0;
      const c = x >= 4 && y > 0 ? out[(y - 1) * stride + x - 4] : 0;
      let v = line[x];
      if (filter === 1) v += a;
      else if (filter === 2) v += b;
      else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      out[y * stride + x] = v & 0xff;
    }
  }
  return { width, height, data: out };
}

export function encode({ width, height, data }) {
  const stride = width * 4, raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) data.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  const chunk = (type, body) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(body.length);
    const tb = Buffer.concat([Buffer.from(type, 'ascii'), body]);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(tb));
    return Buffer.concat([len, tb, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4); ihdr.set([8, 6, 0, 0, 0], 8);
  return Buffer.concat([SIGNATURE, chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

export const blank = (width, height) => ({ width, height, data: Buffer.alloc(width * height * 4) });

// Draws src over dst at (dx, dy), alpha-composited; pixels outside dst are dropped.
export function paste(dst, src, dx, dy) {
  for (let y = 0; y < src.height; y++) for (let x = 0; x < src.width; x++) {
    const tx = x + dx, ty = y + dy;
    if (tx < 0 || ty < 0 || tx >= dst.width || ty >= dst.height) continue;
    const s = (y * src.width + x) * 4, d = (ty * dst.width + tx) * 4, a = src.data[s + 3] / 255;
    if (!a) continue;
    const da = dst.data[d + 3] / 255, oa = a + da * (1 - a);
    for (let i = 0; i < 3; i++) dst.data[d + i] = Math.round((src.data[s + i] * a + dst.data[d + i] * da * (1 - a)) / oa);
    dst.data[d + 3] = Math.round(oa * 255);
  }
  return dst;
}

// Cuts frame `index` out of a Pixel Agents character preview: frames side by side, each
// `frameW` x `frameH` sprite pixels drawn as `scale` x `scale` blocks.
export function framefromPreview(preview, index, frameW = 16, frameH = 32) {
  const scale = Math.round(preview.height / frameH);
  if (scale < 1 || preview.width < frameW * scale * (index + 1)) throw new Error('unexpected preview size');
  const slot = Math.floor(preview.width / Math.floor(preview.width / (frameW * scale)));
  const out = blank(frameW, frameH);
  for (let y = 0; y < frameH; y++) for (let x = 0; x < frameW; x++) {
    const sx = index * slot + x * scale + (scale >> 1), sy = y * scale + (scale >> 1);
    preview.data.copy(out.data, (y * frameW + x) * 4, (sy * preview.width + sx) * 4, (sy * preview.width + sx) * 4 + 4);
  }
  return out;
}
