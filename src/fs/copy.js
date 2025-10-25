import fs from 'fs/promises';
import path from "path"
import { fileURLToPath } from 'url';

const copy = async () => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const filesDir = path.join(__dirname, "files");
  const filesCopyDir = path.join(__dirname, "files_copy");

  try {
    const dir1 = await fs.readdir(filesDir, { withFileTypes: true });
    await fs.mkdir(filesCopyDir);

    for (const file of dir1) {
      const prevFilePath = path.join(filesDir, file.name);
      const newFilePath = path.join(filesCopyDir, file.name);

      await fs.copyFile(prevFilePath, newFilePath);
    }
  } catch (error) {
    throw new Error('FS operation failed');
  }
};

await copy();
