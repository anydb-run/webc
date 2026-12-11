# Container ușor pentru bara de derulare virtuală suprapusă

Ascunde barele de derulare native și desenează pe ambele axe, orizontală și verticală, glisoare plutitoare care pot fi trase.

## Exemplu de utilizare

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametri și valori returnate

- Nod gazdă exterior cu înălțime sau lățime fixă
- `axis`：direcția de derulare, `'v'` (verticală) sau `'h'` (orizontală)
- `cls`：numele clasei de stil suplimentare
- Returnează `[inner, sync, unmount]`: containerul de conținut, funcția de recalculare a dimensiunilor și funcția de distrugere
