const fs = require('fs');
const path = require('path');

const src = path.join(process.env.USERPROFILE, '.gemini', 'antigravity', 'brain', '09569201-9209-4db6-be3b-4ad5dc733304', 'garoyal_favicon_1775172812647.png');
const dest = path.join(__dirname, 'app', 'icon.png');

try {
  fs.copyFileSync(src, dest);
  console.log('✅ Favicon copiado para app/icon.png');
} catch (err) {
  console.error('Erro:', err.message);
}
