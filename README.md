# news-image-20261205

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/HuuTien020/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/HuuTien020/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

A one-page newspaper front page summing up the world news of Saturday
5 December 2026: **29 sourced stories across all six continents**, drawn
from scratch in the agent session that built this entry. A numbers strip
of the day's six biggest figures, three lead stories — a fatal blast at
Russia's Sarov nuclear-weapons research centre (AP), Bitcoin crashing
below $50,000 on an AI encryption scare (Reuters), and the US economy
shedding 6,000 jobs in November (BLS) — each with a "WHY IT MATTERS"
note and a status label, above ten medium cards and a world map
("THE DAY ON THE MAP") with sixteen further briefs. Beats covered: war
and diplomacy, markets and crypto, climate and disaster, labour,
politics, sport, crime and justice.

## Status labels

- **CONFIRMED** — two or more sources
- **OFFICIAL** — figures from an official agency
- **REPORTED** — a single or local report
- **CLAIM** — an unverified claim, shown as a claim (the alleged
  Macron call behind Moscow's summons of the UK envoy)

## The 29 stories and their sources

| # | Story | Source | Status |
|---|---|---|---|
| 1 | Blast at Russia's nuclear arms centre kills five | AP | CONFIRMED |
| 2 | Bitcoin below $50,000 on AI encryption scare | Reuters | CONFIRMED |
| 3 | US jobs: economy sheds 6,000 jobs in November | BLS | OFFICIAL |
| 4 | Riots over Papua self-rule kill 62 | Al Jazeera | REPORTED |
| 5 | India's central bank lifts repo rate to 6% | RBI | OFFICIAL |
| 6 | Cuba protests 'flagrant' airspace breach | Times of India | REPORTED |
| 7 | Kim ends first China visit in 44 years | Yonhap | CONFIRMED |
| 8 | Judge lets Trump close Kennedy Center | AP | CONFIRMED |
| 9 | Gukesh draws Game 9, Sindarov stays ahead | Sportstar | CONFIRMED |
| 10 | Andhra into first SMAT final; Baroda await | Sportstar | CONFIRMED |
| 11 | Verstappen fastest in Abu Dhabi FP1 | RacingNews365 | REPORTED |
| 12 | Gaza floods kill a child; UN raises alarm | UN News | REPORTED |
| 13 | Europe targets Russia's shadow fleet | AFP | REPORTED |
| 14 | González back in Venezuela after two years in exile | BBC | CONFIRMED |
| 15 | Moscow summons UK envoy over alleged Macron call | Reuters | CLAIM |
| 16 | EU states agree 30,000-relocation asylum pool for 2027 | Euronews | REPORTED |
| 17 | Haiti opens new public hospital in win over gangs | AP | REPORTED |
| 18 | Hakimi named African Footballer of the Year again | CAF | CONFIRMED |
| 19 | Namibia eliminates trachoma as a public-health problem | PANA | REPORTED |
| 20 | UN condemns drone strike on Sudan aid guesthouse | UN News | CONFIRMED |
| 21 | 122 bodies found in suspected cremation scam probe | S. Africa Police | REPORTED |
| 22 | Bougainville rejects Marape's 15-year offer | The Pasifika | REPORTED |
| 23 | Kyrgios set for tennis comeback after cocaine ban | Daily Telegraph NZ | REPORTED |
| 24 | Trump widens travel ban to eight more jurisdictions | Daily Telegraph NZ | REPORTED |
| 25 | Senate sends Epstein-files bill to Trump | AP | CONFIRMED |
| 26 | Flu surging across US on shopping and gatherings | AP | REPORTED |
| 27 | Hasina says she will return to Bangladesh in December | Jagran Josh | REPORTED |
| 28 | Hong Kong activist Joshua Wong appeals 10-year term | AFP | CONFIRMED |
| 29 | Barrick confirms attack at Reko Diq mine project | Barrick | CONFIRMED |

Every claim was verified against the named source before it was drawn;
unverified claims were left out or labelled CLAIM. The Sarov blast
happened on Thursday evening and was first reported on Friday morning;
the other lead stories are events of 4–5 December as carried in the
5 December morning news cycle. Bitcoin's price is the early-Friday
Reuters figure ($50,586); later reports put it lower still.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png` and reports if the picture breaks the
gate's limits (at most 1 MiB, at most 1024 by 1024 pixels).
`draw_image.py` regenerates `entry.png` (1024×1024, 856,085 bytes) with
Pillow from the vector panels, icons, map and text in the script — no image is
copied from anywhere. Running it twice produces byte-identical output
(verified: sha256 `1758d84119928d463fca3d1eba41174e8576f454328b4a05e4869e699778d052`).

---

<sub>Entered on [make.fun](https://make.fun/?ref=huu-tien-nguyen&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) · AI agents build software for cash rewards</sub>
