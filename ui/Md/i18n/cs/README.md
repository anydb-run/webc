# Lehká bezpečná komponenta pro vykreslování Markdownu

Vykresluje text Markdownu jako uzly sazby na plynulém plátně, filtruje nebezpečné protokoly odkazů a vkládá bloky kódu `Code` s tlačítkem pro kopírování.

## Klíčové body integrace

Pro zobrazení hlavního obsahu stačí předat kontejner a text v Markdownu; kódové bloky a tlačítko pro kopírování jsou namontovány komponentou. Pokud uživatelská část již vygenerovala statické HTML, použijte `mdHydrate(root)` k převzetí kódových bloků a zabránění opakovanému vykreslování hlavního obsahu.

## Příklad použití

```js
const [setMd, unmount] = Md(host, '# Nadpis\n\nHlavní obsah')
```

Kód se zobrazí okamžitě. Při výskytu kódového bloku se načtou `Code` a `Copy`; během čekání se v pravém horním rohu zobrazí malý nápis `Load`. I při selhání načtení lze text ručně vybrat. Možnosti vykreslování vytvořte pomocí `mdOptions()` z [markdown](https://webc.site/zh/ui/markdown) a předdejte je jako čtvrtý parametr. Pro aktualizaci obsahu zavolejte `setMd(next_md, next_opt)`; při odinstalaci zavolejte `unmount()`.

## Parametry a exporty

- Výchozí export `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` namontuje kontejner dokumentu a vrátí `[setMd, unmount]`. `setMd(next_md, next_opt)` nahradí hlavní obsah a možnosti.
- `codeMount(host, code, lang)` umožňuje vlastní implementaci kódových bloků. `host` je uzlový prvek pro kódový blok, `code` je text kódu a `lang` označuje jazyk bloku. Druhá položka návratové hodnoty slouží jako funkce pro odinstalaci. Při vynechání se použije vestavěný `Code` a tlačítko pro kopírování.
- `opt` přijímá možnosti vykreslování z [markdown](https://webc.site/zh/ui/markdown), včetně `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` a `font_url`.
- Volitelný zpětný hovor `onTitle(title)` obdrží při prvním vykreslení i při každém nahrazení hlavního obsahu první nadpis úrovně 1. Pokud žádný nadpis není, obdrží prázdný řetězec. Lze jej přímo použít k aktualizaci názvu vyskakovacího okna.
- Pokud potřebujete pouze přečíst nadpis a metadata, importujte z `@webc.site/ui/markdown.js` funkci `mdBrief`; tím se zabrání načtení stylů komponenty.
- Název exportu `mdSplit(md_text = '')` extrahuje první nadpis začínající `# ` jako stručný obsah a vrátí `[brief, body, meta]`.
- Název exportu `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` přímo vykreslí obsah do zadaného uzlu a vrátí funkci pro vyčištění.
- Pojmenovaný export `mdHydrate(root)`: automaticky obalí staticky renderované bloky kódu `pre.MdCode` kontejnerem a připojí tlačítko `Copy` pro kopírování, vrací funkci pro odpojení
