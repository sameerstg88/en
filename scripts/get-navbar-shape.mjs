import fs from 'fs';

const fileKey = 'k5al3Jqe6S03vc5IFHXOyU';
const token = 'figd_AjBGWk5ve-nTXsJ4gjol4HPDNensiUSvh4WKtM8Z';

async function run() {
  const url = `https://api.figma.com/v1/images/${fileKey}?ids=417:475&format=svg`;
  const res = await fetch(url, { headers: { 'X-Figma-Token': token } });
  const data = await res.json();
  
  if (data.err) {
    console.error('Error:', data.err);
    return;
  }
  
  const svgUrl = data.images['417:475'];
  if (svgUrl) {
    const svgRes = await fetch(svgUrl);
    const svgText = await svgRes.text();
    fs.writeFileSync('navbar.svg', svgText);
    console.log('navbar.svg downloaded.');
  }
}
run();
