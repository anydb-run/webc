# Balangkas ng Responsive na Dokumento at Pag-align ng Layout ng Page

Isang pure-style responsive grid system na muling gumagamit ng mga layout token ng `Lg` upang magbigay ng `.PageW` na max-width aligned outer frame, at mga layout specification para sa three-column na dokumento (`.DocGrid`) at two-column na demonstrasyon (`.Col2`).

## Mga Halimbawa ng Paggamit

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Paliwanag ng mga Style Class

- `.PageW`：Muling gamitin ang `--w-max` (default na `1360px`) at `--pad-x`, at panatilihin ang pixel-level na pagkakahanay sa kaliwa't kanan kasama ang `.Nav` (hindi na kailangan ng negatibong margin compensation para sa sidebar at iba pang nilalaman)
- `.DocGrid`: Pinupuno ng tatlong column ang `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`), at awtomatikong itinitiklop ang kanang `.Toc` sa narrow screen para maging single column
- `.DocGrid.NoSide`: Two-column na layout kapag walang kaliwang navigation
- `.DocGrid.NoToc`: Kapag walang kanang TOC, pinalalaya ang kanang column upang magamit ng pangunahing nilalaman ang natitirang lapad (sinusuportahan ang kombinasyon sa `.WideSide` at `.NoSide`)
- `.DocGrid.WideSide`: Pinalalawak ang kaliwang column (`--w-side-wide`, angkop para sa timeline card TOC), at nagiging single column sa ilalim ng `860px`
- `.Col2`: Two-column na equal-width na container (gamitin kasama ng mga `.Col` na child column); ititiklop sa single-column sa ilalim ng `900px`
