const path = require('node:path');
const fs = require('node:fs/promises');
const {pipeline} = require('stream/promises');
async function mergeStyles(){
  const stylesPath = path.join(__dirname, 'styles');
  const targetPath = path.join(__dirname, 'project-dist');
  const outputPath = path.join(targetPath, 'bundle.css');
  const entries = await fs.readdir(stylesPath, {withFileTypes: true});
  const styles = [];
  for (const entry of entries){
    if(entry.isFile() && path.extname(entry.name) === '.css'){
      const srcPath = path.join(stylesPath, entry.name);
      const content = await fs.readFile(srcPath, 'utf-8');
      styles.push(content);
    }
  }
  await fs.writeFile(outputPath, styles.join('\n'));
}
mergeStyles();
