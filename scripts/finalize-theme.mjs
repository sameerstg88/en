import fs from 'fs';

const themePath = 'src/constants/theme.ts';
let themeContent = fs.readFileSync(themePath, 'utf8');

const fullRegex = /([a-zA-Z0-9_]+):\s*'http:\/\/localhost:3845\/assets\/([a-f0-9]+)\.(png|svg|jpg)'/g;

themeContent = themeContent.replace(fullRegex, (match, keyName, hash, ext) => {
  const filename = `${keyName}.${ext}`;
  const localPath = `assets/images/${filename}`;
  if (fs.existsSync(localPath) && fs.statSync(localPath).size > 0) {
    return `${keyName}: require('@/assets/images/${filename}')`;
  }
  // For missing SVGs and missing specific files, use placeholder
  if (ext === 'svg') {
    return `${keyName}: require('@/assets/images/placeholder.svg')`;
  }
  // If PNG missing, create a placeholder string that is clear
  return `${keyName}: require('@/assets/images/placeholder.svg')`; 
});

fs.writeFileSync(themePath, themeContent);
console.log('Finalized theme.ts!');
