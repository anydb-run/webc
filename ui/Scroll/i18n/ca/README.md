# Contenidor lleuger de barres de desplaçament superposades virtuals

Amaga les barres de desplaçament natives i dibuixa controls lliscants flotants en els eixos horitzontal i vertical.

## Punts claus d'integració

Primer, reserveu al host una alçada o amplada desplaçable i, tot seguit, vinculeu-hi el contingut secundari al `inner` retornat. Després d'insertar o eliminar contingut de manera asíncrona, o quan passi d'estar ocult a ser visible, crieu `sync()` per actualitzar la barra de desplaçament. En desinstal·lar, netegeu primer el contingut secundari i després crieu `unmount()`.

## Exemple d'ús

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Paràmetres i valors de retorn

- `dom`: node host exterior amb alçada o amplada fixa
- `axis`: direcció de desplaçament, `'v'` (vertical) o `'h'` (horizontal)
- `cls` és una classe d'estil addicional. Per a llistes verticals d'alçada variable, com ara els menús desplegables, podeu utilitzar `Scroll(container, 'v', 'Fit')` i establir `max-height` al node arrel del component de desplaçament `.Scroll.V.Fit`. Quan hi ha poc contingut, l'alçada s'ajusta automàticament al contingut; quan se'n supera el límit, es reserva espai per a la barra de desplaçament.
- Retorna `[inner, sync, unmount]`: el contenidor de contingut, la funció per recalculant les dimensions i la funció de destrucció
- Si cal escoltar esdeveniments de desplaçament, localització o reinicialització, utilitzeu l'exportació anomenada `scrollView(inner)` per obtenir el node de desplaçament real.
