# Ľahká bezpečná komponenta na vykresľovanie Markdownu

Vykresľuje Markdownový text ako uzly rozloženia na plynulom plátne, odfiltruje nebezpečné protokoly odkazov a integruje bloky kódu `Code` s tlačidlom na kopírovanie.

## Kľúčové body integrácie

Stačí odovzdať kontajner a text v Markdowne a zobrazí sa hlavný obsah; kódové bloky a tlačidlo kopírovania sa namontujú pomocou komponentu. Ak volajúca strana už vygenerovala statické HTML, použite `mdHydrate(root)` na prevzatie kódových blokov, aby sa zabránilo opakovanému vykresleniu hlavného obsahu.

## Príklad použitia

```js
const [setMd, unmount] = Md(host, '# Nadpis\n\nHlavný obsah')
```

Kód sa zobrazí okamžite. Pri narazení na kódový blok sa následne načítajú `Code` a `Copy`; počas čakania sa v pravom hornom rohu zobrazí malé označenie `Load`. Aj pri zlyhaní načítania možno text ručne vybrať. Možnosti vykreslenia vytvorte pomocou `mdOptions()` z [markdown](https://webc.site/zh/ui/markdown) a odovzdajte ich ako štvrtý parameter. Obsah aktualizujte volaním `setMd(next_md, next_opt)` a pri odmontovaní zavolajte `unmount()`.

## Parametre a exporty

- Predvolene sa exportuje `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: namontuje kontajner dokumentu a vráti `[setMd, unmount]`. `setMd(next_md, next_opt)` vymení hlavný obsah a možnosti.
- `codeMount(host, code, lang)` umožňuje prispôsobiť kódové bloky. `host` je uzol zástupného symbolu kódového bloku, `code` je text kódu a `lang` označuje jazyk bloku. Druhá položka vracanej hodnoty slúži ako funkcia na odmontovanie. Ak sa vynechá, použijú sa zabudované `Code` a tlačidlo kopírovania.
- `opt` prijíma možnosti vykreslenia z [markdown](https://webc.site/zh/ui/markdown), vrátane `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` a `font_url`.
- Voliteľný spätný volač `onTitle(title)` synchronizovane dostane nadpis prvej úrovne z prvého riadka pri prvom vykreslení aj pri každej výmene hlavného obsahu. Ak nadpis chýba, dostane prázdny reťazec. Možno ho priamo použiť na aktualizáciu nadpisu vyskakovacieho okna.
- Ak potrebujete iba prečítať nadpis a metadáta, importe `mdBrief` z `@webc.site/ui/markdown.js`, čím sa zabráni načítaniu štýlov komponentu.
- Názvovo exportovaný `mdSplit(md_text = '')` extrahuje prvý nadpis začínajúci sa `# ` ako stručný obsah a vráti `[brief, body, meta]`.
- Názvovo exportovaný `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` priamo vykreslí obsah do určeného uzla a vráti funkciu na vyčistenie.
- Pomenovaný export `mdHydrate(root)`: automaticky obaliť staticky renderované bloky kódu `pre.MdCode` kontajnerom a namontovať tlačidlo `Copy` na kopírovanie, vrátiť odmontovaciu funkciu
