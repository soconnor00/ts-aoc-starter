
const getFreqMap = (input: string) => {
  const idList = input.split('\n');
  const sortedIdList = idList.sort();
  
  const freqMap = new Map<string, number>();
  sortedIdList.forEach((id) => {
    freqMap.set(id, (freqMap.get(id) || 0) + 1);
  });

  return freqMap;
}

const getSolution = (sortedFreqMap: Map<string, number>) => {
  const first3 = Array.from(sortedFreqMap).slice(0, 3).map((value) => +value[0]);
  return first3.reduce((acc, value) => acc * value, 1);
}

export const part1 = (input: string) => {
  const freqMap = getFreqMap(input);
  const sortedFreqMap = new Map(Array.from(freqMap).sort((a, b) => b[1] - a[1]));
  return getSolution(sortedFreqMap);
}

export const part2 = (input: string) => {
  const freqMap = getFreqMap(input);
  const sortedFreqMap = new Map(Array.from(freqMap).sort((a, b) => a[1] - b[1]));
  return getSolution(sortedFreqMap);
}

