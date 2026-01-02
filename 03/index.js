import fs from 'fs/promises';

const getLargest = (bank) => {
  let largestTen = 0;
  let largestNum = 0
  for (let i = 0; i < bank.length; i++) {
    const x = bank[i]
    if (Number(x) >= largestTen) {
      largestTen = Number(x)
      // Check numbers bigger than it
      for (let j = i + 1; j < bank.length; j++) {
        const num = Number(x + bank[j])
        if (num > largestNum) {
          largestNum = num;
        }
      }
    }
  }
  return largestNum;
}

const solve = async () => {
  const banks = (await fs.readFile('./input.txt')).toString().split('\n');
  const sum = banks.map(getLargest).reduce((x, y) => x + y)
  console.log('Part 1:', sum);
}

solve();
