import fs from 'fs/promises';
import path from "path"
import { fileURLToPath } from 'url';

const create = async () => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const txt = path.join(__dirname, "files/fresh.txt");

    try {
    await fs.writeFile(txt, 'I am fresh and young', { flag: "ax+" });
  } catch {
    throw new Error('FS operation failed');
  } 
};

await create();
