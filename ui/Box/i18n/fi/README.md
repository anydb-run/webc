# Modaali-ponnahdusikkuna (tukee peitettä, sulkemispainiketta ja Esc-sulkemista)

Keskennetty modaalikerros mattalasi-ilmeellä, joka tukee mukautettua korttisisältöä ja sulkemiskutsua.

## Käyttöesimerkki

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Vihjeen sisältö')
  $add(card, title)
  return () => {}
})
```

## Parametrien kuvaus

- `render(card, boxClose)`: liittää ponnahdusikkunan sisällön ja voi palauttaa siivousfunktion
- `dom`: liitännän kohdekonteneri, oletuksena käytetään `$root()`
- `cls`: perussolmukkeen `.Box`-luokkaan lisättävä lisäluokka (esim. `Wide` leveä ponnahdusikkuna)
- `onClose`: ponnahdusikkunan sulkemisen jälkeen kutsuttava ilmoituskutsu
- `closable`: sallitetaanko sulkeminen peitteellä, oikean yläkulman painikkeella ja `Esc`-näppäimellä; oletusarvo on `true`
