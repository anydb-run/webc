# Sistema unificat de botons de vidre líquid

Basat en els tokens de disseny `Lg`, ofereix botons estàndard, botons d'acció principal, botons d'avís, botons d'eina circulars i botons d'icona en línia amb especificacions unificades.

## Exemples d'ús

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Descripció de les classes d'estil

- `.Btn`: botó càpsula de vidre estàndard, admet els modificadors `.Main` (blau principal), `.Err` (vermell d'avís) i `.Pill` (píndola de vidre líquid arrodonida)
- `.BtnC`: botó d'eina flotant circular de `44x44px`, admet `.Sm` (botó circular compacte de `28x28px`) i incorpora un marcador de posició per a icones `.Ico`
- `.BtnP`：botó de píndola amb text sobre la mateixa base de càpsula de vidre que `.BtnC` (`44px` d’alçada, amplada adaptativa), on `.A` indica l’element actiu (ombra còncava)
- `.BtnIco`: botó d'icona en línia de `32x32px` (protecció automàtica contra l'aplastament)
