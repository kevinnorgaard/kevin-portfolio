// Turns a screenshot into the two WebP sizes the site uses:
//   npm run images -- ~/Desktop/my-app.png   →  public/images/my-app.webp + my-app-800.webp
import { basename, extname, join } from 'path'
import sharp from 'sharp' // installed with Next.js

const files = process.argv.slice(2)
if (files.length === 0) {
  console.error('Usage: npm run images -- <image> [<image> ...]')
  process.exit(1)
}

for (const file of files) {
  const name = basename(file, extname(file))
  for (const [suffix, width] of [['', 1840], ['-800', 800]]) {
    const out = join('public/images', `${name}${suffix}.webp`)
    const { size } = await sharp(file)
      .autoOrient()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(out)
    console.log(`✓ ${out} (${Math.round(size / 1024)} kB)`)
  }
}
