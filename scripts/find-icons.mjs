import fs from 'fs';

const data = JSON.parse(fs.readFileSync('node_116_306.json', 'utf8'));

const namesToFind = ['heart', 'leaf', 'food', 'ambulance', 'sport', 'education', 'health', 'plus', 'tool', 'search', 'cross', 'location', 'camera', 'upload', 'pin'];

const found = [];

function traverse(node) {
  if (node.name) {
    const nameLower = node.name.toLowerCase();
    if (namesToFind.some(n => nameLower.includes(n))) {
      found.push({ id: node.id, name: node.name, type: node.type });
    }
  }
  if (node.children) {
    node.children.forEach(traverse);
  }
}

for (const key in data.nodes) {
  traverse(data.nodes[key].document);
}

console.log(JSON.stringify(found, null, 2));
