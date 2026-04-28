import fs from 'fs';

const doc = JSON.parse(fs.readFileSync('figma_all_nodes.json', 'utf8'));

const targets = ['heart', 'plus', 'minus', 'gift', 'coupon', 'redeem', 'star', 'briefcase', 'clipboard', 'document', 'file', 'bag', 'gig'];

const results = {};

function traverse(node) {
  if (node.type === 'FRAME' || node.type === 'COMPONENT' || node.type === 'INSTANCE') {
    const name = node.name.toLowerCase();
    for (const t of targets) {
      if (name.includes(t)) {
        if (!results[t]) results[t] = [];
        results[t].push({ name: node.name, id: node.id, type: node.type });
      }
    }
  }
  if (node.children) node.children.forEach(traverse);
}
traverse(doc);

for (const t of targets) {
  const unique = [];
  const seen = new Set();
  for (const item of (results[t] || [])) {
    if (!seen.has(item.name)) {
      seen.add(item.name);
      unique.push(item);
    }
  }
  console.log(`--- ${t.toUpperCase()} ---`);
  unique.slice(0, 15).forEach(i => console.log(i.name, i.id));
}
