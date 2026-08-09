const fs = require('node:fs');
const path = require('node:path');
const stream = fs.createReadStream(path.join(__dirname, 'text.txt'));
stream.pipe(process.stdout);
stream.on('error', (err) => console.error(err.message));