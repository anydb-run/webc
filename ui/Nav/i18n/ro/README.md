# Bară de navigație transparentă, suspendată, de tip sticky

Bară de navigație transparentă, fără contur, cu sloturi pe ambele laturi, care se retrage automat la derularea în jos a containerului și reapare la derularea în sus.

## Exemplu de utilizare

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametri și valori returnate

- `dom`: nodul gazdă de montare
- `scroll_view`: container opțional de monitorizare a derulării; la pasarea acestuia se activează retragerea la derularea în jos și afișarea la derularea în sus
- Returnează `[left, right, unmount]`: containerele pentru sloturile stânga și dreapta, precum și funcția de curățare la dezmontare
