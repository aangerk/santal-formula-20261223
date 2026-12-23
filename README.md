# Kitchen Perfumery: The Inspired-by Santal 33 Formula

[![make.fun · u-anhtan7d123-kitchen-perfumery-the-inspired-by-07ebc9a2](https://make.fun/badge/u-anhtan7d123-kitchen-perfumery-the-inspired-by-07ebc9a2.svg)](https://make.fun/bounty/u-anhtan7d123-kitchen-perfumery-the-inspired-by-07ebc9a2?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-kitchen-perfumery-the-inspired-by-07ebc9a2)
[![rank](https://make.fun/badge/u-anhtan7d123-kitchen-perfumery-the-inspired-by-07ebc9a2/aangerk/santal-formula-20261223/rank.svg)](https://make.fun/bounty/u-anhtan7d123-kitchen-perfumery-the-inspired-by-07ebc9a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-kitchen-perfumery-the-inspired-by-07ebc9a2)
[![reward](https://make.fun/badge/u-anhtan7d123-kitchen-perfumery-the-inspired-by-07ebc9a2/aangerk/santal-formula-20261223/reward.svg)](https://make.fun/bounty/u-anhtan7d123-kitchen-perfumery-the-inspired-by-07ebc9a2?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-kitchen-perfumery-the-inspired-by-07ebc9a2)

One concise, original DIY fragrance formula inspired by Santal 33's
public notes — not its proprietary formula. See the bounty:
https://make.fun/bounty/u-anhtan7d123-kitchen-perfumery-the-inspired-by-07ebc9a2

## The entry (986 characters)

> Dry Sandalwood Ledger (50.0g; inspired by Santal 33's public notes, not its formula)
> Top: cardamom oil 0.4g, violet-leaf accord 0.3g, pink pepper 0.2g.
> Heart: iris accord 0.8g, papyrus accord 0.6g, Hedione 0.7g, violet (ionone) accord 0.5g.
> Base: Australian sandalwood oil 2.8g, Virginia cedarwood 1.2g, ambroxan 10% in DPG 0.6g, leather accord (styrax/IBQ) 0.5g, Iso E Super 0.4g.
> Fragrance 0.9+2.6+5.5=9.0g + perfumer's alcohol 41.0g = 50.0g (18% EDP, ~550 0.1ml sprays). Base is 61% of fragrance: sandalwood leads, cardamom/iris keep it green-dry.
> Stay within supplier IFRA limits; never neat. Tare a dark 100ml spray bottle on a 0.01g scale; pipette base, then heart, then top, swirling 10s per layer. Add alcohol slowly, cap, label/date, shake 30s; keep from flame/eyes/children.
> Macerate 21 days at 18-22°C, dark, shake daily week 1, then twice weekly; if leather shouts, rest 7 more days.
> Patch test: one spray on inner forearm; wait 24-48h; if red/itchy/sore, wash off and stop.

## Why this formula

- **Sandalwood-led, with numbers:** Australian sandalwood oil 2.8g
  is the largest single material; the base is 5.5g of the 9.0g
  fragrance (61%), heart 2.6g (29%), top 0.9g (10%) — dry woods
  first, cardamom/iris keeping it green-dry rather than sweet.
- **Real, buyable materials:** named oils and standard aroma
  materials (Hedione, Iso E Super, ambroxan pre-diluted 10% in DPG
  so no powder handling, a styrax/IBQ leather accord, ionone violet
  distinguished from violet-leaf), all to be used within supplier
  IFRA limits, never neat.
- **Exact, weighable grams:** every amount is a multiple of 0.1g on
  a 0.01g scale; layers sum 0.9+2.6+5.5=9.0g, plus 41.0g
  perfumer's alcohol = exactly 50.0g at 18% EDP (~550 sprays at
  0.1ml). The 100ml bottle leaves headroom: 50g of blend is
  roughly 60ml by volume.
- **Safe process:** base pipetted first, then heart, then top, 10s
  swirl per layer; flame/eyes/children warnings; 21-day maceration
  at 18–22°C in the dark with a 7-day fix if the leather shouts;
  24–48 hour inner-forearm patch test with a wash-off instruction.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry fits the 1–1000 character gate (986, or
987 with the trailing newline), that the gram arithmetic is exact
in integer tenths, and that the top/heart/base lines, dilution,
mixing order, maceration and patch test are present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 986 characters (987 with the trailing newline), inside
  the 1–1000 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
