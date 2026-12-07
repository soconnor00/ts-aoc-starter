import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const day = process.argv[2];

if (!day) {
    console.error("Usage: pnpm day <number> (e.g., pnpm day 01)");
    process.exit(1);
}

const dayDir = resolve("src", `day${day}`);
const input = readFileSync(`${dayDir}/input.txt`, "utf-8")
    .replace(/\r\n/g, "\n")
    .trimEnd();

const { part1, part2 } = await import(`${dayDir}/solution.ts`);

type Solution = (input: string) => number;
const run = (solution: Solution, input: string) => {
  const start = performance.now();
  const result = solution(input);
  const end = performance.now();
  const time = (end - start).toFixed(2);
  return `${result} (took ${time}ms)`;
};

console.log(`--- Day ${day} ---`);
console.log("Part 1:", run(part1, input));
console.log("Part 2:", run(part2, input));
