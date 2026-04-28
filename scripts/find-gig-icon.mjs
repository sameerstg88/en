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

const gigsTab = findNode(doc, '417:182');
if (gigsTab) {
  gigsTab.children.forEach(c => {
    console.log(c.name, c.id, c.type);
    if (c.children) {
      c.children.forEach(cc => console.log('  ', cc.name, cc.id, cc.type));
    }
  });
}
