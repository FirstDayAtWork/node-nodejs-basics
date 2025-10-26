import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const scriptPath = path.join(__dirname, 'files/script.js');


const spawnChildProcess = async (args) => {
  spawn('node', [scriptPath, ...args], { stdio: 'inherit' });
};


spawnChildProcess(['argument1', 'argument2']);
