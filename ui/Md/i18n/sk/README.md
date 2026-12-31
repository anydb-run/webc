# Ľahká bezpečná komponenta na vykresľovanie Markdownu

Vykresľuje Markdownový text ako uzly rozloženia na plynulom plátne, odfiltruje nebezpečné protokoly odkazov a integruje bloky kódu `Code` s tlačidlom na kopírovanie.

## Kľúčové body integrácie

Stačí odovzdať kontajner a text v Markdowne a zobrazí sa hlavný obsah; kódové bloky a tlačidlo kopírovania sa namontujú pomocou komponentu. Ak volajúca strana už vygenerovala statické HTML, použite `mdHydrate(root)` na prevzatie kódových blokov, aby sa zabránilo opakovanému vykresleniu hlavného obsahu.

## Príklad použitia

```js
const [setMd, unmount] = Md(host, '# Nadpis\n\nHlavný obsah')
```

Kód sa zobrazí okamžite. Pri narazení na kódový blok sa následne načítajú `Code` a `Copy`; počas čakania sa v pravom hornom rohu zobrazí malé označenie `Load`. Aj pri zlyhaní načítania možno text ručne vybrať. Možnosti vykreslenia vytvorte pomocou `mdOptions()` z [markdown](https://webc.site/zh/ui/markdown) a odovzdajte ich ako štvrtý parameter. Obsah aktualizujte volaním `setMd(next_md, next_opt)` a pri odmontovaní zavolajte `unmount()`.

## Viacero diagramov v jednom dokumente

Každý diagram napíšte do samostatného kódového bloku `mermaid`. Prvý diagram spustí stiahnutie renderovača, ostatné diagramy využijú rovnaké načítanie. Počas čakania sa na mieste každého diagramu zobrazí [Load](../Load/). Ak článok neobsahuje žiadne diagramy, renderovač sa nestiahne.

Napríklad nasledujúce dva diagramy môžu používať rovnaké označenia uzlov bez vzájomného ovplyvňovania.

```mermaid
flowchart LR
  A[Upraviť článok] ==>|Uložiť| B[Vytvoriť stránku]
```

```mermaid
graph LR
  A[Otvoriť stránku] ==>|Načítať podľa potreby| B[Zobraziť diagram]
```

Ak sa načítanie modulu nezdarí, typ grafu nie je podporovaný alebo graf neobsahuje žiadne uzly, príslušný zdrojový kód sa ponechá. Po aktualizácii obsahu alebo odinštalovaní komponentu stará načítavacia úloha neprepiše nový obsah.

## Parametre a exporty

- Predvolene sa exportuje `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: namontuje kontajner dokumentu a vráti `[setMd, unmount]`. `setMd(next_md, next_opt)` vymení hlavný obsah a možnosti.
- `codeMount(host, code, lang)` umožňuje prispôsobiť kódové bloky. `host` je zástupný uzol kódového bloku, `code` je text kódu a `lang` je identifikátor jazyka bloku. Druhá položka návratovej hodnoty slúži ako funkcia na odinštalovanie. Odovzdaním tejto spätnej výzvy sa prevezmú všetky kódové bloky vrátane diagramov.
- `opt` prijíma možnosti vykreslenia z [markdown](https://webc.site/zh/ui/markdown), vrátane `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` a `font_url`.
- Voliteľný spätný volač `onTitle(title)` synchronizovane dostane nadpis prvej úrovne z prvého riadka pri prvom vykreslení aj pri každej výmene hlavného obsahu. Ak nadpis chýba, dostane prázdny reťazec. Možno ho priamo použiť na aktualizáciu nadpisu vyskakovacieho okna.
- Ak potrebujete iba prečítať nadpis a metadáta, importe `mdBrief` z `@webc.site/ui/markdown.js`, čím sa zabráni načítaniu štýlov komponentu.
- Názvovo exportovaný `mdSplit(md_text = '')` extrahuje prvý nadpis začínajúci sa `# ` ako stručný obsah a vráti `[brief, body, meta]`.
- Názvovo exportovaný `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` priamo vykreslí obsah do určeného uzla a vráti funkciu na vyčistenie.
- Názvový export `mdHydrate(root)`: pre diagramy a bežné kódové bloky na statických stránkach samostatne načíta renderovač a tlačidlo kopírovania. Vrátená funkcia na odinštalovanie obnoví pôvodné uzly.
