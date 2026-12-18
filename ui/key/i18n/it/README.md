# Determinazione dello stato di input da tastiera e attivazione per accessibilità

Fornisce la determinazione degli elementi di input modificabili e il binding per l'attivazione tramite Enter / Space, utilizzabile per pulsanti personalizzati e scorciatoie globali.

## Esempio di utilizzo

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Interfacce esportate

- `isEditable(el)`: determina se un nodo è un `INPUT`, `TEXTAREA`, `SELECT` o un'area modificabile
- `onKeyTap(el, fn)`: associa a un nodo di pulsante non nativo l'attivazione tramite i tasti `Enter` e `Space` e restituisce la funzione di disassociazione
