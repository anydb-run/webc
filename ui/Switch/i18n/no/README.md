# Bytt en innstilling

Klikk på teksten, bryteren, eller trykk mellomromstasten etter at elementet har fokus for å bytte. Bryteren bruker en innebygd avmerkingsboks og støtter innsending av skjemaer, tilbakestilling og tastaturstyring.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Eksisterende profilbilde')
```

- `Switch(dom, checked, onChange)` er deaktivert som standard. Når brukeren bytter, kalles den valgfrie funksjonen `onChange(checked)` med en boolsk verdi.
- `init(text)` angir den synlige etiketten og navnet som leses opp av skjermleser. Kan kalles igjen ved språkbytte, mens bryterens tilstand beholdes.
- Les eller angi tilstanden med `input.checked`. Verdsetting i kode utløser ikke tilbakekallet. Angi `input.disabled = true` for å deaktivere bryteren midlertidig.
- Kall `unmount()` for å fjerne noden og hendelseslytterne.
