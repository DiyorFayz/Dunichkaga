const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

async function check() {
  const dir = path.join(__dirname, '..', 'public', 'images');
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.webp'));
  for (const f of files) {
    const meta = await sharp(path.join(dir, f)).metadata();
    console.log(`${f}: ${meta.width}x${meta.height} (ratio: ${(meta.width/meta.height).toFixed(2)})`);
  }
}
check();
