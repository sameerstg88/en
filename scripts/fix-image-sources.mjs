import fs from 'fs';
import path from 'path';

function walk(dir) {
  let results = [];
  try {
    const list = fs.readdirSync(dir);
    for (const file of list) {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      if (stat && stat.isDirectory()) {
        results = results.concat(walk(filePath));
      } else {
        if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
          results.push(filePath);
        }
      }
    }
  } catch (e) {
    // ignore
  }
  return results;
}

const files = [...walk('src/app'), ...walk('src/components')];

const regex = /source=\{\{\s*uri:\s*EmbodyAssets\.([a-zA-Z0-9_]+)\s*\}\}/g;

let replaced = 0;

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;
  
  content = content.replace(regex, (match, key) => {
    changed = true;
    replaced++;
    return `source={EmbodyAssets.${key}}`;
  });
  
  if (changed) {
    fs.writeFileSync(file, content);
    console.log(`Updated ${file}`);
  }
}

console.log(`Total replacements: ${replaced}`);
