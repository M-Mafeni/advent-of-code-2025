import fs from 'fs/promises';

const rotate = (pos, dir, num) => {
  const norm = num % 100

  if (dir === 'L') {
    return (pos - norm + 100) % 100
  }
  
  // dir = 'R'
  return (pos + norm) % 100
}

const getExtra = (num) => {
  return Math.floor(num / 100)
}

const wouldPoint = (pos, dir, num) => {
  const norm = num % 100;

  if (dir === 'L') {
    return (pos - norm <= 0 && pos !== 0) ? 1 : 0
  }
  
  // dir = 'R'
  return pos + norm >= 100 ? 1 : 0
}

const solve = async () => {
  const lines = (await fs.readFile('./input.txt')).toString().split('\n');
  let zeroCount = 0;
  let pos = 50;
  let part2 = 0;
  for (const line of lines) {
    const [dir, num] = [line.slice(0, 1), parseInt(line.slice(1))]
    const extra = getExtra(num)
    const newPos = rotate(pos, dir, num);
    part2 += wouldPoint(pos, dir, num);
    part2 += extra;

    // console.log(pos, line, wouldPoint(pos, line));
    // console.log(newPos)
    if (newPos === 0) {
      zeroCount++;
    }
    pos = newPos;
  }
  console.log(zeroCount);
  console.log(part2)
}

solve()