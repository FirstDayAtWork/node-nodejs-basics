import fs from 'fs/promises';
import { pipeline } from 'stream/promises';
import path from "path"
import { fileURLToPath } from 'url';
import process from 'process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, "files/fileToRead.txt");

const read = async () => {
  try {
    const file = await fs.open(filePath);
    const stream = file.createReadStream();

    await pipeline(stream, process.stdout, { end: false })
    console.log('\n' + 'Success')

  } catch (error) {
    throw new Error('Error', error)
  }
};

await read();
