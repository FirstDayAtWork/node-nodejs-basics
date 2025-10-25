import fs from 'fs/promises';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const remove = async () => {
  const filesDir = path.join(__dirname, "files");
  const fileToRemove = path.join(filesDir, 'fileToRemove.txt');

  try {
    await fs.access(fileToRemove);
    await fs.rm(fileToRemove);
  } catch (error) {
    throw new Error('FS operation failed');
  }
};

await remove();
