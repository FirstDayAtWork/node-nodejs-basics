import process from 'process'

const parseArgs = () => {
  const arr = process.argv;
  let result = '';

  for (let i = 2; i < arr.length; i += 2) {
    result += `${arr[i]} is ${arr[i + 1]}, `
  }

  console.log(result.slice(0, -2))
};

parseArgs();
