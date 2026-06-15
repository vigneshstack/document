const fs = require('fs');
const path = require('path');

const docsDir = path.join(__dirname, '..', 'docs');

const mapping = {
  discovery: [
    '01-introduction',
    '02-methodology',
    '03-project-management',
    '04-pre-sales',
    '05-brd',
    '06-gap-analysis',
    '07-fsd',
    '08-tsd'
  ],
  implementation: [
    '09-development',
    '10-testing',
    '11-uat',
    '12-go-live',
    '14-modules',
    '15-integrations',
    '16-devops',
    '17-templates'
  ],
  support: [
    '13-hypercare',
    '18-faq'
  ]
};

// Create target directories
Object.keys(mapping).forEach(folder => {
  const dirPath = path.join(docsDir, folder);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`Created directory: ${dirPath}`);
  }
});

// Move subfolders
Object.entries(mapping).forEach(([target, sources]) => {
  sources.forEach(source => {
    const srcPath = path.join(docsDir, source);
    const destPath = path.join(docsDir, target, source);
    if (fs.existsSync(srcPath)) {
      fs.renameSync(srcPath, destPath);
      console.log(`Moved: ${source} -> ${target}/${source}`);
    } else {
      console.log(`Source not found or already moved: ${source}`);
    }
  });
});

// Delete default Docusaurus template items if they exist
const toRemove = ['intro.mdx', 'tutorial-basics', 'tutorial-extras'];
toRemove.forEach(item => {
  const itemPath = path.join(docsDir, item);
  if (fs.existsSync(itemPath)) {
    fs.rmSync(itemPath, { recursive: true, force: true });
    console.log(`Removed template item: ${item}`);
  }
});

console.log('Reorganization completed successfully!');
