# Subtitlu de secțiune cu inel albastru

Titlu de secțiune ușor, marcat cu un inel gol albastru `#0071e3`, cu suport pentru montarea unui slot suplimentar de controale în partea dreaptă.

## Puncte cheie de integrare

Este suficient să transmiteți `O(dom, title)` pentru a genera titlul secțiunii. Când este necesar să afișați butoane de acțiune în partea dreaptă, furnizați `rightRender(extra)`; returnați funcția de dezabonare la evenimente ca valoare de returnare, pentru a permite componentei de titlu să o curețe. La actualizarea titlului cu `setTitle(text)`, conținutul din partea dreaptă va fi păstrat.

## Exemplu de utilizare

```js
const [setTitle, unmount] = O(section_el, 'Documentația componentei')
```

## Parametri și valori returnate

- `dom`: nodul gazdă de montare
- `title`: textul titlului
- `rightRender(extra)`: funcție opțională de randare a slotului din dreapta, care poate returna o funcție de curățare
- Returnează `[setTitle, unmount]`: funcția de actualizare a titlului și funcția de curățare la dezmontare
