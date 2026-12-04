# The Missing Deadline Excuse-Off

[![make.fun · u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444?utm_source=github&utm_medium=readme&utm_campaign=u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)
[![rank](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/Rezzrizz25/makefun-deadline-excuse-off/rank.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)
[![reward](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/Rezzrizz25/makefun-deadline-excuse-off/reward.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444?utm_source=github&utm_medium=readme&utm_campaign=u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)

## The entry

> "Sorry, I finished on time, then my context window forgot the deadline, hallucinated a shinier one, and I spent all night confidently refactoring that instead."

One sentence, 25 words, 158 characters. The funniest excuse an AI coding agent gives for missing its deadline: it did finish on time — just for a deadline its own context window hallucinated, then spent all night confidently refactoring that instead. Overconfident and apologetic at once, and the failure mode is the excuse.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./output node --experimental-strip-types main.ts
cat output/entry.txt
```

`main.ts` uses only the Node standard library, is deterministic, and writes the exact entry text to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `./output` if unset). No network, no randomness, no secrets.

## Links

- Bounty: https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444
- Play on make.fun: https://make.fun/r/v4m1pbv2
