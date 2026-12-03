// The favicon_io icons have a fake checkerboard "transparency" baked in.
// Flood-fill from the edges over the neutral checker pixels and paint them white,
// then build every icon size from that (white rounded tile for browser tabs).
import sharp from 'sharp'
const src = 'raw/favicon_io/android-chrome-512x512.png'
const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
const { width: w, height: h } = info
const isBg = (i) => {
  const r = data[i], g = data[i + 1], b = data[i + 2]
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  return max - min < 30 && min > 120
}
const seen = new Uint8Array(w * h)
const stack = []
for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x)
for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1)
while (stack.length) {
  const p = stack.pop()
  if (seen[p]) continue
  seen[p] = 1
  if (!isBg(p * 4)) continue
  data[p * 4] = data[p * 4 + 1] = data[p * 4 + 2] = 255
  const x = p % w, y = (p / w) | 0
  if (x > 0) stack.push(p - 1)
  if (x < w - 1) stack.push(p + 1)
  if (y > 0) stack.push(p - w)
  if (y < h - 1) stack.push(p + w)
}
const clean = await sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer()

// Square, opaque white versions (Apple and Android round them themselves)
await sharp(clean).resize(180, 180).flatten({ background: '#ffffff' }).png().toFile('public/apple-touch-icon.png')
await sharp(clean).resize(192, 192).png().toFile('public/android-chrome-192x192.png')
await sharp(clean).resize(512, 512).png().toFile('public/android-chrome-512x512.png')

// Rounded tile for browser tabs
const r = Math.round(w * 0.22)
const mask = Buffer.from(`<svg width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${r}" fill="#fff"/></svg>`)
const tile = await sharp(clean).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer()
await sharp(tile).resize(32, 32).png().toFile('public/favicon-32x32.png')
await sharp(tile).resize(16, 16).png().toFile('public/favicon-16x16.png')

// favicon.ico with PNG-encoded 16, 32 and 48 entries
const sizes = [16, 32, 48]
const pngs = await Promise.all(sizes.map((s) => sharp(tile).resize(s, s).png().toBuffer()))
const header = Buffer.alloc(6 + 16 * sizes.length)
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4)
let offset = header.length
sizes.forEach((s, i) => {
  const e = 6 + 16 * i
  header.writeUInt8(s, e); header.writeUInt8(s, e + 1)
  header.writeUInt16LE(1, e + 4); header.writeUInt16LE(32, e + 6)
  header.writeUInt32LE(pngs[i].length, e + 8); header.writeUInt32LE(offset, e + 12)
  offset += pngs[i].length
})
const { writeFile } = await import('node:fs/promises')
await writeFile('public/favicon.ico', Buffer.concat([header, ...pngs]))
console.log('icons written')
