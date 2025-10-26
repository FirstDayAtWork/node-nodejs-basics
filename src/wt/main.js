import path from "path"
import os from 'os'
import { fileURLToPath } from 'url';
import { Worker } from 'worker_threads';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const workerPath = path.join(__dirname, "worker.js");

const performCalculations = async () => {
  const cores = os.cpus().length;

  const arr = Array(cores).fill(0);
  let counter = 0;

  for (let i = 0; i < cores; i += 1) {
    const worker = new Worker(workerPath)

    worker.postMessage(10 + i)

    worker.on('message', (result) => {
      arr[i] = {
        status: 'resolved',
        data: result,
      }

      counter += 1;

      if (counter === cores) {
        console.log('Success', arr);
      }
    })

    worker.on('error', (error) => {
      arr[i] = {
        status: error,
        data: null,
      }
    })

  }

};

await performCalculations();
