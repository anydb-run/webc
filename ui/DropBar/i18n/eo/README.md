# Adaptiĝa butona bendo de rondaj ikonoj

Rulu `webc add DropBar`. La butona bendo laŭorde montras vicon da rondaj ikonoj. Kiam mankas spaco, la lasta pozicio montras triangulan butonon; alklaku ĝin por malfermi [DropGrid](https://webc.site/zh/ui/DropGrid). Post kiam la ujo larĝiĝas, pli da butonoj revenas al la vico.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Pli da ensalutmanieroj', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` akceptas ujon, liston de `[retvoko, klasnomo de ikono]` kaj opcion stilan klasnomon por la butona bendo. La ikonaj stiloj kiel `.Google > .Ico` efikas samtempe en la vico kaj en la panelo.
- `init(title, label_li, aria_li?)` agordas la ekrileontan nomon de la malferma butono, la panelan tekston kaj opcion ekrileontan tekston por la butonoj en la vico. Se la tria elemento estas preterlasita, la panela teksto estas reuzata.
- `unmount()` interrompas la aŭskultadon de la dimensioj, fermas la falpanelon kaj forigas la butonojn.
