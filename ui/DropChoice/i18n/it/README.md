# Menu a discesa a scelta singola con freccia

Eseguire `webc add DropChoice`. Adatto per passare da una modalità all'altra accanto a un titolo fisso. L'elemento corrente viene visualizzato con testo blu e una freccia SVG a sinistra; al nuovo espandersi, il focus torna sull'elemento corrente.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Accesso con cellulare', ['Accesso con password', 'Accesso con SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` riceve in sequenza le callback delle opzioni; lo stile predefinito del pulsante attivato è `BtnIco`.
- `init(title, label_li, index?)` imposta il nome per lo screen reader, il testo delle opzioni e l'indice di selezione a partire da zero. Al primo caricamento viene selezionato automaticamente il primo elemento. Omettendo l'indice durante il cambio di lingua, la selezione viene mantenuta.
- Dopo la selezione, il menu si chiude e viene chiamata la callback corrispondente. I tasti freccia su e giù spostano il focus, mentre Esc annulla. `unmount()` rimuove il pulsante, il pannello e i listener.
- Per operazioni una tantum, utilizzare [DropMenu](https://webc.site/zh/ui/DropMenu); per le griglie di icone, utilizzare [DropGrid](https://webc.site/zh/ui/DropGrid).
