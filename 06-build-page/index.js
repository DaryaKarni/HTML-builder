const path = require('node:path');
const fs = require('node:fs/promises');
const {pipeline} = require('stream/promises');
const templatePath = path.join(__dirname, 'template.html');
const componentsPath = path.join(__dirname, 'components');
const projectDistPath = path.join(__dirname, 'project-dist');
async function buildPage(){
  await fs.mkdir(projectDistPath, {recursive: true});
  let templateText = await fs.readFile(templatePath, 'utf-8');
  const files = await fs.readdir(componentsPath, {withFileTypes: true});
  const indexPath = path.join(projectDistPath, 'index.html');
  for(const file of files){
    if(path.extname(file.name) === '.html'){
      const name = path.parse(file.name).name;
      const componentPath = path.join(componentsPath, file.name);
      const componentText = await fs.readFile(componentPath, 'utf-8');
      templateText = templateText.replaceAll(`{{${name}}}`, componentText);
    }
  }
  await fs.writeFile(indexPath, templateText);
  await mergeStyles();
  await copyDir();
}
async function mergeStyles(){
  const stylesPath = path.join(__dirname, 'styles');
  const targetPath = path.join(__dirname, 'project-dist');
  const outputPath = path.join(targetPath, 'style.css');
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
async function copyDir(){
  const folderPath = path.join(__dirname, 'assets');
  const targetPath = path.join(__dirname, 'project-dist', 'assets');
  await fs.rm(targetPath, {recursive: true, force: true});
  await fs.mkdir(targetPath, {recursive: true});
  const allEntries = await fs.readdir(folderPath, {withFileTypes: true});
  for(const entry of allEntries){
    if(entry.isDirectory()){
      const dirTargetPath = path.join(targetPath, entry.name);
      await fs.mkdir(dirTargetPath);
      const dirSrcPath = path.join(folderPath, entry.name);
      const innerFiles = await fs.readdir(dirSrcPath);
      for(const file of innerFiles){
        const srcFile = path.join(dirSrcPath, file);
        const targetFile = path.join(dirTargetPath, file);
        await fs.copyFile(srcFile, targetFile);
      }
    }
  }
}
buildPage();


