'use strict';

const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');
const required = ['index.html', 'styles.css', 'app.js'];

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const file of required) {
  const source = path.join(root, file);
  if (!fs.existsSync(source)) throw new Error(`Required build input is missing: ${file}`);
  fs.copyFileSync(source, path.join(output, file));
}

console.log(`Build complete: ${required.length} files copied to dist/.`);
