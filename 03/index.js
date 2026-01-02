import fs from 'fs/promises';

const getLargest = (bank) => {
  const digits = [0, 0]
  for (let i = 0; i < bank.length - 1; i++) {
    const x = Number(bank[i])
    if (x >= digits[0]) {
      // reset unit if tens place changed
      if (x > digits[0]) {
        digits[1] = 0
      }
      digits[0] = x
      // Check numbers bigger than it
      for (let j = i + 1; j < bank.length; j++) {
        if (Number(bank[j]) > digits[1]) {
          digits[1] = Number(bank[j])
        }
      }
    }
  }
  const largestNum = digits[0] * 10 + digits[1]
  return largestNum;
}

const solve = async () => {
  const banks = (await fs.readFile('./input.txt')).toString().split('\n');
  const sum = banks.map(getLargest).reduce((x, y) => x + y)
  console.log('Part 1:', sum);
}

solve();
