const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const dir = path.join(__dirname, '..', 'public', 'images');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jpg'));

async function convert() {
  console.log(`Converting ${files.length} images to WebP...`);
  for (const file of files) {
    const input = path.join(dir, file);
    const output = path.join(dir, file.replace(/\.jpg$/, '.webp'));
    await sharp(input)
      .resize({ width: 1080, withoutEnlargement: true })
      .webp({ quality: 80, effort: 4 })
      .toFile(output);
    const inSize = (fs.statSync(input).size / 1024).toFixed(1);
    const outSize = (fs.statSync(output).size / 1024).toFixed(1);
    console.log(`Converted: ${file} (${inSize}KB) -> ${path.basename(output)} (${outSize}KB)`);
  }
  console.log('All images converted to WebP successfully!');
}

convert().catch(err => {
  console.error(err);
  process.exit(1);
});
