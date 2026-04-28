import fs from 'fs';
import path from 'path';

const fileKey = 'k5al3Jqe6S03vc5IFHXOyU';
const token = 'figd_AjBGWk5ve-nTXsJ4gjol4HPDNensiUSvh4WKtM8Z';

const icons = {
  heart: '337:695',
  leaf: '337:705',
  food: '337:798',
  ambulance: '337:856',
  sport: '337:862',
  education: '337:868',
  health: '337:875',
  plus: '337:883',
  tools: '337:895',
  search: '337:910',
  cross: '337:936'
};

const ids = Object.values(icons).join(',');

async function run() {
  console.log('Fetching SVG links from Figma API...');
  const url = `https://api.figma.com/v1/images/${fileKey}?ids=${ids}&format=svg`;
  const res = await fetch(url, { headers: { 'X-Figma-Token': token } });
  const data = await res.json();
  
  if (data.err) {
    console.error('Figma Error:', data.err);
    return;
  }

  const images = data.images;
  
  for (const [name, id] of Object.entries(icons)) {
    const svgUrl = images[id];
    if (svgUrl) {
      console.log(`Downloading ${name}.svg...`);
      const svgRes = await fetch(svgUrl);
      const svgText = await svgRes.text();
      fs.writeFileSync(`assets/images/${name}.svg`, svgText);
    } else {
      console.log(`Missing link for ${name} (${id})`);
    }
  }
  
  let content = fs.readFileSync('src/app/(auth)/register.tsx', 'utf8');
  for (const name of Object.keys(icons)) {
    content = content.replace(
      new RegExp(`${name}: require\\('@/assets/images/placeholder.svg'\\)`),
      `${name}: require('@/assets/images/${name}.svg')`
    );
  }
  fs.writeFileSync('src/app/(auth)/register.tsx', content);

  console.log('Done downloading SVGs and updating register.tsx.');
}

run();
