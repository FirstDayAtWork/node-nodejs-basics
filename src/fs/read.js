import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const fileToRead = path.join(__dirname, 'files/fileToRead.txt');

const read = async () => {
  try {
    const data = await fs.readFile(fileToRead, { flag: 'r'})
    console.log(data.toString())
  } catch (error) {
    throw new Error('FS operation failed');
  }
};

await read();
