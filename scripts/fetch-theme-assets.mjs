import fs from 'fs';
import { execFileSync } from 'child_process';

const themePath = 'src/constants/theme.ts';
let themeContent = fs.readFileSync(themePath, 'utf8');

const figmaImages = JSON.parse(fs.readFileSync('figma_images.json', 'utf8')).meta.images;

let downloaded = 0;
let missing = 0;

const fullRegex = /([a-zA-Z0-9_]+):\s*'http:\/\/localhost:3845\/assets\/([a-f0-9]+)\.(png|svg|jpg)'/g;
const fullMatches = [...themeContent.matchAll(fullRegex)];

console.log(`Found ${fullMatches.length} assets to process.`);

function run() {
  const localDir = `assets/images`;
  if (!fs.existsSync(localDir)) {
    fs.mkdirSync(localDir, { recursive: true });
  }

  for (const match of fullMatches) {
    const keyName = match[1];
    const hash = match[2];
    const ext = match[3];
    const filename = `${keyName}.${ext}`;
    const localPath = `${localDir}/${filename}`;
    
    const remoteUrl = figmaImages[hash];
    if (remoteUrl) {
      console.log(`Downloading ${filename} from Figma S3...`);
      try {
        execFileSync('curl.exe', ['-s', '-L', '-o', localPath, remoteUrl], { stdio: 'pipe' });
        
        if (fs.existsSync(localPath) && fs.statSync(localPath).size > 0) {
          console.log(`Saved ${localPath}`);
          themeContent = themeContent.replace(match[0], `${keyName}: require('@/assets/images/${filename}')`);
          downloaded++;
        } else {
          console.log(`Failed to download (empty file): ${filename}`);
          missing++;
        }
      } catch (e) {
        console.log(`Error fetching ${filename}: ${e.message}`);
        missing++;
      }
    } else {
      console.log(`Missing hash for ${keyName} (${hash}) in figma_images.json`);
      missing++;
    }
  }
  
  if (downloaded > 0) {
    fs.writeFileSync(themePath, themeContent);
    console.log(`Done! Downloaded ${downloaded}, Missing ${missing}. Updated theme.ts.`);
  } else {
    console.log(`Failed to download any assets. Missing ${missing}`);
  }
}

run();
