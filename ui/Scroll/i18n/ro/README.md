# Container ușor pentru bara de derulare virtuală suprapusă

Ascunde barele de derulare native și desenează pe ambele axe, orizontală și verticală, glisoare plutitoare care pot fi trase.

## Puncte cheie de integrare

Mai întâi, alocați gazdei o înălțime sau o lățime derulabilă, apoi atașați conținutul copil la `inner` returnat. După inserarea sau ștergerea asincronă a conținutului sau după trecerea de la ascuns la vizibil, apelați `sync()` pentru a actualiza bara de derulare. La dezinstalare, curățați mai întâi conținutul copil, apoi apelați `unmount()`.

## Exemplu de utilizare

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametri și valori returnate

- Nod gazdă exterior cu înălțime sau lățime fixă
- `axis`：direcția de derulare, `'v'` (verticală) sau `'h'` (orizontală)
- `cls` este o clasă de stil suplimentară. Pentru liste verticale cu înălțime variabilă, cum ar fi meniurile derulante, folosiți `Scroll(container, 'v', 'Fit')` și setați `max-height` pe nodul rădăcină al componentei de derulare, `.Scroll.V.Fit`. Când conținutul este redus, înălțimea se adaptează acestuia; când depășește limita superioară, se rezervă automat spațiu pentru bara de derulare.
- Returnează `[inner, sync, unmount]`: containerul de conținut, funcția de recalculare a dimensiunilor și funcția de distrugere
- Dacă trebuie să ascultați evenimente de derulare, să poziționați sau să resetați, folosiți exportul numit `scrollView(inner)` pentru a obține nodul real de derulare.
