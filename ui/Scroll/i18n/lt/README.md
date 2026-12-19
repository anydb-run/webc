# Lengvas virtualios užduotos slinkties juostos konteineris

Nuslepiama natyvinė slinkties juosta ir abiomis ašimis braižomi plaukiantys traukiamieji slankstikliai.

## Prieigos pagrindai

Pirmiausia pagrindiniam elementui skirkite sklandžiai slenkamą aukštį arba plotį, tada prijunkite vaikinį turinį prie grąžinamojo `inner`. Asinchroniškai įterpus ar pašalinus turinį arba pakeitus jo matomumą iš paslėpto į matomą, iškvieskite `sync()`, kad atnaujintumėte slenkamąją juostą. Atliekant atmontavimą pirmiausia išvalykite vaikinį turinį, tada iškvieskite `unmount()`.

## Naudojimo pavyzdys

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrai ir grąžinamosios reikšmės

- `dom`: išorinis talpinantis mazgas su fiksuotu aukščiu arba plotiu
- `axis`：slinkimo kryptis, `'v'` (vertikali) arba `'h'` (horizontali)
- `cls` – papildoma stilių klasių eilutė. Neapibrėžto aukščio vertikalioms sąrašoms, pavyzdžiui, išskleidžiamiesiems langams, galima naudoti `Scroll(container, 'v', 'Fit')` ir nustatyti `max-height` slenkamojo komponento šakniniame mazge `.Scroll.V.Fit`. Kai turinio nedaug, aukštis susitraukia pagal turinį, o jį viršijus automatiškai pasilieka vietos slenkamajai juostai.
- Grąžina `[inner, sync, unmount]`: turinio konteinerį, dydžio perskaičiavimo funkciją ir sunaikinimo funkciją
- Jei reikia stebėti slenkimą, pozicionavimą arba atstatymą, naudokite pavadinintą eksportą `scrollView(inner)`, kad gautumėte faktinį slenkamąjį mazgą.
