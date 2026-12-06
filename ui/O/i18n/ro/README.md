# Subtitlu de secțiune cu inel albastru

Titlu de secțiune ușor, marcat cu un inel gol albastru `#0071e3`, cu suport pentru montarea unui slot suplimentar de controale în partea dreaptă.

## Exemplu de utilizare

```js
const [setTitle, unmount] = O(section_el, 'Documentația componentei')
```

## Parametri și valori returnate

- `dom`: nodul gazdă de montare
- `title`: textul titlului
- `rightRender(extra)`: funcție opțională de randare a slotului din dreapta, care poate returna o funcție de curățare
- Returnează `[setTitle, unmount]`: funcția de actualizare a titlului și funcția de curățare la dezmontare
