import fs from 'fs';

const doc = JSON.parse(fs.readFileSync('figma_all_nodes.json', 'utf8'));

function findNode(node, id) {
  if (node.id === id) return node;
  if (node.children) {
    for (const c of node.children) {
      const f = findNode(c, id);
      if (f) return f;
    }
  }
}

const navbar = findNode(doc, '417:474');

function logStyles(n, indent) {
  console.log(`${indent}${n.name} (${n.id}) - ${n.type}`);
  console.log(`${indent}  Bounds:`, n.absoluteBoundingBox);
  console.log(`${indent}  Fills:`, JSON.stringify(n.fills));
  console.log(`${indent}  Effects:`, JSON.stringify(n.effects));
  console.log(`${indent}  Corner Radius:`, n.cornerRadius);
  if (n.children) {
    n.children.forEach(c => logStyles(c, indent + '  '));
  }
}

if (navbar) logStyles(navbar, '');
