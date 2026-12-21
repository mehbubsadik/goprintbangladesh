// Builds transparent logo, mark, favicon and social image from public/logo-source.jpg
// Run: node scripts/make-brand-assets.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const src = path.join(root, "brand-source", "logo-source.jpg");
const outBrand = path.join(root, "public", "brand");
const appDir = path.join(root, "app");
fs.mkdirSync(outBrand, { recursive: true });

const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height, C = info.channels;
const lum = (x, y) => {
  const i = (y * W + x) * C;
  return 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
};

const px = (x, y) => { const i = (y * W + x) * C; return [data[i], data[i + 1], data[i + 2]]; };
const bgCenter = px(540, 300);
const bgEdge = px(30, 30);
console.log("bg center", bgCenter, "bg edge", bgEdge);

const LOW = 95, HIGH = 225;
const alphaAt = (x, y) => {
  const a = (lum(x, y) - LOW) / (HIGH - LOW);
  return Math.max(0, Math.min(1, a));
};

const Y0 = 330, Y1 = 660, X0 = 60, X1 = W - 60;
let minX = W, maxX = 0, minY = H, maxY = 0;
for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) {
  if (alphaAt(x, y) > 0.5) {
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
  }
}
console.log("logo bbox", { minX, maxX, minY, maxY });

const PAD = 14;
const cx0 = minX - PAD, cy0 = minY - PAD;
const cw = maxX - minX + 1 + PAD * 2, ch = maxY - minY + 1 + PAD * 2;

const buildRGBA = (x0, y0, w, h, rgb) => {
  const out = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const sx = x0 + x, sy = y0 + y;
    const o = (y * w + x) * 4;
    out[o] = rgb[0]; out[o + 1] = rgb[1]; out[o + 2] = rgb[2];
    out[o + 3] = Math.round(alphaAt(sx, sy) * 255);
  }
  return out;
};

const save = (buf, w, h, file) =>
  sharp(buf, { raw: { width: w, height: h, channels: 4 } }).png({ compressionLevel: 9 }).toFile(file);

await save(buildRGBA(cx0, cy0, cw, ch, [255, 255, 255]), cw, ch, path.join(outBrand, "logo-white.png"));
await save(buildRGBA(cx0, cy0, cw, ch, [26, 20, 64]), cw, ch, path.join(outBrand, "logo-ink.png"));

const wordBottom = minY + Math.round((maxY - minY) * 0.64);
const occ = new Array(W).fill(0);
for (let x = X0; x < X1; x++) for (let y = minY; y <= wordBottom; y++) if (alphaAt(x, y) > 0.5) occ[x]++;
let x = maxX;
while (x > minX && occ[x] === 0) x--;
const markRight = x;
while (x > minX && occ[x] > 0) x--;
const markLeft = x + 1;
console.log("mark columns", markLeft, markRight);

let mMinY = H, mMaxY = 0;
for (let xx = markLeft; xx <= markRight; xx++) for (let y = Y0; y < Y1; y++) {
  if (alphaAt(xx, y) > 0.5) { if (y < mMinY) mMinY = y; if (y > mMaxY) mMaxY = y; }
}
mMaxY = Math.min(mMaxY, wordBottom + 6);
const mw = markRight - markLeft + 1, mh = mMaxY - mMinY + 1;
console.log("mark size", mw, mh);
const markBuf = buildRGBA(markLeft, mMinY, mw, mh, [255, 255, 255]);
const markPng = await sharp(markBuf, { raw: { width: mw, height: mh, channels: 4 } }).png().toBuffer();
fs.writeFileSync(path.join(outBrand, "mark-white.png"), markPng);

const tileColor = { r: bgCenter[0], g: bgCenter[1], b: bgCenter[2] };
const makeTile = async (size, radiusPct) => {
  const inner = Math.round(size * 0.58);
  const mark = await sharp(markPng).resize({ width: inner, height: inner, fit: "inside" }).toBuffer();
  const base = sharp({ create: { width: size, height: size, channels: 4, background: { ...tileColor, alpha: 1 } } });
  let img = await base.composite([{ input: mark, gravity: "center" }]).png().toBuffer();
  if (radiusPct > 0) {
    const r = Math.round(size * radiusPct);
    const mask = Buffer.from(`<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" ry="${r}"/></svg>`);
    img = await sharp(img).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  }
  return img;
};

fs.writeFileSync(path.join(appDir, "icon.png"), await makeTile(512, 0.22));
fs.writeFileSync(path.join(appDir, "apple-icon.png"), await makeTile(180, 0));

const sizes = [16, 32, 48];
const pngs = [];
for (const s of sizes) pngs.push(await makeTile(s, 0.2).then((b) => sharp(b).resize(s, s).png().toBuffer()));
const header = Buffer.alloc(6); header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const dirs = [];
sizes.forEach((s, i) => {
  const d = Buffer.alloc(16);
  d[0] = s; d[1] = s; d[2] = 0; d[3] = 0; d.writeUInt16LE(1, 4); d.writeUInt16LE(32, 6);
  d.writeUInt32LE(pngs[i].length, 8); d.writeUInt32LE(offset, 12);
  offset += pngs[i].length; dirs.push(d);
});
fs.writeFileSync(path.join(appDir, "favicon.ico"), Buffer.concat([header, ...dirs, ...pngs]));

const logoBuf = await sharp(buildRGBA(cx0, cy0, cw, ch, [255, 255, 255]), { raw: { width: cw, height: ch, channels: 4 } })
  .resize({ width: 760 }).png().toBuffer();
const c1 = `rgb(${bgCenter.join(",")})`, c2 = `rgb(${bgEdge.map((v) => Math.max(0, v - 8)).join(",")})`;
const bgSvg = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="g" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs><rect width="1200" height="630" fill="url(#g)"/></svg>`);
await sharp(bgSvg).composite([{ input: logoBuf, gravity: "center" }]).jpeg({ quality: 90 }).toFile(path.join(root, "public", "og-image.jpg"));

console.log("done");
