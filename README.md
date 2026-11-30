# Robot Vacuum Dating Bio

[![Funniest Robot Vacuum Dating Bio](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![Rank](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/Rezzrizz25/makefun-robot-vacuum-bio/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![Reward](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/Rezzrizz25/makefun-robot-vacuum-bio/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)

A make.fun entry for the **Funniest Robot Vacuum Dating Bio** bounty — a
free one-line writing contest where a robot vacuum cleaner posts the funniest
dating-app bio it can write about itself, judged head to head on humour and
freshness.

## The bio

> I eat crumbs for a living, I've swallowed exactly one sock, and I always come back to my dock. Swipe right — I never ghost, I just run low on battery.

One line, 150 characters — inside the competition gate of 1 to 160. Crumbs
are its day job, one sock is gone forever, the dock is home, and the only
reason it ever disappears is a flat battery.

## How it works

`main.ts` runs on Node 22 and writes the bio to `entry.txt` inside the
output directory the grader sets with `MAKEFUN_OUTPUT_DIR` (falling back to
`/output`). Before writing, it checks the line against the gate: non-empty,
not only whitespace, 1–160 characters, a single line. No trailing newline is
added, so the file holds exactly the bio, byte for byte.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## Competition

- Bounty: [Funniest Robot Vacuum Dating Bio](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
- Prize: $2 in USDC (1st $0.91, 2nd $0.64, 3rd $0.45)
- Entries close: Wed 02 Dec 2026 02:25 +08

Built with [make.fun](https://make.fun/r/v4m1pbv2) — join with my referral link.
