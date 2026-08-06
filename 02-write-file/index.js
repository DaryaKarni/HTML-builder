const fs = require("node:fs");
const path = require("node:path");
const readline = require("node:readline");

const {stdin: input, stdout: output} = process;
const rl = readline.createInterface({input, output});
const filePath = path.join(__dirname, "output.txt");
process.stdout.write('Write a line. Type "exit" or press Ctrl+C to quit.\n');
rl.on('line', async (line) => {
  if (line.trim() === 'exit') return rl.close();
  await fs.promises.appendFile(filePath, line + '\n');
});
process.on('SIGINT', () => rl.close());
rl.on('close', () => {
  console.log('Exit completed');
  process.exit(0);
});
