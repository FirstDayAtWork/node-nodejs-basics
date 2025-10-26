import fs from 'fs/promises';
import path from "path"
import { fileURLToPath } from 'url';
import { createHash } from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, "files/fileToCalculateHashFor.txt");

const calculateHash = async () => {
  try {
    const file = await fs.open(filePath);
    const hash = createHash('sha256');
    const stream = file.createReadStream();
    
    stream.on('data', (chunk) => {
      hash.update(chunk);
    })

    stream.on('end', () => {
      console.log(hash.digest('hex'))
    })
  } catch (error) {
    throw new Error('Error', error)
  }

};

await calculateHash();
