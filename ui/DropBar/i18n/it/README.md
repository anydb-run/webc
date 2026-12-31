# Barra di pulsanti con icone adattive

Eseguire `webc add DropBar`. La barra dei pulsanti mostra una fila di icone circolari in sequenza. Quando lo spazio non è sufficiente, nell'ultima posizione viene visualizzato un pulsante a triangolo; cliccandovi sopra si espande [DropGrid](https://webc.site/zh/ui/DropGrid). Una volta allargato il contenitore, i pulsanti aggiuntivi tornano a essere visualizzati nella fila.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Altri metodi di accesso', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` accetta un contenitore, una lista di `[callback, nome classe icona]` e, opzionalmente, una classe di stile per la barra dei pulsanti. Lo stile dell'icona, ad esempio `.Google > .Ico`, si applica sia alla fila che al pannello.
- `init(title, label_li, aria_li?)` imposta il nome per gli screen reader del pulsante di espansione, il testo del pannello e, opzionalmente, il testo per gli screen reader dei pulsanti nella fila. Se il terzo argomento viene omesso, si riprende il testo del pannello.
- `unmount()` interrompe il monitoraggio delle dimensioni, chiude il livello a comparsa e rimuove i pulsanti.
