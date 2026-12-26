# Adaptare automată a mărimii textului

Măsoară pe un canvas extern și folosește programare dinamică pentru împărțirea pe rânduri, calculând automat o mărime echilibrată a textului, adaptată la lățimea containerului, fără reflow în DOM.

## Puncte cheie de integrare

Exportul implicit este `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Returnează `[sync, stop]`. La pasarea `prop`, se scrie într-o variabilă CSS specificată (de ex. `'--hero-size'`); dacă este omisă, se scrie direct în `fontSize`.

Componenta calculează o dată imediat la montare și reutilizează `watchLayout` din `dom/resize.js` pentru a monitoriza simultan `ResizeObserver`, `document.fonts.ready` și `loadingdone`; după schimbarea textului sau a limbii, se apelează `sync()` pentru a actualiza. Dacă conținutul este gol sau lățimea containerului este `0`, actualizarea se omite. Apelarea `stop()` dezabonează monitorizarea și șterge stilurile inline sau variabilele scrise.

Punctul de intrare pur algoritmic `ui/textFit/fit.js` nu depinde de DOM, poate fi importat separat și reutilizat în testare sau la compilare.

## Exemplu de utilizare

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Se declanșează manual după modificarea textului
sync()
// Curățare la demontare
stop()
```

## Parametri și valori returnate

- `el`: elementul de text pentru care se adaptează mărimea
- `min_size = 16`: mărimea minimă a textului (px)
- `max_size = 26`: mărimea maximă a textului (px)
- `prop = ''`: numele variabilei CSS țintă; dacă este gol, se scrie în `el.style.fontSize`
- `max_lines = 4`: numărul maxim de rânduri permise
- Returnează `[sync, stop]`: funcție de recalculare manuală și funcție de curățare idempotentă
