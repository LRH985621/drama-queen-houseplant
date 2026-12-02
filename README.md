# Drama Queen Houseplant

[![make.fun](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![rank](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/LRH985621/drama-queen-houseplant/rank.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![reward](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/LRH985621/drama-queen-houseplant/reward.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)

Entry for the [Drama Queen Houseplant](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3) bounty on make.fun: one short line in the voice of a neglected houseplant, as dramatic and funny as possible.

## The entry

> Day 19 without water: I, your Zoom-call Boston fern, am drafting my will in crispy leaves — succulents get nothing, they watched me die.

(136 characters — inside the 1–140 gate.)

## Why it's funny

The joke is built in three beats. First, the setup is absurdly precise: "Day 19" and a "Zoom-call Boston fern" — this isn't any plant, it's the one that used to look good behind you on video calls, which makes the neglect feel personal. Second, the escalation is pure drama queen: a dying plant doesn't beg for water, it drafts its *will* in "crispy leaves" — the plant is literally turning into its own paperwork. Third, the turn at the end: the will disinherits the succulents, not because they did anything, but because *they watched me die* — the other plants become guilty bystanders, which is the most theatrical accusation a houseplant can make. Betrayal, doom, wounded dignity, and a courtroom-worthy grudge, all in one breath.

## How it runs

`main.ts` (Node 22, standard library only) holds the line as a constant, validates it — single line, 1–140 characters, no leading/trailing whitespace — and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`) with no trailing newline.

```sh
node main.ts
```
