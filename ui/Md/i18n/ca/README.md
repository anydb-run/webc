# Component lleuger i segur per renderitzar Markdown

Renderitza text Markdown en nodes de maquetació integrats al llenç, filtra protocols d'enllaç perillosos i incorpora blocs de codi `Code` amb botó de còpia.

## Punts clau d'integració

Només cal passar-hi el contenidor i el text Markdown per mostrar-ne el cos; els blocs de codi i el botó de copiat són muntats pel component. Si el cridador ja ha generat HTML estàtic, utilitzeu `mdHydrate(root)` per prendre el control dels blocs de codi i evitar renderitzar-ne repetidament el cos.

## Exemple d'ús

```js
const [setMd, unmount] = Md(host, '# Títol\n\nContingut del cos')
```

El text del codi es mostra immediatament. Quan es troba un bloc de codi, es carreguen `Code` i `Copy`; mentre s'espera, a la cantonada superior dreta es mostra un `Load` en format reduït. Si la càrrega falla, encara es pot seleccionar el text manualment. Creeu opcions de renderització mitjançant `mdOptions()` de [markdown](https://webc.site/zh/ui/markdown) i passeu-les com a quart paràmetre. Cridau `setMd(next_md, next_opt)` per actualitzar el contingut i `unmount()` en desmuntar-lo.

## Diversos diagrames de flux en el mateix document

Cada diagrama s'escriu en un bloc de codi `mermaid` independent. El primer diagrama dispara la descàrrega del renderitzador, i la resta comparteixen aquesta mateixa càrrega. Durant l'espera, en la posició de cada diagrama s'hi mostra [Load](../Load/). Els articles sense diagrames de flux no descarguen el renderitzador.

Per exemple, els dos diagrams següents poden utilitzar els mateixos identificadors de node, sense interferir entre ells.

```mermaid
flowchart LR
  A[Editar l'article] ==>|Desar| B[Generar la pàgina]
```

```mermaid
graph LR
  A[Obri la pàgina] ==>|Carrega sota demanda| B[Mostra el diagrama de flux]
```

Quan la càrrega d'un mòdul falli, el tipus de gràfic no estigui admes o el diagrama no tingui cap node, se manté el codi font corresponent. Després d'actualitzar el cos del text o desmuntar el component, les tasques de càrrega antigues no reescriuran el nou contingut.

## Paràmetres i exportacions

- Per defecte s'exporta `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: munta el contenidor del document i retorna `[setMd, unmount]`. `setMd(next_md, next_opt)` substitueix el cos i les opcions.
- `codeMount(host, code, lang)` permet personalitzar els blocs de codi. `host` és el node ocupant del bloc de codi, `code` és el text del codi i `lang` és l'identificador de llengua de la tanca. El segon element del valor retornat s'usa com a funció de desmuntament. Si s'hi passa aquest callback, assumeix el control de tots els blocs de codi, inclosos els diagrames de flux.
- `opt` accepta les opcions de renderització de [markdown](https://webc.site/zh/ui/markdown), incloses `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` i `font_url`.
- La crida opcional `onTitle(title)` rep síncronament el títol de primer nivell de la primera línia durant el primer renderitzat i cada vegada que es substitueix el cos. Si no hi ha cap títol, rep una cadena buida. Es pot utilitzar directament per actualitzar el títol d'un finestral emergent.
- Si només cal llegir el títol i les metadades, importeu `mdBrief` des de `@webc.site/ui/markdown.js` per evitar carregar els estils del component.
- Exportació anomenada `mdSplit(md_text = '')`: extreu el primer títol amb `# ` com a resum i retorna `[brief, body, meta]`.
- Exportació anomenada `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: renderitza directament el contingut al node especificat i retorna una funció de neteja.
- Exportació amb nom `mdHydrate(root)`: carrega el renderitzador per als diagrames de flux i el botó de còpia per als blocs de codi comuns en pàgines estàtiques. La funció de desmuntament retornada restaura els nodes originals.
