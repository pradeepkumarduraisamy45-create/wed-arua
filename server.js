// Local dev server: serves /public and mounts the same API handler used by Vercel.
const fs = require('fs');
const path = require('path');
const express = require('express');

const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  fs.readFileSync(envPath, 'utf8').split(/\r?\n/).forEach((line) => {
    const m = line.match(/^\s*([A-Za-z_]\w*)\s*=\s*(.*)\s*$/);
    if (m) {
      let val = m[2].trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      process.env[m[1]] = val;
    }
  });
}

const app = express();
app.use(express.json({ limit: '5mb' }));
app.get('/api/config', require('./api/config'));
app.post('/api/generate', require('./api/generate'));
app.use(express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`WedAura running at http://localhost:${PORT}`));
