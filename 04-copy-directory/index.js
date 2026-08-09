const fs = require('node:fs/promises');
const path = require('node:path');
const folderPath = path.join(__dirname, 'files');
const targetPath = path.join(__dirname, 'files-copy');
async function copyDir(){
  await fs.rm(targetPath, {recursive: true, force: true});
  console.log(targetPath);
  await fs.mkdir(targetPath, {recursive: true});
  const allFiles = await fs.readdir(folderPath, {withFileTypes: true});
  for(const file of allFiles){
    if(file.isFile()){
      const srcFile = path.join(folderPath, file.name);
      const targetFile = path.join(targetPath, file.name);
      await fs.copyFile(srcFile, targetFile);
    }
  }
}
copyDir();
