# Prisitaikanti piktogramų mygtukų juosta

Paleiskite `webc add DropBar`. Mygtukų juostoje eilutėje iš eilės rodomos apvalios piktogramos. Trūkstant vietos paskutinėje vietoje rodomas trikampis mygtukas; jį paspaudus išskleidžiamas [DropGrid](https://webc.site/zh/ui/DropGrid). Konteinerį išplėtus, daugiau mygtukų grįžta į eilutę.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Daugiau prisijungimo būdų', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` priima konteinerį, `[išskaitoma funkcija, piktogramos klasė]` sąrašą ir neprivalomą mygtukų juostos stiliaus klasę. Piktogramos stilius, pvz., `.Google > .Ico`, taikomas tiek eilutėje, tiek skydelyje.
- `init(title, label_li, aria_li?)` nustato išskleidimo mygtuko ekrano skaitytuvo pavadinimą, skydelio tekstą ir neprivalomą eilutės mygtukų ekrano skaitytuvo tekstą. Trečiąjį argumentą praleidus, naudojamas skydelio tekstas.
- `unmount()` atjungia dydžio stebėjimą, užveria išskleidžiamąjį sluoksnį ir pašalina mygtukus.
