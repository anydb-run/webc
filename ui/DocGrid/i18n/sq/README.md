# Kockë layout-i për rreshtimin reaktiv të dokumentit me faqen

Sistem rrjetesh reaktiv vetëm me stile, i cili ripërdor tokenët e layout-it `Lg` për të ofruar kornizën e jashtme me gjerësi maksimale `.PageW` për rreshtim, si dhe standardet e renditjes për dokumentin me tri kolona (`.DocGrid`) dhe demonstrimin me dy kolona (`.Col2`).

## Pika kryesore të integrimitt

Importoni stilet në hyrjen e faqes dhe vendosni nyjet ekzistuese sipas rendit: shtylla anësore e majtë, përmbajtja kryesore dhe tabela e përmbajtjes. Kur s'ka tabelë përmbajtjeje, shtojini kutisë `NoToc`; kur s'ka shtyllë anësore, shtojini `NoSide`. Ndryshimet e breakpoint-eve merren me CSS; faqja s'ka nevojë të regjistrojë monitorimin e madhësisë së dritares.

## Shembuj përdorimi

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Shpjegim i klasave të stilit

- `.PageW`：ripërdor `--w-max` (vlera e paracaktuar `1360px`) dhe `--pad-x`, duke ruajtur përputhjen pikë për pikë në të majtë dhe të djathtë me `.Nav` (përmbajtja si shiriti anësor nuk ka më nevojë për kompensim me margjinë negative)
- `.DocGrid` e bën përmbajtjen kryesore të zërë gjerësinë e mbetur ndërmjet dy shtyllave anësore. Gjerësia maksimale e shtyllës anësore është `236px`, ajo e tabelës së përmbajtjes është `216px`; ato kufizohen përkatësisht nën `34%` dhe `24%` të gjerësisë së kutisë. Kur gjerësia e dritares nuk i kalon `1100px`, `.Toc` e djathtë fshehet; kur nuk i kalon `760px`, ajo ngjykohet në një shtyllë të vetme.
- `.DocGrid.NoSide`: Rendi me dy shtylla kur nuk ka navigim në anën e majtë
- `.DocGrid.NoToc`: Kur mungon tabela e përmbajtjes e djathtë, lirohet kolona e djathtë, duke i mundësuar zonës kryesore të përmbajtjes të shfrytëzojë gjerësinë e mbetur (mund të kombinohet me `.WideSide` dhe `.NoSide`)
- `.DocGrid.WideSide` e rrit gjerësinë maksimale të shtyllës anësore në `252px`, e përshtatshme për kartat e vijës kohore. Kur gjerësia e dritares nuk i kalon `1180px`, tabela e përmbajtjes fshehet; kur nuk i kalon `860px`, ajo ngjykohet në një shtyllë të vetme.
- `.Col2` përdor Flex-in për t'i bërë dy kolonat nëntë `.Col` të barabarta në gjerësi. Kur gjerësia e dritares nuk i kalon `900px`, të dyja kolonat renditen vertikalisht.
