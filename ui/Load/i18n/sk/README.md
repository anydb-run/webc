# Animácia načítavania v čistom CSS

Stačí samostatne importovať `Load` a zobrazí sa kruhová animácia načítavania. Ak je na stránke už importovaný `Lg`, použije sa jeho farebná schéma a sklenené pozadie; farbu kruhu možno nastaviť aj pomocou `--c-load`. Komponent sa automaticky prispôsobí systémovým nastaveniam obmedzujúcim dynamické efekty a nevyžaduje JS na strane klienta.

## Kľúčové body integrácie

Vložte uzol `Load` do oblasti, ktorá čaká na dokončenie. Počas odosielania požiadavky nastavte kontajneru atribút `aria-busy`, po jej ukončení odstráňte indikátor a obnovte predchádzajúci stav. V tlačidle použite `Load Sm` a zároveň nastavte natívny atribút `disabled`; o obnovení stavu rozhoduje volajúca strana.

## Príklad použitia

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Popis tried štýlov

- `.Load`: predvolený kruhový indikátor načítavania s rozmermi `24x24px`
- `.Load.Sm`: kompaktný indikátor s rozmermi `16x16px` na použitie v riadku alebo v tlačidle
- `.Load.Big`: výrazný indikátor načítavania s rozmermi `36x36px`
- `.LoadBox` zobrazuje animáciu načítavania v strede obsahovej oblasti a jej predvolená minimálna výška je `120px`.
- `.LoadBox.LoadFloat` zobrazuje animáciu načítavania v strede okna prehliadača. Je vhodná pre fázu, keď sa kód modálneho okna ešte nestiahol a na stránke ešte neexistuje kontajner pre toto okno. Neblokuje kliknutia.
