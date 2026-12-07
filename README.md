# Typescript Advent of Code

This project acts as a starter for Advent of Code using TypeScript.

Disclaimer: I set this up before the start of AoC and I have not tried it in
practice. There are likely issues with this structure and with the tooling that
I will discover and try to fix as I go.

## Structure

The structure for each day is:

```
dayX
    input.txt # Your input from Advent of Code
    solution.ts # Your solution, with a function named part1 and part2, each taking a string
    solution.test.ts # [optional] Tests for your solution against the minimal examples in the prompt
```

An example is provided in the repo as `day00`.

## Workflow

For each day, utilize the structure described above. For day 0, we would use the
following commands:

**Note that day numbers should be zero-padded.**

- Generate the new day with `pnpm gen 00`
- Type check the whole project with `pnpm type-check`
- Format/lint the whole project with `pnpm check:fix`
- Run tests with `pnpm test day00`
- Run the code against the official input with `pnpm day 00`

You may find it useful to update the linter configuration. Personally, I find that the
`lint/style/noNonNullAssertions` rule can be annoying when trying to solve some problems.
