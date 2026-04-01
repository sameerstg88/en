import fs from 'fs';

const themePath = 'src/constants/theme.ts';
let themeContent = fs.readFileSync(themePath, 'utf8');
const figmaImages = JSON.parse(fs.readFileSync('figma_images.json', 'utf8')).meta.images;

const fullRegex = /([a-zA-Z0-9_]+):\s*'http:\/\/localhost:3845\/assets\/([a-f0-9]+)\.(png|svg|jpg)'/g;
const fullMatches = [...themeContent.matchAll(fullRegex)];

async function run() {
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
    
    // Check if we already downloaded it!
    if (fs.existsSync(localPath) && fs.statSync(localPath).size > 0 && ext !== 'svg') {
      console.log(`Already downloaded ${filename}`);
      themeContent = themeContent.replace(match[0], `${keyName}: require('@/assets/images/${filename}')`);
      continue;
    }

    const remoteUrl = figmaImages[hash];
    if (remoteUrl) {
      console.log(`Downloading ${filename} from S3...`);
      try {
        const res = await fetch(remoteUrl);
        if (res.ok) {
          const buffer = await res.arrayBuffer();
          fs.writeFileSync(localPath, Buffer.from(buffer));
          console.log(`Saved ${filename} (${buffer.byteLength} bytes)`);
          themeContent = themeContent.replace(match[0], `${keyName}: require('@/assets/images/${filename}')`);
        } else {
          console.log(`Failed HTTP ${res.status} for ${filename}`);
        }
      } catch (e) {
        console.log(`Error ${filename}: ${e.message}`);
      }
    } else {
      console.log(`Hash missing for ${filename} -> replacing with placeholder.svg`);
      themeContent = themeContent.replace(match[0], `${keyName}: require('@/assets/images/placeholder.svg')`);
    }
  }

  fs.writeFileSync(themePath, themeContent);
  console.log('Finished updating theme.ts');
}

run();
