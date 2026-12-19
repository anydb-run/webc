# Reaktivní kostra rozložení dokumentace a zarovnání stránky

Čistě stylový reaktivní gridový systém, který znovu využívá layoutové tokeny `Lg` a definuje specifikace rozložení pro obrys maximální šířky `.PageW`, třísloupcovou dokumentaci (`.DocGrid`) i dvousloupcové ukázky (`.Col2`).

## Klíčové body integrace

Na vstupním bodu stránky importujte styly a umístěte existující uzly v pořadí levý boční sloupec, hlavní text, obsah. Pokud obsah chybí, přidejte kontejneru `NoToc`; pokud boční sloupec chybí, přidejte `NoSide`. Přepínání mezi breakpoints řeší CSS, stránka nemusí registrovat odposlech velikosti okna.

## Příklady použití

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Popis stylových tříd

- `.PageW`：Používá `--w-max` (výchozí `1360px`) a `--pad-x` a zajišťuje pixelově přesné zarovnání s `.Nav` doleva a doprava (pro boční panel a podobné prvky již není potřeba kompenzace pomocí záporného marginu).
- `.DocGrid` nastaví hlavní text na zbývající šířku mezi oběma bočními sloupci. Maximální šířka bočního sloupce je `236px`, maximální šířka obsahu je `216px`; obě jsou omezeny na `34 %` respektive `24 %` šířky kontejneru. Při šířce zobrazení nepřesahující `1100px` se pravý `.Toc` skryje, při šířce nepřesahující `760px` se rozložení sbalí do jednoho sloupce.
- `.DocGrid.NoSide`: Dvousloupcový layout bez levé navigace
- `.DocGrid.NoToc`: bez pravého obsahu se uvolní pravý sloupec, takže hlavní textová oblast může využít zbývající šířku (lze kombinovat s `.WideSide` a `.NoSide`)
- `.DocGrid.WideSide` zvyšuje maximální šířku bočního sloupce na `252px`, což je vhodné pro karty s časovou osou. Při šířce zobrazení nepřesahující `1180px` se obsah skryje, při šířce nepřesahující `860px` se rozložení sbalí do jednoho sloupce.
- `.Col2` pomocí Flexu nastaví dvě podřízené sloupce `.Col` na stejnou šířku. Při šířce zobrazení nepřesahující `900px` se oba sloupce uspořádají vertikálně.
