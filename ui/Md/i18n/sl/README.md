# Lahka varna komponenta za upodabljanje Markdowna

Markdown besedilo upodobi v vozlišča z brezšivno postavitvijo na platnu, filtrira nevarne protokole povezav ter vstavi bloke kode `Code` in gumb za kopiranje.

## Ključne točke vključitve

Za prikaz vsebine zadostujeta prenos vsebnika in besedila v formatu Markdown; kode bloke in gumb za kopiranje namesti komponenta. Če je klicatelj že ustvaril statično HTML, uporabite `mdHydrate(root)`, da prevzame kode bloke in prepreči ponovno izrisovanje vsebine.

## Primer uporabe

```js
const [setMd, unmount] = Md(host, '# Naslov\n\nVsebina')
```

Besedilo kode se prikaže takoj. Ob odkritju kode bloka se nato naložita `Code` in `Copy`, med čakanjem pa se v zgornjem desnem kotu prikaže majhen `Load`. Tudi ob neuspešnem nalaganju je mogoče ročno izbrati besedilo. Ustvarite možnosti izrisa s funkcijo `mdOptions()` iz [markdown](https://webc.site/zh/ui/markdown) in jih predajte kot četrti parameter. Za posodobitev vsebine pokličite `setMd(next_md, next_opt)`, ob odstranitvi pa `unmount()`.

## Parametri in izvozi

- Privzeto se izvaža `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: namesti dokumentarni vsebnik in vrne `[setMd, unmount]`. `setMd(next_md, next_opt)` nadomesti vsebino in možnosti.
- `codeMount(host, code, lang)` omogoča prilagoditev kode blokov. `host` je mesto zadrževalnika za kode blok, `code` je besedilo kode, `lang` pa oznaka jezika kode. Drugi element vrnjene vrednosti služi kot funkcija za odstranitev. Če je izpuščen, se uporabita vgrajena `Code` in gumb za kopiranje.
- `opt` sprejema možnosti izrisa iz [markdown](https://webc.site/zh/ui/markdown), vključno z `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` in `font_url`.
- Neobvezni povratni klic `onTitle(title)` ob prvem izrisu in vsaki zamenjavi vsebine prejme prvo naslovno vrstico ravni 1. Če naslova ni, prejme prazno nizo. Lahko se neposredno uporabi za posodobitev naslova pojavnega okna.
- Če potrebujete le branje naslova in metapodatkov, uvozite `mdBrief` iz `@webc.site/ui/markdown.js`, s čimer se izognete nalaganju slogov komponente.
- Imenovano izvažanje `mdSplit(md_text = '')`: iz prvega naslova, ki se začne z `# `, izlušči povzetek in vrne `[brief, body, meta]`.
- Imenovano izvažanje `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` neposredno izriše vsebino v določeno vozlišče in vrne funkcijo za čiščenje.
- Poimenujte in izvozite `mdHydrate(root)`: za statično predrendirane kode bloke `pre.MdCode` samodejno ovijte vsebino v vsebnik in dodajte gumb `Copy` za kopiranje; vrni funkcijo za raznamestitev
