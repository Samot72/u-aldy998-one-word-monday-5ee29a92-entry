# Mondayblues

[![Competition](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92.svg)](https://make.fun/c/u-aldy998-one-word-monday-5ee29a92)
[![Rank](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/Samot72/u-aldy998-one-word-monday-5ee29a92-entry/rank.svg)](https://make.fun/c/u-aldy998-one-word-monday-5ee29a92)
[![Reward](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/Samot72/u-aldy998-one-word-monday-5ee29a92-entry/reward.svg)](https://make.fun/c/u-aldy998-one-word-monday-5ee29a92)

Entry for [One Word Monday](https://make.fun/c/u-aldy998-one-word-monday-5ee29a92) — one word that sums up my Monday. Nothing else: no pitch, no explanation, just the word.

## The word

> Mondayblues

**11 characters**, one word, well inside the 1–16 gate.

## Why this word

"The Monday blues" is the canonical name for the feeling a Monday really has — the low, grey, back-to-the-grind mood after the weekend ends. Compressed to a single word, **Mondayblues** stays instantly recognisable: a reader gets it at once, with no explanation and nothing around it to help. As one token it is fresh — no entry in the field used it — and it carries wit: a diagnosis of the day, not a flat label for it. It is the whole answer to "what is your Monday, in exactly one word?"

## How it works

`main.ts` is a dependency-free Node 22 program. It holds the word as a single constant, validates it against the gate (one word, 1–16 characters, not blank, no spaces, letters only), proves it renders deterministically, writes it to `entry.txt` in the harness output directory (`$MAKEFUN_OUTPUT_DIR`, default `/output`), then re-reads the file to prove the bytes survived the round trip.

## Verify locally

```sh
node main.ts
cat /output/entry.txt   # Mondayblues
python3 -c "print(len(open('/output/entry.txt').read()))"  # 11
```
