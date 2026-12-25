import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const publicDir = path.resolve('public');
fs.mkdirSync(publicDir, { recursive: true });

// Crisp editorial rounded-tile logo for Viwix Media
const logoSvg = `
<svg width="512" height="512" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="viwixGrad" x1="40" y1="32" x2="472" y2="480" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#243CA8" />
      <stop offset="52%" stop-color="#3459D8" />
      <stop offset="100%" stop-color="#6B48EF" />
    </linearGradient>
    <linearGradient id="shine" x1="0" y1="0" x2="512" y2="512" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22" />
      <stop offset="45%" stop-color="#FFFFFF" stop-opacity="0" />
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="116" fill="url(#viwixGrad)" />
  <rect width="512" height="512" rx="116" fill="url(#shine)" />
  <!-- Geometric editorial V monogram -->
  <path
    d="M132 146H198L256 306L314 146H380L286 382H226L132 146Z"
    fill="#FFFFFF"
  />
  <!-- Subtle editorial dot accent -->
  <circle cx="384" cy="364" r="22" fill="#FFFFFF" fill-opacity="0.92" />
</svg>
`.trim();

function buildIco(pngBuffers) {
  // Modern ICO format supporting PNG payloads (16x16 and 32x32)
  const count = pngBuffers.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type 1 = ICO
  header.writeUInt16LE(count, 4);

  const entries = [];
  let offset = 6 + count * 16;

  for (const { size, buffer } of pngBuffers) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2); // color palette
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(buffer.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += buffer.length;
  }

  return Buffer.concat([header, ...entries, ...pngBuffers.map((p) => p.buffer)]);
}

async function main() {
  const svgBuffer = Buffer.from(logoSvg);

  // Main logo image (512x512) used in og:image and JSON-LD
  const logo512 = await sharp(svgBuffer).resize(512, 512).png({ compressionLevel: 9 }).toBuffer();
  fs.writeFileSync(path.join(publicDir, 'logo.png'), logo512);

  // Compact 96x96 logo for header & footer (retina-sharp at 36-38px, tiny payload)
  const logo96 = await sharp(logo512).resize(96, 96).png({ compressionLevel: 9 }).toBuffer();
  fs.writeFileSync(path.join(publicDir, 'logo-96.png'), logo96);

  // Apple touch icon (180x180)
  const apple180 = await sharp(logo512).resize(180, 180).png({ compressionLevel: 9 }).toBuffer();
  fs.writeFileSync(path.join(publicDir, 'apple-touch-icon.png'), apple180);

  // Browser favicons derived from logo.png
  const png32 = await sharp(logo512).resize(32, 32).png().toBuffer();
  const png16 = await sharp(logo512).resize(16, 16).png().toBuffer();

  fs.writeFileSync(path.join(publicDir, 'favicon-32x32.png'), png32);
  fs.writeFileSync(path.join(publicDir, 'favicon-16x16.png'), png16);

  const icoBuffer = buildIco([
    { size: 16, buffer: png16 },
    { size: 32, buffer: png32 },
  ]);
  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), icoBuffer);

  console.log('Generated public/logo.png and favicons successfully.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
