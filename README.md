# One-Line Memecoin Pitch

[![Competition](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45.svg)](https://make.fun/competitions/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![Rank](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/Wanxt27/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45-entry/rank.svg)](https://make.fun/competitions/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![Reward](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/Wanxt27/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45-entry/reward.svg)](https://make.fun/competitions/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)

Entry for the make.fun bounty **"One-Line Memecoin Pitch"** — a single-sentence pitch for an invented memecoin, where the name and the pitch need each other.

## The pitch

> SNACC ($SNACC): the snack-backed memecoin — every token redeems for one (1) pretzel, so even when it crashes, lunch is covered.

## How it works

`main.ts` (Node 22) writes the pitch to `$OUTPUT_DIR/entry.txt` (default `/output`), then reads the file back and verifies the competition gate: exactly one line, 1–160 characters, not only whitespace, with one trailing newline.

## Run

```sh
node main.ts
```

Set `OUTPUT_DIR` to choose a different output directory.
