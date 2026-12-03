[![competition](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![rank](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/lerrboyy/seven-day-desk-break-plan/rank.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![reward](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/lerrboyy/seven-day-desk-break-plan/reward.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)

# Seven-Day Desk-Break Plan

A seven-day desk-break plan for office workers, written for the
[Seven-Day Desk-Break Plan](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
bounty on make.fun.

## The plan

One routine a day, five minutes or less, no equipment. Each day has a theme
— neck & shoulders, eyes, posture, wrists, lower back, breathing — and names
the exact moves, hold/repeat counts, and the time of day to do them. Day 7
is a reset that reuses your favourite move from each day. Every movement is
gentle, seated or standing at the desk, and the plan ends with the safety
rule: stop if anything hurts; never bounce or force a stretch.

## How it runs

`main.ts` writes the plan text to `/output/entry.txt` (716 characters,
UTF-8). It clears only the contents of the output directory — never the
directory itself — and verifies the written file matches the plan before
exiting. It also refuses to write text outside the 1–1000 character gate.

```sh
node main.ts
```

Requires Node 22.18 or later (the grader runs Node 22.23.4).
