# Convertir els diagrames de flux de Mermaid a SVG

A l'àrea de demostració, canvieu entre branques de memòria cau, reintents en cas de fallada i grups de serveis; editeu el codi font per préviolar-lo. Cada exemple conserva les modificacions de forma independent; fer clic a «Restaurar exemple» només restableix l'exemple actual.

Tant el navegador com el servidor poden generar directament els diagrames de flux, sense necessitat d'accedir als elements de la pàgina. El component Markdown `Md` només carrega el renderitzador quan troba un bloc de codi `mermaid`.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Capa d'accés"]
    direction LR
    A["Passarel·la<br>9000"] --> B["Servei"]
  end
  B ==>|Escriptura| C[("Emmagatzematge")]`)
```

- `mermaid(src)` retorna de manera síncrona una cadena SVG. Si el tipus de diagrama no és compatible o no hi ha nodes, retorna una cadena buida i `Md` conserva el bloc de codi original.
- `isFlowchart(src)` només comprova si hi ha una declaració `flowchart` o `graph`; quan s'importa per separat, no carrega el codi de disseny ni de dibuix.
- Si cal llegir les coordenades dels nodes, es poden cridar successivament `parseFlow(src)`, `layoutGraph(parsed)` i `renderSvg(layout)`. Si l'anàlisi falla, `parseFlow` retorna `null`.

## Disseny

- Es poden utilitzar `TD`, `TB`, `BT`, `LR` i `RL`. Per als grups niuats, es pot especificar individualment la direcció mitjançant `direction`.
- El títol del grup es mostra damunt del marc, i la línia curta de l'esquerra queda alineada amb el marc. Els enllaços entre capes recorren la part exterior de la capa intermèdia. En pantalles estretes, es pot desplaçar horitzontalment dins del diagrama de `Md`.
- Els espais a banda i banda de les connexions poden ometre's, p. ex. `A-->B`. Per fusionar branques, useu `A & B --> C`; per dibuixar un bucle propi, useu `A -.->|reintent| A`.
- Els nodes poden usar `<br>`, `\n` o els salts de línia dins de les cometes per trencar les línies. La primera línia mostra el nom, i les línies següents mostren la descripció amb una mida de lletra més petita.
- Són compatibles els nodes rectangulars, rectangulars amb cantonades arrodonides, en forma de càpsula, cilíndrics, romboidals, circulars i de subdiagrama, així com línies contínues, discontínues, gruixudes i fletxes de doble sentit.

Els nodes també es poden escriure com a `A@{ shape: cyl, label: "数据库" }`. Les formes no admeses mostren l'etiqueta dins d'un rectangle. Les connexions poden portar un número; per ara no es tracten les animacions ni les corbes personalitzades.

## Extensió i validació

- Quan s'afegeixi sintaxi de nodes nova, registeu a la taula de formes de `node.js` els delimitadors inicial i final i el nom de la forma. Els delimitadors inicials llargs han d'anar abans dels curts; p. ex., primer es coincideix amb `[[` i després amb `[`.
- `scan.js` és encarregat de localitzar les vores de les sentències, les propietats i les etiquetes. Les comes, els punts i comes i els salts de línia dins de les cometes es conserven; els parèntesis dins dels valors de propietat poden anidar-se. L'estil segueix sent validat per `style.js` de forma independent.
- `rank.js` recorre els nodes amb una pila explícita i només elimina les arestes de retorn i les arestes duplicades en calcular els nivells. `route.js` assigna els ports segons les connexions originals; només es mostren corbes quan el grafe conté etiquetes de connexió.
- Un cop modificada la sintaxi o el disseny, executeu `bun test test/mermaid.test.js test/dist.test.js` per revisar l'estructura del grafe, les coordenades i la mida de les importacions sota demanda. Revisiu les branques, els bucles propis i els grups amb la demostració de la pàgina.

## Paleta de colors

El grup més extern i les etiquetes dels enllaços són transparents; els grups niuats són de color gris clar i els nodes tenen fons blanc. Els enllaços s'interrompen al marc de l'etiqueta per evitar que travessin el text. Per defecte, no s'utilitzen ombres.

- `--mmd-border` controla de manera unificada els marcs dels grups i dels nodes.
- `--mmd-accent` controla la línia curta del títol, la línia gruixuda i la seva etiqueta; per defecte, utilitza el color principal del lloc `--c-main`. `--mmd-line` controla els enllaços normals.
- `--mmd-fg` i `--mmd-sub` controlen respectivament el text principal i el descriptiu. Les etiquetes dels enllaços utilitzen un pes semigruixut, el marc i el text tenen el mateix color i l'amplada de la línia s'ajusta al gruix dels traços del text. Les etiquetes de les línies gruixudes utilitzen el color principal, mentre que les etiquetes normals utilitzen el color del text descriptiu.
- `--mmd-group` controla el color de fons dels grups niuats i `--mmd-card` el dels nodes. `--mmd-node` pot substituir el color de fons dels nodes.
- La paleta de colors dels nodes especificada mitjançant `style` o `classDef` dins del diagrama té prioritat sobre l'estil predeterminat.
