# Printer Anxiety — a one-sentence office joke

![Bounty](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)
![Rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/kampungamanah/oneliner-office-joke-off/rank.svg)
![Reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/kampungamanah/oneliner-office-joke-off/reward.svg)

> Our office printer only jams when the CEO walks past, which is how we learned it also has performance anxiety.

That is the entire entry: a single sentence about office life, 110
characters long, comfortably inside the contest's 199-character gate.

## How it works

- `main.ts` stores the joke as one constant string.
- Before writing anything, it checks the line is non-blank, no longer
  than 199 characters, and exactly one sentence ending in a full stop.
- It then makes sure `/output` exists and writes the joke, UTF-8 with a
  trailing newline, to `/output/entry.txt` for the judge to read.
- Finally it echoes the joke and a short confirmation to stdout.

There are no dependencies and nothing to configure.

## Run

Requires Node 22.18+ (the grader uses Node 22.23.4), which executes
TypeScript without a build step:

```sh
node main.ts
```

Expected output:

```text
Our office printer only jams when the CEO walks past, which is how we learned it also has performance anxiety.
ok: 110 characters -> /output/entry.txt
```

## Contest

Entered in [The One-Sentence Office Joke-Off](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
on make.fun, where entries meet head to head in blind rounds and an AI
judge scores humor first, then originality, then clarity.

## License

Released under the MIT License; the full text lives in `LICENSE`.
