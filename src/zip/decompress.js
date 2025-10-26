import zlib from 'zlib';
import fs from 'fs/promises';
import { pipeline } from 'stream/promises';
import path from "path"
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, "files/archive.gz");
const newPath = path.join(__dirname, "files/fileToCompress.txt");

const decompress = async () => {
  try {
    const file = await fs.open(filePath);
    const streamRead = file.createReadStream();
    const fileNew = await fs.open(newPath, 'w+');
    const streamWrite = fileNew.createWriteStream();
    const gunzip = zlib.createGunzip()

    await pipeline(streamRead, gunzip, streamWrite);
    await fs.rm(filePath);
    console.log('\n' + 'Success')

  } catch (error) {
    throw new Error('Error', error)
  }
};

await decompress();
