import fs from 'fs';

const fileKey = 'k5al3Jqe6S03vc5IFHXOyU';
const token = 'figd_AjBGWk5ve-nTXsJ4gjol4HPDNensiUSvh4WKtM8Z';

async function run() {
  console.log('Fetching entire Figma document...');
  const res = await fetch(`https://api.figma.com/v1/files/${fileKey}`, {
    headers: { 'X-Figma-Token': token }
  });
  
  if (!res.ok) {
    console.log('Failed:', res.status);
    return;
  }
  
  const data = await res.json();
  fs.writeFileSync('figma_all_nodes.json', JSON.stringify(data.document));
  console.log('Saved figma_all_nodes.json');
}
run();
