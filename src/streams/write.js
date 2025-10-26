import fs from 'fs/promises';
import { pipeline } from 'stream/promises';
import path from "path"
import { fileURLToPath } from 'url';
import process from 'process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, "files/fileToWrite.txt");

const write = async () => {
  try {
    const file = await fs.open(filePath, 'w');
    const stream = file.createWriteStream();

    await pipeline(process.stdin, stream);
    
  } catch (error) {
    throw new Error('Error', error)
  }
};

await write();
