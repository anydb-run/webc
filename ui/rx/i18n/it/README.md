# Contenitore di valori reattivi minimalista e sottoscrizioni derivate

Contenitore di segnali reattivi in funzioni pure senza dipendenze, che offre contenitori di stato, calcoli derivati e gestione degli effetti collaterali.

## Esempio di utilizzo

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Interfacce esportate

- `hook(replay = false)`：crea un bus di sottoscrizione modulare basato su `Set` `[on, emit]`；se `replay` è abilitato, i sottoscrittori successivi riceveranno immediatamente gli ultimi parametri attivati
- `val(init)`: crea un valore reattivo e restituisce `[get, set, sub]`; se il valore non cambia, le notifiche vengono automaticamente saltate tramite `Object.is`
- `calc(dep_li, fn)`: deriva un valore calcolato in base a una lista di segnali di dipendenza e restituisce `[get, unmount, sub]`
- `bind(src, fn)`: esegue immediatamente una volta il callback e si iscrive alle modifiche, restituendo la funzione per annullare la sottoscrizione
