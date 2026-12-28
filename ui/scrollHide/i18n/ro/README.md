# Ascunde la derularea în jos, afișează la derularea în sus

Monitorizează direcția de derulare a containerului și, cu un prag de debouncing, declanșează starea de ascundere sau afișare a barei de navigare sau a barei de instrumente flotante.

## Puncte cheie de integrare

Parametrii obligatorii sunt containerul de derulare și `onChange(hidden, floated)`. `offset` determină poziția de la care începe efectul de flotare, iar `delta` stabilește distanța de derulare necesară pentru a schimba starea de vizibilitate. Funcția de callback este declanșată doar când starea se modifică; la părăsirea paginii, apelați funcția de dezabonare returnată.

## Exemplu de utilizare

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametri și valori returnate

- `scroll_view`: elementul container pentru monitorizarea derulării
- `onChange(hide)`: callback pentru schimbarea stării; la derularea în jos se transmite `true`, la derularea în sus se transmite `false`
- `offset = 48`: pragul de siguranță superior; dacă distanța de derulare nu depășește această valoare, elementul rămâne mereu afișat
- `delta = 6`: pragul de pas pentru debouncing; filtrează micile vibrații pentru a evita clipirile frecvente
- Returnează funcția de curățare `unmount()`, utilizată pentru a dezabona ascultătorul de derulare
