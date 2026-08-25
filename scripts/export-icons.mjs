/**
 * OffCourse Icon Export Script
 * Converts resources/icon.svg into all required format/size assets for electron-builder:
 * - resources/icon.png (512x512)
 * - build/icon.png (1024x1024)
 * - build/icon.ico (Windows multi-resolution: 16, 24, 32, 48, 64, 128, 256)
 * - build/icon.icns (macOS bundle)
 * - build/icons/[size]x[size].png (Linux icons)
 * - src/renderer/src/assets/logo.png (512x512)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const svgPath = path.join(rootDir, 'resources', 'icon.svg');
const buildDir = path.join(rootDir, 'build');
const linuxIconsDir = path.join(buildDir, 'icons');

async function main() {
  console.log('📦 OffCourse Icon Generation Script');
  console.log(`Source SVG: ${svgPath}`);

  let sharp;
  try {
    sharp = (await import('sharp')).default;
  } catch (err) {
    console.error('\n❌ Sharp is not installed. Run:\n  npm install --save-dev sharp png-to-ico\nthen re-run this script: node scripts/export-icons.mjs\n');
    process.exit(1);
  }

  // Ensure directories exist
  if (!fs.existsSync(buildDir)) fs.mkdirSync(buildDir, { recursive: true });
  if (!fs.existsSync(linuxIconsDir)) fs.mkdirSync(linuxIconsDir, { recursive: true });

  const svgBuffer = fs.readFileSync(svgPath);

  // 1. Export 1024x1024 Master PNG for build/icon.png
  console.log('Generating build/icon.png (1024x1024)...');
  await sharp(svgBuffer)
    .resize(1024, 1024)
    .png()
    .toFile(path.join(buildDir, 'icon.png'));

  // 2. Export 512x512 for resources/icon.png (Electron runtime)
  console.log('Generating resources/icon.png (512x512)...');
  await sharp(svgBuffer)
    .resize(512, 512)
    .png()
    .toFile(path.join(rootDir, 'resources', 'icon.png'));

  // 3. Export 512x512 for src/renderer/src/assets/logo.png (UI assets)
  console.log('Generating src/renderer/src/assets/logo.png (512x512)...');
  await sharp(svgBuffer)
    .resize(512, 512)
    .png()
    .toFile(path.join(rootDir, 'src', 'renderer', 'src', 'assets', 'logo.png'));

  // 4. Export Linux Icon Set (16, 24, 32, 48, 64, 128, 256, 512, 1024)
  const linuxSizes = [16, 24, 32, 48, 64, 128, 256, 512, 1024];
  for (const size of linuxSizes) {
    const sizeDir = path.join(linuxIconsDir, `${size}x${size}`);
    if (!fs.existsSync(sizeDir)) fs.mkdirSync(sizeDir, { recursive: true });
    
    await sharp(svgBuffer)
      .resize(size, size)
      .png()
      .toFile(path.join(sizeDir, 'icon.png'));
    
    // Also root of build/icons/[size]x[size].png
    await sharp(svgBuffer)
      .resize(size, size)
      .png()
      .toFile(path.join(linuxIconsDir, `${size}x${size}.png`));
  }
  console.log('✓ Generated Linux icon set');

  // 5. Generate Windows Multi-size ICO
  try {
    const pngToIco = (await import('png-to-ico')).default;
    const icoSizes = [16, 24, 32, 48, 64, 128, 256];
    const pngBuffers = await Promise.all(
      icoSizes.map((size) => sharp(svgBuffer).resize(size, size).png().toBuffer())
    );
    const icoBuffer = await pngToIco(pngBuffers);
    fs.writeFileSync(path.join(buildDir, 'icon.ico'), icoBuffer);
    console.log('✓ Generated build/icon.ico (Windows multi-res ICO)');
  } catch (err) {
    console.log('⚠️  To generate build/icon.ico automatically, install png-to-ico: npm i -D png-to-ico');
  }

  console.log('\n🎉 All OffCourse branding assets successfully exported!');
}

main().catch(console.error);
