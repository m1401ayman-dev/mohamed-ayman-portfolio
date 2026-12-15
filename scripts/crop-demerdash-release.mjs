import sharp from 'sharp'
import path from 'node:path'
import fs from 'node:fs/promises'

const root = process.cwd()
const publicSourceDir = path.join(root, 'public/images/projects/demerdash-hospital')
const privateSourceDir = path.join(root, 'source-assets/demerdash')
const outputDir = path.join(publicSourceDir, 'release')
await fs.mkdir(outputDir, { recursive: true })

// A/B are 1920×1020 Navisworks captures. These measured crops exclude the
// application title bar/ribbon and account handle.
const summaryAB = { left: 40, top: 180, width: 1280, height: 295 }
const viewportAB = { left: 1360, top: 185, width: 555, height: 795 }

// C is 1332×795. Public output is deliberately limited to the top Clash
// Detective status block so Selection A/B model filenames are never shipped.
const summaryC = { left: 0, top: 0, width: 1332, height: 325 }

await Promise.all([
  sharp(path.join(publicSourceDir, 'clash-review-02.webp')).extract(summaryAB).webp({ quality: 78, effort: 6 }).toFile(path.join(outputDir, 'summary-a.webp')),
  sharp(path.join(publicSourceDir, 'clash-review-01.webp')).extract(summaryAB).webp({ quality: 78, effort: 6 }).toFile(path.join(outputDir, 'summary-b.webp')),
  sharp(path.join(publicSourceDir, 'clash-review-01.webp')).extract(viewportAB).webp({ quality: 76, effort: 6 }).toFile(path.join(outputDir, 'viewport.webp')),
  sharp(path.join(privateSourceDir, 'final-clash-status.png')).extract(summaryC).webp({ quality: 82, effort: 6 }).toFile(path.join(outputDir, 'final-status.webp')),
  sharp(path.join(privateSourceDir, 'model-overview.png')).webp({ quality: 80, effort: 6 }).toFile(path.join(outputDir, 'model-overview.webp')),
])

console.log('Demerdash release crops written to', outputDir)
