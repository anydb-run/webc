# Casella di input con password visualizzabile

Eseguire `webc add InputPassword`. Il componente riutilizza l'etichetta flottante e il campo di input nativo di [Input](https://webc.site/zh/ui/Input). Fare clic sull'icona dell'occhio a destra per mostrare o nascondere la password, preservando il valore inserito e la posizione del cursore.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Nuova password', 'Inserisci la nuova password')
```

- `InputPassword(dom, value?, cls?)` nasconde la password per impostazione predefinita; il valore iniziale è vuoto. `cls` supporta stili come `Sm` ed `Err` degli [stili di Input](https://webc.site/zh/ui/Input).
- Per il login si usa per impostazione predefinita `current-password`. Durante la registrazione o il ripristino della password, impostare `input.autocomplete` su `new-password`.
- `init(label, hint?)` aggiorna in un'unica chiamata l'etichetta e il suggerimento al focus; se il suggerimento viene omesso, quello precedente viene rimosso. Può essere chiamato all'interno di una callback `$i18n`. Il testo per screen reader del pulsante di visualizzazione viene aggiornato automaticamente dal componente.
- Quando si imposta `input.disabled = true`, il pulsante di visualizzazione viene nascosto. Chiamare `unmount()` per cancellare la password e rimuovere il nodo e i listener.
