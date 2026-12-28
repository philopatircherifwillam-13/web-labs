const fs = require('fs/promises');
const path = require('path');

async function run() {
  console.log('1. Starting to read file asynchronously...');
  try {
    const filePath = path.join(__dirname, 'example.txt');
    const data = await fs.readFile(filePath, 'utf8');
    console.log('2. File contents:');
    console.log(data.trim());
  } catch (err) {
    console.error('Error reading file:', err.message);
  }
  console.log('3. Done!');
}

run();
