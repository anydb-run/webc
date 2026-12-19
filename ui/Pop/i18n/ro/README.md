# Componentă ușoară de bule de notificare suspendate în sticlă

Balonul de notificare poate fi plasat deasupra, dedesubt, în stânga sau în dreapta elementului declanșator. Se afișează la trecerea mouse-ului peste element sau la focalizarea prin tastatură și se ascunde la mutarea cursorului. Când trebuie menținut balonul vizibil sau interacționat cu conținutul, apelați `setOpen(true)`; după utilizare, apelați `setOpen(false)` pentru a anula fixarea.

## Puncte cheie de integrare

Sunt necesare două funcții de randare, care creează respectiv zona de declanșare și conținutul balonului. Ambele pot returna o funcție de curățare. Pentru control manual, folosiți `setOpen(true, cls)` pentru a deschide și a atașa stilurile de stare, `setOpen(false)` pentru a închide și `unmount()` pentru a elibera ambele zone.

## Exemplu de utilizare

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametri și valori returnate

- `dom`：nodul gazdă pentru montare
- `triggerRender(trig)`：montează conținutul zonei de declanșare și poate returna o funcție de curățare
- `popRender(tip)`：montează conținutul bulei de notificare și poate returna o funcție de curățare
- `pos`: direcția de pop-up; acceptă `'top'`, `'bottom'`, `'left'`, `'right'`, valoarea implicită fiind `'top'`. La utilizarea lui `'start'` sau `'end'`, balonul schimbă automat partea în funcție de direcția de scriere a paginii.
- `cls`：clase suplimentare adăugate nodului rădăcină
- Returnează `[setOpen, unmount]`：`setOpen(open, extra_cls)` este folosit pentru comutare controlată și adăugarea claselor de stare suplimentare (de ex. `'Done'`), iar `unmount()` este folosit pentru dezinstalare și curățare
