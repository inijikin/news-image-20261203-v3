[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/inijikin/news-image-20261203-v3/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard)
[![reward](https://make.fun/badge/news-image-20261203/inijikin/news-image-20261203-v3/reward.svg)](https://make.fun/bounty/news-image-20261203)

# The World in One Day — Thursday 3 December 2026

One image summing up Thursday 3 December 2026 in world news: 36 stories,
9 regions, 15 fields. A cream broadsheet: masthead "Thursday 3 December 2026",
a strip of six key numbers, a UTC timeline of the day, a feature on the Russian
strike that hit the Oasis mall in Kyiv (4 killed, 26 hurt), a "Where it
happened" map, two more heroes (the IRGC's Hormuz tanker claim, Jensen Huang's
Senate testimony), ten numbered cards, and 23 one-line briefs — plus a red
DATE CHECK box that keeps out-of-date stories (Nepal's toll was announced
2 Dec, the Nizhyn strike was 28 Nov) from being mistaken for 3 December news.

Every story happened, or was first reported, on 3 December 2026. Scenes are
drawn illustrations, not photographs. The Hormuz tanker story is labelled
CLAIM: the IRGC says a tanker hit a mine, but no vessel was named and there is
no independent confirmation. The Kyiv weapon is labelled disputed: the mayor
says missile, other outlets report drones.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only, no network) copies `entry.png` to
`/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR`), refusing first if the file is
over 1 MiB, not a PNG, or not 1024×1024, and verifying the written bytes match
the source. Run it twice: the sha256 printed must be identical both times.

## Entry

- `entry.png` — 1024×1024, 330,897 bytes, sha256 `3610f6b04229c3f7491398bd003b5d290c362c7e8397825f4c0a5ba74a20977a`
- `main.ts` — the program above
- License: MIT
