import fs from 'fs/promises';

const isInvalidId = (id) => {
  const len = id.length;
  if (len % 2 === 0) {
    const [a, b] = [id.substring(0, len / 2), id.substring(len / 2)];
    return a === b;
  }
  return false;
}

const isInvalidIdPart2 = (id) => {
  const maxWindowLength = Math.floor(id.length / 2)
  for (let window = 1; window <= maxWindowLength; window++) {
    const pattern = id.substring(0, window);
    let allMatch = true;
    for (let i = window; i < id.length; i += window) {
      const test = id.substring(i, i + window);
      if (pattern !== test) {
        allMatch = false;
        break;
      }
    }
    if (allMatch) {
      return true
    }
  }
  return false;
}

const getInvalidCount = (start, stop) => {
  let invalidCount = 0;

  for (let x = start; x <= stop; x++) {
    const invalid = isInvalidId(x.toString());
    if (invalid) {
      invalidCount += x;
    }
  }
  return invalidCount;
}

const getInvalidCount2 = (start, stop) => {
  let invalidCount = 0;

  for (let x = start; x <= stop; x++) {
    const invalid = isInvalidIdPart2(x.toString());
    if (invalid) {
      invalidCount += x;
    }
  }
  return invalidCount;
}

const solve = async () => {
  const ids = (await fs.readFile('./input.txt')).toString().split(',');
  let totalCount = 0;
  let totalCount2 = 0;
  for (const id of ids) {
    const [start, stop] = id.split('-').map(x => parseInt(x, 10))
    const invalidCount = getInvalidCount(start, stop)
    const invalidCount2 = getInvalidCount2(start, stop)
    totalCount += invalidCount
    totalCount2 += invalidCount2
  }
  console.log("Part 1:", totalCount);
  console.log("Part 2:", totalCount2);
}

solve()
