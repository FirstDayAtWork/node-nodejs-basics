import { pipeline } from 'stream/promises';
import process from 'process';
import { Transform } from 'stream';

const transform = async () => {
  const reverse = new Transform({ 
    transform(chunk, _, callback) {
      const data = chunk.toString();
      let string = '';
      
      for (let i = 0; i < data.length; i += 1) {
        string += data[data.length - 1 - i];
      }
  
      this.push(string);
      callback();
    }
  })
  
  try {
    await pipeline(process.stdin, reverse, process.stdout);
    
  } catch (error) {
    throw new Error('Error', error)
  }
};

await transform();
