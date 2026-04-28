import fs from 'fs';

async function run() {
  const fileKey = 'k5al3Jqe6S03vc5IFHXOyU';
  const nodeId = '116:306';
  const token = 'figd_AjBGWk5ve-nTXsJ4gjol4HPDNensiUSvh4WKtM8Z';

  const res = await fetch(`https://api.figma.com/v1/files/${fileKey}/nodes?ids=${nodeId}`, {
    headers: { 'X-Figma-Token': token }
  });
  
  if (!res.ok) {
    console.log('Failed:', res.status, await res.text());
    return;
  }
  
  const data = await res.json();
  fs.writeFileSync('node_116_306.json', JSON.stringify(data, null, 2));
  console.log('Saved node_116_306.json');
}
run();
