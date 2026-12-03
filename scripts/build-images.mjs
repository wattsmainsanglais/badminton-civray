// Builds the web images in public/images from the originals in raw/.
// Run with: npm run images
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

const out = 'public/images'
await mkdir(out, { recursive: true })

// Banner: trim the white margins, then a desktop and a mobile size
const trimmed = await sharp('raw/banner.png').trim({ background: '#ffffff', threshold: 20 }).toBuffer()
const meta = await sharp(trimmed).metadata()
console.log(`banner trimmed to ${meta.width}x${meta.height}`)
await sharp(trimmed).resize({ width: 1600 }).webp({ quality: 88 }).toFile(`${out}/banner-1600.webp`)
await sharp(trimmed).resize({ width: 800 }).webp({ quality: 88 }).toFile(`${out}/banner-800.webp`)

// Favicon: the right-hand shuttlecock from the banner, on a square
const shuttle = await sharp('raw/banner.png')
  .extract({ left: 1630, top: 255, width: 200, height: 200 })
  .toBuffer()
await sharp(shuttle).resize(512, 512).png().toFile('public/icon-512.png')
await sharp(shuttle).resize(180, 180).png().toFile('public/apple-touch-icon.png')
await sharp(shuttle).resize(48, 48).png().toFile('public/favicon.png')

// Social share image (1200x630), banner centred on white
const ogBanner = await sharp(trimmed).resize({ width: 1040 }).toBuffer()
const ogMeta = await sharp(ogBanner).metadata()
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#ffffff' } })
  .composite([{ input: ogBanner, left: 80, top: Math.round((630 - ogMeta.height) / 2) }])
  .jpeg({ quality: 88 })
  .toFile('public/og-image.jpg')

// Hall photos
for (const name of ['hall-wide', 'hall-pair', 'hall-doubles']) {
  for (const w of [1200, 700]) {
    await sharp(`raw/${name}.jpg`).rotate().resize({ width: w }).webp({ quality: 78 }).toFile(`${out}/${name}-${w}.webp`)
  }
}
console.log('done')
