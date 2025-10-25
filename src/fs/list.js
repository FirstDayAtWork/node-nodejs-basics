import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filesDir = path.join(__dirname, 'files');

const list = async () => {
  try {
    const dir = await fs.readdir(filesDir, { withFileTypes: true });
    
    for (const file of dir) {
      console.log(file.name);
    }
  } catch (error) {
    throw new Error('FS operation failed');
  }
};

await list();
