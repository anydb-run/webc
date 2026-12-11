# Ob pomiku navzdol se skrije, ob pomiku navzgor pokaže

Spremlja smer pomika vsebnika in s pragom za odpravljanje tresljajev sproži skrivanje oziroma prikaz navigacijske vrstice ali plavajočega orodnega traku.

## Primer uporabe

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametri in vračane vrednosti

- `scroll_view`: element vsebnika, ki ga spremljamo pri pomiku
- `onChange(hide)`: povratni klic ob spremembi stanja; ob pomiku navzdol in skrivanju se preda `true`, ob pomiku navzgor in prikazu pa `false`
- `offset = 48`: zgornji varnostni prag; če razdalja pomika ne preseže te vrednosti, je element vedno prikazan
- `delta = 6`: prag koraka za odpravljanje tresljajev; filtrira majhne tresljaje in preprečuje pogosto utripanje
- Vrne funkcijo za odstranitev `unmount()`, ki se uporabi za prekinitev povezave s spremljanjem pomika
