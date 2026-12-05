# Modaalne hüpikaken (toetab varjutust, sulgemisnuppu ja Esc-klahviga sulgemist)

Keskendamiseks mõeldud hägustatud klaasist modaalne kihv, mis toetab kohandatavat kaardisisu ja sulgemiskutset.

## Kasutusnäide

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Viite sisu')
  $add(card, title)
  return () => {}
})
```

## Parameetrite kirjeldus

- `render(card, boxClose)`：paigaldab pop-up’i sisu ja võib tagastada puhastamise sulgemisfunktsiooni
- `dom`：sihtkonteiner, kuhu paigaldada; vaikimisi kasutatakse `$root()`
- `cls`：lisaklass, mis lisatakse juur sõlmele `.Box` (nt `Wide` lai pop-up)
- `onClose`：teavituskutseline funktsioon pärast pop-up’i sulgemist
- `closable`：kas varjund, parema ülanurga nupp ja `Esc`-klahviga sulgemine on lubatud; vaikimisi `true`
