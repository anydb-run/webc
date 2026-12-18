# Kevyt lasimainen leijuva kuplavihjekomponentti

Kiinnittää laukaisuelementin ympärille neljään suuntaan – ylös, alas, vasemmalle ja oikealle – leijuvat vihjekuplat, jotka ilmestyvät pehmeästi osoitettaessa, fokusoitaessa tai hallitusti aktivoitaessa.

## Käyttöesimerkki

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametrit ja paluuarvot

- `dom`: kiinnityksen isäntäsolmu
- `triggerRender(trig)`: kiinnittää laukaisualueen sisällön ja voi palauttaa siivousfunktion
- `popRender(tip)`: kiinnittää kuplan sisällön ja voi palauttaa siivousfunktion
- `pos`: ponnahdussuunta, tukee arvoja `'top'`, `'bottom'`, `'left'` ja `'right'`, oletuksena `'top'`
- `cls`: juurisolmuun lisättävä lisäluokkanimi
- Palauttaa `[setOpen, unmount]`: `setOpen(open, extra_cls)` käytetään hallittuun avaamiseen ja sulkemiseen sekä tilaluokkien lisäämiseen (esim. `'Done'`), `unmount()` käytetään irrottamiseen ja siivoukseen
