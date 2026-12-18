# Kockë layout-i për rreshtimin reaktiv të dokumentit me faqen

Sistem rrjetesh reaktiv vetëm me stile, i cili ripërdor tokenët e layout-it `Lg` për të ofruar kornizën e jashtme me gjerësi maksimale `.PageW` për rreshtim, si dhe standardet e renditjes për dokumentin me tri kolona (`.DocGrid`) dhe demonstrimin me dy kolona (`.Col2`).

## Shembuj përdorimi

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Shpjegim i klasave të stilit

- `.PageW`：ripërdor `--w-max` (vlera e paracaktuar `1360px`) dhe `--pad-x`, duke ruajtur përputhjen pikë për pikë në të majtë dhe të djathtë me `.Nav` (përmbajtja si shiriti anësor nuk ka më nevojë për kompensim me margjinë negative)
- `.DocGrid`: Tri kolonat mbushin tërësisht `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); në ekranet e ngushta, `.Toc`-ja e djathtë paloset automatikisht dhe shndërrohet në një kolonë të vetme
- `.DocGrid.NoSide`: Rendi me dy shtylla kur nuk ka navigim në anën e majtë
- `.DocGrid.NoToc`: Kur mungon tabela e përmbajtjes e djathtë, lirohet kolona e djathtë, duke i mundësuar zonës kryesore të përmbajtjes të shfrytëzojë gjerësinë e mbetur (mund të kombinohet me `.WideSide` dhe `.NoSide`)
- `.DocGrid.WideSide`: Zgjeron kolonën e majtë (`--w-side-wide`, e përshtatshme për katalogun me karta kronologjike); nën `860px`, paloset në një kolonë të vetme
- `.Col2`: Kontejner me dy shtylla të barabarta (përdoret së bashku me nënshtyllat `.Col`); në ekranet nën `900px` paloset në një shtyllë të vetme
