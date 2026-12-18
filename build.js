'use strict';

const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const output = path.join(root, 'dist');
const files = [
  'index.html',
  'styles.css',
  'desktop.css',
  'icons.css',
  'icons.js',
  'script.js',
  'demo-guide.md',
  'presenter-notes.md',
  'assets/mark.svg',
  'assets/trail-storyboard.svg'
];

fs.rmSync(output, { recursive: true, force: true });

for (const file of files) {
  const source = path.join(root, file);
  const destination = path.join(output, file);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(source, destination);
}

process.stdout.write(`Built Vercel static site in ${path.relative(root, output)} (${files.length} files).\n`);
