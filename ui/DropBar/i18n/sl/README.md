# Vrstica gumbov z adaptivnimi ikonicami

Izvedite `webc add DropBar`. Vrstica gumbov zaporedoma prikaže vrsto okroglih ikonic. Ko zmanjka prostora, se na zadnje mesto prikaže trikotni gumb; s klikom se razpre [DropGrid](https://webc.site/zh/ui/DropGrid). Ko se vsebnik razširi, se dodatni gumbi vrnejo v vrstico.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Več načinov prijave', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` sprejme vsebnik, seznam `[povratni klic, razred ikonice]` in neobvezen razred za slog vrstice gumbov. Slog ikonic, kot je `.Google > .Ico`, velja tako za gumbe v vrstici kot za ploščo.
- `init(title, label_li, aria_li?)` nastavi oznako za bralnike zaslona za gumb za razpiranje, besedilo plošče in neobvezno oznako za bralnike zaslona za gumbe v vrstici. Če tretji parameter izpustite, se ponovno uporabi besedilo plošče.
- `unmount()` prekliče opazovalnik sprememb velikosti, zapre pojavnico in odstrani gumbe.
