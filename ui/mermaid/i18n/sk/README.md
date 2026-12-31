# Prevod diagramu Mermaid do formátu SVG

V demočnej oblasti prepínajte medzi odbočkami cache, opätovnými pokusmi pri zlyhaní a zoskupeniami služieb; úpravou zdrojového kódu získate náhľad. Každý príklad si udržiava úpravy samostatne, kliknutie na „Obnoviť príklad" resetuje len aktuálny príklad.

Prehliadač aj server dokážu priamo generovať diagramy bez potreby pristupu k prvkom stránky. Komponent Markdown `Md` načíta renderovač iba pri narazení na blok kódu `mermaid`.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Vstupná vrstva"]
    direction LR
    A["Brána<br>9000"] --> B["Služba"]
  end
  B ==>|Zápis| C[("Úložisko")]`)
```

- `mermaid(src)` synchrónne vráti reťazec SVG. Ak typ diagramu nie je podporovaný alebo neobsahuje žiadne uzly, vráti sa prázdny reťazec a `Md` ponechá pôvodný blok kódu.
- `isFlowchart(src)` iba overuje deklaráciu `flowchart` alebo `graph`. Pri samostatnom načítaní sa nenačítava kód layoutu ani kreslenia.
- Ak potrebujete prečítať súradnice uzlov, postupne zavolajte `parseFlow(src)`, `layoutGraph(parsed)` a `renderSvg(layout)`. V prípade zlyhania analýzy `parseFlow` vráti `null`.

## Rozloženie

- Podporované sú smery `TD`, `TB`, `BT`, `LR` a `RL`. Vnorené skupiny možno samostatne orientovať pomocou `direction`.
- Nadpis skupiny sa nachádza nad rámikom, ľavá čiarka je zarovnaná s rámikom. Prepojenia medzi vrstvami obchádzajú strednú vrstvu po jej vonkajšej strane. Na úzkych obrazovkách možno v rámci diagramu `Md` posúvať horizontálne.
- Medzery po oboch stranách spoja je možné vynechať, napr. `A-->B`. Na zliatie odbočiek použite `A & B --> C`, na vykreslenie samospojky použite `A -.->|znovuskúšanie| A`.
- Uzly možno rozdeliť na riadky pomocou `<br>`, `\n` alebo lámača riadka v uvozovkách. Prvý riadok zobrazuje názov, ďalšie riadky zobrazujú popis menším písmom.
- Podporované sú obdĺžniky, zaoblené obdĺžniky, kapsuly, valce, kosoštvorce, kruhy a uzly podprocesov, ako aj plné, prerušované, hrubé čiary a obojsmerné šípky.

Uzly možno zapísať aj ako `A@{ shape: cyl, label: "数据库" }`. Pri nepodporovaných tvaroch sa štítky zobrazujú v obdĺžníku. Spoje môžu mať číselné označenie; animácie a vlastné krivky sa zatiaľ nepredúravajú.

## Rozšírenie a overenie

- Pri pridávaní syntáxy uzlov zaregistrujte do tabuľky tvarov v `node.js` začiatkové a ukončovacie znaky aj názov tvaru. Dlhšie začiatkové znaky umiestnite pred kratšie, napr. najprv sa porovnáva `[[` a potom `[`.
- `scan.js` určuje hranice výziev, vlastností a štítkov. V uvozovkách sa zachovávajú čiarky, bodky a lomy riadkov; zátvorky v hodnotách vlastností môžu byť zanorené. Štýl sa overuje samostatne cez `style.js`.
- `rank.js` prechádza uzly pomocou explicitného zásobníka; spätné a duplikované spoje sa odstraňujú len pri výpočte úrovní. `route.js` prideluje porty podľa pôvodných spojov; krivky sa vzorkujú len vtedy, keď graf obsahuje štítky spojov.
- Po zmene syntáxy alebo rozloženia spustite `bun test test/mermaid.test.js test/dist.test.js` a skontrolujte štruktúru grafu, súradnice a veľkosť modulov načítaných na požiadanie. V demo stránke skontrolujte odbočky, samospojky a zoskupenia.

## Farebné schémy

Najvonkajšia skupina a štítky prepojení sú priehľadné, vnorené skupiny majú svetlosivé pozadie a uzly biele pozadie. Prepojenia sa v mieste rámika štítku prerušujú, aby neprechádzali cez text. Tieň sa predvolene nepoužíva.

- `--mmd-border` jednotne ovláda rámiky skupín a uzlov.
- `--mmd-accent` ovláda čiaru nadpisu, hrubú čiaru a ich štítky; predvolene používa hlavnú farbu webu `--c-main`. `--mmd-line` ovláda bežné prepojenia.
- `--mmd-fg` a `--mmd-sub` ovládajú hlavný text, respektíve popisný text. Štítky prepojení majú polotučné písmo, rámik aj text rovnakú farbu, hrúbka čiary sa prispôsobuje hrúbke ťahov textu. Štítky hrubých čiar používajú hlavnú farbu, bežné štítky farbu popisného textu.
- `--mmd-group` ovláda pozadie vnorených skupín, `--mmd-card` pozadie uzlov. `--mmd-node` môže pozadie uzlov prepísať.
- Farebné nastavenie uzlov určené v diagrame pomocou `style` alebo `classDef` má prednosť pred predvoleným štýlom.
