# Anpassningsbar knappbar med ikoner

Kör `webc add DropBar`. Knappbaren visar en rad runda ikoner i ordning. När utrymmet är otillräckligt visas en triangelknapp på sista platsen; klicka för att expandera [DropGrid](https://webc.site/zh/ui/DropGrid). När behållaren blir bredare flyttas fler knappar tillbaka till raden.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Fler inloggningsmetoder', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` tar emot en behållare, en lista med `[kallback, ikonklassnamn]` samt en valfri klass för knappbarstylistil. Ikonstilen, t.ex. `.Google > .Ico`, tillämpas både på raden och i panelen.
- `init(title, label_li, aria_li?)` ställer in skärmläsartexten för expandera-knappen, paneltexten samt en valfri skärmläsartext för knapparna i raden. Om den tredje parametern utelämnas återanvänds paneltexten.
- `unmount()` avbryter storleksovervakningen, stänger popup-panelen och tar bort knapparna.
