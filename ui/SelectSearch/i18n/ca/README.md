# Quadre desplegable d'una sola selecció que permet cercar per nom, codi abreujat i àlies

Introduïu paraules clau per filtrar les opcions; confirmeu amb les tecles de direcció i Retorn, o seleccioneu amb el ratolí o la pantalla tàctil. Esc cancel·la l'edició i restaura l'opció original. En sortir del camp d'entrada, el contingut que coincideixi exactament es confirmarà automàticament. La capa flotant utilitza [dropPanel](https://webc.site/zh/ui/dropPanel) per al posicionament; les llistes llargues reutilitzen la barra de desplaçament virtual de [Scroll](https://webc.site/zh/ui/Scroll) i ajusten l'alçada segons el contingut després del filtratge.

```js
const city = SelectSearch(form)
city.init('Ciutat', [['tokyo', 'Tòquio'], ['paris', 'París']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Aeroport', [
  ['pudong', 'Xangai Pudong', 'PVG', ['Xangai', 'Pudong']],
  ['haneda', 'Tòquio Haneda', 'HND', ['Tòquio', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` s'adjunta dins de `dom`. Quan l'usuari confirma una opció nova, es crida `onChange(value)`. Per defecte, la capa flotant té la mateixa amplada que el camp d'entrada; també es pot passar una fila de formulari combinat com a element d'alineació.
- `init(label, item_li, value?)` actualitza in situ l'etiqueta i les opcions. Cada element té la forma `[valor únic, nom, codi abreujat?, llista d'àlies?]`; tots els camps són cadenes de text i la llista d'àlies és una matriu de cadenes. El nom admet coincidències parcials, mentre que el codi abreujat i els àlies admeten coincidències de prefix. Quan es defineix un codi abreujat, aquest es mostra després de la selecció i el nom apareix flotant a sobre.
- Si s'omet `value`, es conserva la selecció actual; quan l'opció queda deshabilitada, es selecciona el primer element. Una llista buida deshabilita el camp d'entrada. En actualitzar la llista, es conserven les paraules clau que s'estiguin escrivint.
- `input` és un camp d'entrada natiu. `getVal()` retorna el valor confirmat i, si la llista està buida, retorna una cadena buida. `isEditing()` indica si actualment hi ha una entrada no confirmada.
- `setVal(value, notify = false)` estableix l'opció; per defecte, no activa cap callback. Els valors inexistents s'ignoren.
- `unmount()` tanca la capa flotant i neteja els nodes, els escoltadors i les subscripcions d'idioma.
