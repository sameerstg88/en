import fs from 'fs';

const doc = JSON.parse(fs.readFileSync('figma_all_nodes.json', 'utf8'));

const components = new Set();
const instances = new Set();
const frames = new Set();

function traverse(node) {
  if (node.name) {
    components.add(node.name);
  }
  if (node.children) {
    node.children.forEach(traverse);
  }
}

traverse(doc);
fs.writeFileSync('components_list.txt', Array.from(components).sort().join('\n'));
console.log('Saved to components_list.txt, total distinct names:', components.size);
