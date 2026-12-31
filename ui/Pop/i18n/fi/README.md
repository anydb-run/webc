# Kevyt lasimainen leijuva kuplavihjekomponentti

Vihje-ikkuna voidaan sijoittaa laukaisevan elementin ylä-, ala-, vasen- tai oikealle puolelle. Ikkuna näkyy hiiren kohdatessa elementtiä tai kun se on näppäimistön fokuksessa, ja se piilotetaan siirtämällä hiiri pois napsautuksen jälkeen. Kun ikkuna on pidettävä näkyvissä tai sen sisältöä halutaan käyttää, kutsu `setOpen(true)` ja vapauta kiinnitys kutsumalla `setOpen(false)` käytön jälkeen.

## Integroinnin avainkohdat

Tarvitaan kaksi renderöintifunktiota: toinen luo laukaisualueen ja toinen vihje-ikkunan sisällön. Molemmat voivat palauttaa siivousfunktion. Manuaalisessa tilanhallinnassa avaa kutsumalla `setOpen(true, cls)` ja liitä tilan tyyli, sulje kutsumalla `setOpen(false)` ja vapauta molemmat alueet kutsumalla `unmount()`.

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
- `pos`: Ponnahdussuunta. Tuetut arvot: `'top'`, `'bottom'`, `'left'`, `'right'`. Oletusarvo on `'top'`. Kun arvo on `'start'` tai `'end'`, ikkuna vaihtaa puolta automaattisesti sivun kirjoitussuunnan mukaisesti.
- `cls`: juurisolmuun lisättävä lisäluokkanimi
- Palauttaa `[setOpen, unmount]`: `setOpen(open, extra_cls)` käytetään hallittuun avaamiseen ja sulkemiseen sekä tilaluokkien lisäämiseen (esim. `'Done'`), `unmount()` käytetään irrottamiseen ja siivoukseen
