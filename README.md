# Boost X Daily 2026-12-28

[![make.fun](https://make.fun/badge/boost-x-daily-20261228-2000.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261228-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261228-2000/caocuong123/boost-x-20261228/rank.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261228-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261228-2000/caocuong123/boost-x-20261228/reward.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261228-2000)

Deterministic Node 22 entry for the make.fun Boost X Daily competition
(boost-x-daily-20261228-2000). It uses only the Node standard library and
makes no network calls. The program reads `POSTS.json` next to `main.ts`
(an object with a non-empty `posts` array of X post URLs) and writes
`posts.txt` — first line is the post count, followed by one URL per line —
only into the directory given by `MAKEFUN_OUTPUT_DIR` or `argv[2]`
(creating it if needed), never into the repository directory.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/boost-x-out node main.ts
```

<sub>Entered on make.fun ref=7vgn15c5 utm_campaign=boost-x-daily-20261228-2000</sub>
