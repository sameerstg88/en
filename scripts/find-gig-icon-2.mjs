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

const navbar = findNode(doc, '417:478');
if (navbar) {
  navbar.children.forEach(c => {
    console.log(c.name, c.id, c.type);
    if (c.children) {
      c.children.forEach(cc => {
        console.log('  ', cc.name, cc.id, cc.type);
        if (cc.children) {
          cc.children.forEach(ccc => console.log('    ', ccc.name, ccc.id, ccc.type));
        }
      });
    }
  });
}
