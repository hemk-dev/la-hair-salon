import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const src = path.resolve('public/images/source');
const out = path.resolve('public/images');
await mkdir(out, { recursive: true });

const jobs = [
  { file: 'client-a.jpg', name: 'hero', widths: [800, 1600], heightRatio: 1.25 },
  { file: 'salon-blonde.jpg', name: 'blonde', widths: [700, 1200] },
  { file: 'winter-blonde.jpg', name: 'winter', widths: [700, 1200] },
  { file: 'look-magenta.jpg', name: 'magenta', widths: [700, 1200] },
  { file: 'glow-a.jpg', name: 'copper', widths: [700, 1200] },
  { file: 'glow-b.jpg', name: 'ash', widths: [700, 1200] },
  { file: 'color-a.jpg', name: 'teal', widths: [700, 1200] },
  { file: 'shine.jpg', name: 'violet', widths: [700, 1200] },
  { file: 'waves-a.jpg', name: 'child', widths: [700, 1200] },
  { file: 'waves-b.jpg', name: 'violet-back', widths: [700, 1200] },
  { file: 'mothers.jpg', name: 'pair', widths: [700, 1200] },
  { file: 'client-c.jpg', name: 'profile', widths: [700, 1200] },
  { file: 'client-b.jpg', name: 'face', widths: [700, 1200] },
  { file: 'services.jpg', name: 'services-board', widths: [700, 1100] },
  { file: 'cover.jpg', name: 'cover', widths: [800, 1200] },
];

for (const job of jobs) {
  const input = path.join(src, job.file);
  const meta = await sharp(input).metadata();
  for (const width of job.widths) {
    const base = sharp(input).rotate().resize({ width, withoutEnlargement: true });
    await base.clone().avif({ quality: 52 }).toFile(path.join(out, `${job.name}-${width}.avif`));
    await base.clone().webp({ quality: 74 }).toFile(path.join(out, `${job.name}-${width}.webp`));
    await base.clone().jpeg({ quality: 78, mozjpeg: true }).toFile(path.join(out, `${job.name}-${width}.jpg`));
  }
  console.log(job.name, meta.width, meta.height);
}

await sharp(path.join(src, 'client-a.jpg'))
  .rotate()
  .resize(1200, 630, { fit: 'cover', position: 'attention' })
  .jpeg({ quality: 80 })
  .toFile(path.join(out, '..', 'og.jpg'));

await sharp(path.join(src, 'logo.jpg'))
  .resize(180, 180)
  .png()
  .toFile(path.join(out, 'logo-180.png'));

await sharp(path.join(src, 'logo.jpg'))
  .resize(32, 32)
  .png()
  .toFile(path.resolve('public/favicon.png'));

console.log('images ready');
