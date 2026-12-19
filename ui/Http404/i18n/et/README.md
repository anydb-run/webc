# 404 vealehe komponent

Keskele joondatud 404-teate ja vedelklaas-efektiga väikese kummituse interaktiivne komponent, mis sisaldab silmamunade jälgimist, vihase laseri tulistamist ning klõpsamisel plahvatamise ja taassünni üllatust. Toetab sihtaadressi ja keele kohapealset vahetamist `setHref` ja `$i18n` abil.

## Ühenduse võtmepunktid

Staatilise veebisaidi puhul piisab avalehe aadressi edastamisest. Ühelehelisel rakendusel, kui vaja tagasiliikumist üle võtta, pakkuge `onHome(href, event)`. Keele vahetamisel kutsuge `setHref(next)`; tagasisõnumis saate uue aadressi. Vealehelt lahkudes kutsuge `unmount()`.

## Kasutusnäide

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parameetrid ja tagastusväärtused

- `dom`：sihtkonteineri element, kuhu kinnitada
- `home_href`：tagastab pealehe lingi aadressi, vaikeväärtus `'/'`
- `onHome(href, event)`：valikuline tagasinupu vajutamise blokeerimise tagasiside (sageli kasutatav PJAX-i ümbersuunamisel)
- Tagastusväärtus `[setHref, unmount]`：`setHref(next_href)` uuendab tagasinupu linki, `unmount()` puhastab animatsioonitsükli, laseri-/kanvaskihi ning hävitab komponendi
