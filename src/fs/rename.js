import fs from 'fs/promises';
import path from "path"
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filesDir = path.join(__dirname, "files");
const wrongFile = path.join(filesDir, 'wrongFilename.txt');
const rightFile = path.join(filesDir, 'properFilename.md');

const ifFileNotExist = async (path) => {
  try {
    await fs.access(path);
    throw new Error('FS operation failed');
  } catch (error) {
    if (error.code !== 'ENOENT') {
      throw error;
    }
  }
}

const rename = async () => {
  try {
    await ifFileNotExist(rightFile);
    await fs.access(wrongFile);
    await fs.rename(wrongFile, rightFile);
  } catch (error) {
    throw new Error('FS operation failed');
  }
};

await rename();
