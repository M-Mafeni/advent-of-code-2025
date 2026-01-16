import fs from 'fs/promises';

const getLargest = (bank) => {
  const digits = [0, 0]
  buildNum(0, digits, 0, bank);
  // const largestNum = digits[0] * 10 + digits[1]
  // return largestNum;
  let sum = 0;
  for (let n = 0; n < digits.length; n++) {
    sum += digits[n] * 10 ** (digits.length - 1 - n)
  }
  return sum;
}

const buildNum = (start, digits, place, bank) => {
  const stop = bank.length - digits.length + place + 1
  for (let i = start; i < stop; i++) {
    const x = Number(bank[i]);
    if (x >= digits[place]) {
      // reset digits if place changed
      if (x > digits[place]) {
        for (let r = place + 1; r < digits.length; r++) {
          digits[r] = 0;
        }
      }
      digits[place] = x;
      if (place !== digits.length - 1) {
        buildNum(i + 1, digits, place + 1, bank);
      }
    }
  }
}

const getLargest2 = (bank) => {
  const digits = [0,0,0,0,0,0,0,0,0,0,0,0]
  buildNum(0, digits, 0, bank);
  let sum = 0;
  for (let n = 0; n < digits.length; n++) {
    sum += digits[n] * 10 ** (digits.length - 1 - n)
  }
  return sum;
}

const solve = async () => {
  const banks = (await fs.readFile(import.meta.dirname + '/input.txt')).toString().split('\n');
  const sum = banks.map(getLargest).reduce((x, y) => x + y)
  console.log('Part 1:', sum);
  const sum2 = banks.map(getLargest2).reduce((x, y) => x + y)
  console.log('Part 2:', sum2);
}

solve();
