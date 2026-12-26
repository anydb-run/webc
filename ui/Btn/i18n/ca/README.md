# Sistema unificat de botons de vidre líquid

Basat en els tokens de disseny `Lg`, ofereix botons estàndard, botons d'acció principal, botons d'avís, botons d'eina circulars i botons d'icona en línia amb especificacions unificades.

## Punts clau d'integració

Importeu `./ui/Btn/_.js` al punt d'entrada del component. Els esdeveniments del botó els vincula qui el crida. Quan s'enviï la sol·licitud, establiu `button.disabled = true` i, un cop finalitzada, torneu-lo a l'estat corresponent segons la lògica de negoci. Si el recompte enrere del codi de verificació encara és en curs, el botó s'ha de mantenir deshabilitat. Els botons amb icona han d'incloure una etiqueta llegible.

## Exemples d'ús

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Descripció de les classes d'estil

- `.Btn`: botó càpsula de vidre estàndard, admet els modificadors `.Main` (blau principal), `.Err` (vermell d'avís) i `.Pill` (píndola de vidre líquid arrodonida)
- `.Btn.Add` mostra un signe més abans del text, el color del qual canvia segons el del text; es manté visible tant en passar-hi el cursor com en prémer-lo. Es pot combinar amb `.Main` i `.LgBtn`.
- `.Btn.Multiline`: els textos llargs es trenquen automàticament, el botó augmenta d'alçada segons el contingut i és adequat per a operacions en paral·lel en pantalles estretes.
- `.BtnC`: botó d'eina flotant circular de `44x44px`, admet `.Sm` (botó circular compacte de `28x28px`) i incorpora un marcador de posició per a icones `.Ico`
- `.BtnP`：botó de píndola amb text sobre la mateixa base de càpsula de vidre que `.BtnC` (`44px` d’alçada, amplada adaptativa), on `.A` indica l’element actiu (ombra còncava)
- `.BtnIco`: botó d'icona en línia de `32x32px` (protecció automàtica contra l'aplastament)
