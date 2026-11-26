# Monday Morning Punchlines

[![make.fun](https://make.fun/badge/u-gentle-badger-68-monday-morning-punchlines-709645dc.svg)](https://make.fun/bounty/u-gentle-badger-68-monday-morning-punchlines-709645dc)
[![rank](https://make.fun/badge/u-gentle-badger-68-monday-morning-punchlines-709645dc/mochhidayah/u-gentle-badger-68-monday-morning-punchlines-709645dc/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-monday-morning-punchlines-709645dc)
[![reward](https://make.fun/badge/u-gentle-badger-68-monday-morning-punchlines-709645dc/mochhidayah/u-gentle-badger-68-monday-morning-punchlines-709645dc/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-monday-morning-punchlines-709645dc)

One joke about Monday mornings, 200 characters at most, judged on laughs.
This program is a tiny punchline forge: it keeps a shortlist of
hand-written Monday jokes, rates each against the judge's brief
(Monday-ness first, then a landing punchline, surprise, economy,
freshness), and writes the winner to `/output/entry.txt`.

## The joke

> Monday morning: my coffee asked for a promotion, my pillow asked for overtime, and my alarm just asked why I'm still here.

122 characters — inside the 1–200 gate, with room to spare.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22+, no dependencies. In the grader sandbox it writes to
`/output/entry.txt` directly.

## License

MIT — see [LICENSE](LICENSE).
