# Aanpasbare ikoonknoppiebalk

Voer `webc add DropBar` uit. Die knoppiebalk toon 'n ry sirkelvormige ikone in volgorde. Wanneer daar nie genoeg ruimte is nie, verskyn 'n driehoekige knoppie op die laaste posisie; klik daarop om [DropGrid](https://webc.site/zh/ui/DropGrid) uit te vou. Wanneer die houer breër word, verskyn meer knoppies weer in die ry.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Meer aanmeldmetodes', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` aanvaar 'n houer, 'n lys van `[terugroep, ikoonklassenaam]` en 'n opsionele stylklas vir die knoppiebalk. Ikoonlye soos `.Google > .Ico` word sowel op die ry as op die paneel toegepas.
- `init(title, label_li, aria_li?)` stel die skermlesernaam van die uitvouknoppie, die paneeltekst en 'n opsionele skermleser-opskrif vir die knoppies in die ry in. Indien die derde item weggelaat word, word die paneeltekst hergebruik.
- `unmount()` verbreek die grootte-opsporing, sluit die pop-uplaag en verwyder die knoppies.
