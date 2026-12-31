# Převod Mermaid průběhových diagramů do SVG

V demonstrační oblasti přepínáte mezi mezipaměťovou větví, opakováním po selhání a seskupováním služeb; stačí upravit zdrojový kód a hned uvidíte náhled. Každý příklad si své úpravy uchovává samostatně, kliknutím na „Obnovit příklad“ se resetuje pouze aktuální příklad.

Průběhové diagramy lze generovat přímo v prohlížeči i na serveru bez přístupu k elementům stránky. Markdownový komponent `Md` renderař načte až při setkání s kódem blokem `mermaid`.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Přístupová vrstva"]
    direction LR
    A["Brána<br>9000"] --> B["Služba"]
  end
  B ==>|Zápis| C[("Úložiště")]`)
```

- `mermaid(src)` synchronně vráti řetězec SVG. Pokud typ diagramu není podporován nebo neexistují žádné uzly, vrátí prázdný řetězec; `Md` zachová původní kódový blok.
- `isFlowchart(src)` kontroluje pouze deklaraci `flowchart` nebo `graph`; při samostatném importu se nenačtou kódy pro rozložení a vykreslování.
- Pro čtení souřadnic uzlů lze po sobě volat `parseFlow(src)`, `layoutGraph(parsed)` a `renderSvg(layout)`. Při selhání analýzy vrátí `parseFlow` hodnotu `null`.

## Rozložení

- Podporovány jsou `TD`, `TB`, `BT`, `LR` a `RL`. U vložených skupin lze pomocí
- Název skupiny se nachází nad rámečkem, levá krátká čára je zarovnaná s rámečkem. Propojení mezi vrstvami obchází střední vrstvu zevně. Na úzkých obrazovkách lze v diagramu `Md` posouvat vodorovně.
- Mezi oběma konci propojení lze vynechat mezery, např. `A-->B`. Větve sloučíte pomocí `A & B --> C` a smyčku nakreslíte pomocí `A -.->|Opakovat| A`.
- Uzel lze rozdělit na řádky pomocí `<br>`, `\n` nebo znaku přelomu uvnitř uvozovek. První řádek zobrazuje název, další řádky pak popis menším písmem.
- Podporovány jsou obdélníkové, zaoblené obdélníkové, kapslové, válcové, kosočtvercové, kruhové a podprocesní uzly, jakož i plné, přerušované a silné čáry a oboustranné šipky.

Uzel lze také zapsat jako `A@{ shape: cyl, label: "数据库" }`. Nepodporované tvary zobrazí štítek v obdélníku. Propojení mohou nést čísla; animace ani vlastní křivky se zatím nezpracovávají.

## Rozšíření a ověřování

- Při rozšiřování syntaxe uzlů dohláste do tabulky tvarů v `node.js` počáteční i koncové značky a názvy tvarů. Dlouhé počáteční značky uvádějte před krátkými, např. nejprve `[[` a teprve poté `[`.
- `scan.js` určuje hranice výrazů, vlastností a štítků. Čárky, středníky i znaky přelomu uvnitř uvozovek se zachovávají, závorky v hodnotách vlastností lze vnořovat. Stylační pravidla zůstávají na samostatné validaci v `style.js`.
- `rank.js` prochází uzly explicitním zásobníkem a zpětné i duplicitní hrany odstraňuje pouze při výpočtu úrovní. `route.js` přiřazuje porty podle původních propojení a křivky vzorkuje jen tehdy, když graf obsahuje štítky na propojení.
- Po úpravě syntaxe nebo rozvržení spusťte `bun test test/mermaid.test.js test/dist.test.js` a zkontrolujte strukturu grafu, souřadnice i velikost částí načítaných na vyžádání. V demonstrační stránce znovu ověřte větve, smyčky a seskupení.

## Barevné schéma

Nejvnější skupiny a popisky propojení jsou průhledné, vnořené skupiny mají světle šedou barvu, uzly mají bílé pozadí. Propojení se přeruší u rámečku popisku, aby neprocházela textem. Ve výchozím nastavení se nepoužívají stíny.

- `--mmd-border` jednotně určuje rámečky skupin i uzlů.
- `--mmd-accent` určuje krátkou čáru u názvu, silné čáry a jejich popisky; ve výchozím nastavení se používá hlavní barva webu `--c-main`. `--mmd-line` určuje běžná propojení.
- `--mmd-fg` a `--mmd-sub` určují hlavní text, resp. popisný text. Popisky propojení jsou polotučné, rámeček má stejnou barvu jako text, šířka čáry se nastavuje podle tloušťky tahů písma, popisky silných čar jsou v hlavní barvě, běžné popisky v barvě popisného textu.
- `--mmd-group` určuje barvu pozadí vnořených skupin, `--mmd-card` barvu pozadí uzlů. `--mmd-node` barvu pozadí uzlů může přepsat.
- Barvy uzlů určené v diagramu pomocí `style` nebo `classDef` mají přednost před výchozím stylem.
