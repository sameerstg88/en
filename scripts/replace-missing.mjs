import fs from 'fs';

const themePath = 'src/constants/theme.ts';
let themeContent = fs.readFileSync(themePath, 'utf8');

const regex = /([a-zA-Z0-9_]+):\s*'http:\/\/localhost:3845\/assets\/([a-f0-9]+)\.(svg|png|jpg)'/g;
let missing = 0;

themeContent = themeContent.replace(regex, (match, keyName, hash, ext) => {
  missing++;
  if (ext === 'svg') {
    return `${keyName}: require('@/assets/images/placeholder.svg')`;
  }
  return `${keyName}: require('@/assets/images/placeholder.svg')`; // Or maybe png placeholder, but only missing ones are left!
});

fs.writeFileSync(themePath, themeContent);
console.log(`Replaced ${missing} missing URLs with placeholder.`);
