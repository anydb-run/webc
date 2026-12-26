# Component lleuger i segur per renderitzar Markdown

Renderitza text Markdown en nodes de maquetació integrats al llenç, filtra protocols d'enllaç perillosos i incorpora blocs de codi `Code` amb botó de còpia.

## Punts clau d'integració

Només cal passar-hi el contenidor i el text Markdown per mostrar-ne el cos; els blocs de codi i el botó de copiat són muntats pel component. Si el cridador ja ha generat HTML estàtic, utilitzeu `mdHydrate(root)` per prendre el control dels blocs de codi i evitar renderitzar-ne repetidament el cos.

## Exemple d'ús

```js
const [setMd, unmount] = Md(host, '# Títol\n\nContingut del cos')
```

El text del codi es mostra immediatament. Quan es troba un bloc de codi, es carreguen `Code` i `Copy`; mentre s'espera, a la cantonada superior dreta es mostra un `Load` en format reduït. Si la càrrega falla, encara es pot seleccionar el text manualment. Creeu opcions de renderització mitjançant `mdOptions()` de [markdown](https://webc.site/zh/ui/markdown) i passeu-les com a quart paràmetre. Cridau `setMd(next_md, next_opt)` per actualitzar el contingut i `unmount()` en desmuntar-lo.

## Paràmetres i exportacions

- Per defecte s'exporta `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: munta el contenidor del document i retorna `[setMd, unmount]`. `setMd(next_md, next_opt)` substitueix el cos i les opcions.
- `codeMount(host, code, lang)` permet personalitzar els blocs de codi. `host` és el node marcador de posició del bloc de codi, `code` n'és el text i `lang` n'és l'identificador d'idioma de la vora. El segon element del valor retornat s'utilitza com a funció de desmuntatge. Si s'omet, s'utilitzen el `Code` integrat i el botó de copiat.
- `opt` accepta les opcions de renderització de [markdown](https://webc.site/zh/ui/markdown), incloses `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` i `font_url`.
- La crida opcional `onTitle(title)` rep síncronament el títol de primer nivell de la primera línia durant el primer renderitzat i cada vegada que es substitueix el cos. Si no hi ha cap títol, rep una cadena buida. Es pot utilitzar directament per actualitzar el títol d'un finestral emergent.
- Si només cal llegir el títol i les metadades, importeu `mdBrief` des de `@webc.site/ui/markdown.js` per evitar carregar els estils del component.
- Exportació anomenada `mdSplit(md_text = '')`: extreu el primer títol amb `# ` com a resum i retorna `[brief, body, meta]`.
- Exportació anomenada `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: renderitza directament el contingut al node especificat i retorna una funció de neteja.
- Exporta amb nom `mdHydrate(root)`: per als blocs de codi `pre.MdCode` renderitzats estàticament, envolta automàticament en un contenidor i hi munta un botó de copiar `Copy`; retorna la funció de desmuntatge
