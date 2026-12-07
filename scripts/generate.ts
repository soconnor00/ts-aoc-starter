import { cp, readdir, readFile, writeFile } from "node:fs/promises";

const day = process.argv[2];

if (!day) {
    console.error("Usage: pnpm gen <number> (e.g., pnpm gen 01)");
    process.exit(1);
}

const newBasePath = `./src/day${day}`;
await cp("./.template", newBasePath, { recursive: true });

const files = await readdir(newBasePath);
for (const file of files) {
    const filepath = `${newBasePath}/${file}`;
    const content = await readFile(filepath, "utf-8");
    const updated = content.replaceAll("#DAY#", day);
    await writeFile(filepath, updated, "utf-8");
}

console.log(`Day ${day} generated!`);
