# Ligte, veilige Markdown-afleweringskomponent

Lewer Markdown-tekst as naatlose kanvas-uitlegknope, filter gevaarlike skakelprotokolle en voeg `Code`-kodeblokke en 'n kopieerknoppie in.

## Toegangspunte

Stuur bloot die houer en Markdown-tekst om die hoofinhoud weer te gee; kodeblokke en die kopieerknoppie word deur die komponent gemonteer. Indien die aanroeper reeds statiese HTML gegenereer het, gebruik `mdHydrate(root)` om die kodeblokke oor te neem en te vermy dat die hoofinhoud herhaaldelik gerender word.

## Gebruiksvoorbeeld

```js
const [setMd, unmount] = Md(host, '# Titel\n\nKerninhoud')
```

Die kodetekst word onmiddellik vertoon. Wanneer 'n kodeblok raakgekom word, word `Code` en `Copy` eers gelaai; terwyl daar gewag word, word 'n klein `Load` regs bo vertoon. Selfs indien laai misluk, kan die teks steeds handmatig gekies word. Skep renderingsopsies met [markdown](https://webc.site/zh/ui/markdown) se `mdOptions()` en gee dit as die vierde parameter aan. Gebruik `setMd(next_md, next_opt)` om die inhoud by te werk, en roep `unmount()` aan wanneer ontkoppel word.

## Meerdere vloeiendiagramme in dieselfde dokument

Elke diagram word afsonderlik in 'n `mermaid`-kodeblok geskryf. Die eerste diagram aktiveer die aflaai van die renderaar; die ander diagramme deel dieselfde laaigebaar. Gedurende die wagtyd word [Load](../Load/) by die posisie van elke diagram vertoon. Artikels sonder vloeiendiagramme laai nie die renderaar af nie.

Die volgende twee diagramme kan byvoorbeeld dieselfde knooppunte-nummers gebruik sonder om mekaar te beïnvloed.

```mermaid
flowchart LR
  A[Redigeer artikel] ==>|Stoor| B[Genereer bladsy]
```

```mermaid
graph LR
  A[Oop bladsy] ==>|Laai na behoefte| B[Vertoon vloeiendiagram]
```

Wanneer modululaaiing misluk, die diagramtipe nie ondersteun word nie of die diagram geen knooppunte bevat nie, word die ooreenstemmende bronkode behou. Nadat die hoofteks opgedateer of die komponent ontkoppel is, sal vorige laaiaaktes nie die nuwe inhoud oorskryf nie.

## Parameters en uitvoere

- Die verstekuitvoer is `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: dit monteer die dokumenthouer en gee `[setMd, unmount]` terug. `setMd(next_md, next_opt)` vervang die hoofinhoud en opsies.
- `codeMount(host, code, lang)` kan kodeblokke pasmaak. `host` is die plekhouernodus vir die kodeblok, `code` is die kode-tekst en `lang` is die omhein-taalidentifiseerder. Die tweede item in die teruggawewaarde dien as die ontkoppelingsfunksie. As hierdie terugroepfunksie deurgegee word, neem dit beheer oor alle kodeblokke, insluitend vloeiendiagramme.
- `opt` aanvaar die renderingsopsies van [markdown](https://webc.site/zh/ui/markdown), insluitend `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` en `font_url`.
- Die opsionele terugroepfunksie `onTitle(title)` ontvang die eerste Eenvlakopskrif op die eerste rendering en telkens wanneer die hoofinhoud vervang word. Indien daar geen opskrif is nie, ontvang dit 'n leë tekenreeks. Dit kan direk gebruik word om die titel van 'n pop-upvenster by te werk.
- Indien slegs die opskrif en metadata gelees moet word, voer `mdBrief` in vanaf `@webc.site/ui/markdown.js` in; dit kan voorkom dat die komponent se style gelaai word.
- Die benoemde uitvoer `mdSplit(md_text = '')` onttrek die eerste `# `-opskrif as die opsomming en gee `[brief, body, meta]` terug.
- Die benoemde uitvoer `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` render die inhoud direk na die aangeduide nodus en gee die skoonmaakfunksie terug.
- Naamgeëxporteerde funksie `mdHydrate(root)`: Laai onderskeidelik die renderaar en die kopieerknoppie vir vloeiendiagramme en gewone kodeblokke op statiese bladsye. Die teruggegee ontkoppelingsfunksie herstel die oorspronklike nodusse.
