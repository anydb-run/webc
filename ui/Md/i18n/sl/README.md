# Lahka varna komponenta za upodabljanje Markdowna

Markdown besedilo upodobi v vozlišča z brezšivno postavitvijo na platnu, filtrira nevarne protokole povezav ter vstavi bloke kode `Code` in gumb za kopiranje.

## Ključne točke vključitve

Za prikaz vsebine zadostujeta prenos vsebnika in besedila v formatu Markdown; kode bloke in gumb za kopiranje namesti komponenta. Če je klicatelj že ustvaril statično HTML, uporabite `mdHydrate(root)`, da prevzame kode bloke in prepreči ponovno izrisovanje vsebine.

## Primer uporabe

```js
const [setMd, unmount] = Md(host, '# Naslov\n\nVsebina')
```

Besedilo kode se prikaže takoj. Ob odkritju kode bloka se nato naložita `Code` in `Copy`, med čakanjem pa se v zgornjem desnem kotu prikaže majhen `Load`. Tudi ob neuspešnem nalaganju je mogoče ročno izbrati besedilo. Ustvarite možnosti izrisa s funkcijo `mdOptions()` iz [markdown](https://webc.site/zh/ui/markdown) in jih predajte kot četrti parameter. Za posodobitev vsebine pokličite `setMd(next_md, next_opt)`, ob odstranitvi pa `unmount()`.

## Več diagramov poteka v istem dokumentu

Vsak diagram se zapiše v ločenem `mermaid` kodebnem bloku. Prvi diagram sproži prenos izrisovalnika, preostali diagrami pa delijo isti prenos. Med čakanjem se na mestu vsakega diagrama prikaže [Load](../Load/). Članek brez diagramov poteka izrisovalnika ne prenese.

Na primer, spodnja dva diagrama lahko uporabljata enake oznake vozlišč, ne da bi vplivala drug na drugega.

```mermaid
flowchart LR
  A[Uredi članek] ==>|Shrani| B[Generiraj stran]
```

```mermaid
graph LR
  A[Odri stran] ==>|Naloži po potrebi| B[Prikaz diagrama poteka]
```

Če se nalaganje modula ne uspe, vrsta diagrama ni podprta ali diagram ne vsebuje vozlišč, se ustrezni izvorni kod ohrani. Po posodobitvi vsebine ali odstranitvi komponente stare nalagalne naloge ne prepišejo nove vsebine.

## Parametri in izvozi

- Privzeto se izvaža `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: namesti dokumentarni vsebnik in vrne `[setMd, unmount]`. `setMd(next_md, next_opt)` nadomesti vsebino in možnosti.
- `codeMount(host, code, lang)` omogoča prilagoditev kodebnih blokov. `host` je nadomestno vozlišče kodebnega bloka, `code` je besedilo kode, `lang` pa oznaka jezika kodebnega bloka. Drugi element vračene vrednosti služi kot funkcija za odstranitev. Če se ta povratni klic preda, prevzame upravljanje vseh kodebnih blokov, vključno z diagrami poteka.
- `opt` sprejema možnosti izrisa iz [markdown](https://webc.site/zh/ui/markdown), vključno z `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` in `font_url`.
- Neobvezni povratni klic `onTitle(title)` ob prvem izrisu in vsaki zamenjavi vsebine prejme prvo naslovno vrstico ravni 1. Če naslova ni, prejme prazno nizo. Lahko se neposredno uporabi za posodobitev naslova pojavnega okna.
- Če potrebujete le branje naslova in metapodatkov, uvozite `mdBrief` iz `@webc.site/ui/markdown.js`, s čimer se izognete nalaganju slogov komponente.
- Imenovano izvažanje `mdSplit(md_text = '')`: iz prvega naslova, ki se začne z `# `, izlušči povzetek in vrne `[brief, body, meta]`.
- Imenovano izvažanje `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` neposredno izriše vsebino v določeno vozlišče in vrne funkcijo za čiščenje.
- Imenovani izvoz `mdHydrate(root)`: za statične strani ločeno naloži izrisovalnik za diagrame poteka in gumb za kopiranje za običajne kodebne bloke. Vrnjena funkcija za odstranitev obnovi prvotna vozlišča.
