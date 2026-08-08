const path = require('path');
const fs = require('fs/promises');
async function getFilesInfo(){
  const folderPath = path.join(__dirname, 'secret-folder');
  const entries = await fs.readdir(folderPath, {withFileTypes: true}); 
  for (const entry of entries){
    if (entry.isDirectory()) continue;
    const fullPath = path.join(folderPath, entry.name);
    const stats = await fs.stat(fullPath);
    const ext = path.extname(entry.name);
    const fileName = path.basename(entry.name, ext);
    process.stdout.write(`${fileName} - ${ext.slice(1)} - ${stats.size}\n`);
  }
}
getFilesInfo();
