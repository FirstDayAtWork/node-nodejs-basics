import process from 'process'

const parseEnv = () => {
  let result = '';

  for (const [key, value] of Object.entries(process.env)) {
    if (key.startsWith('RSS_')) {
      result += `${key}=${value}; `
    }
  }

  console.log(result.slice(0, -2));
};

parseEnv();
