# Pārredzama piepeldoša griestu navigācijas josla

Caurspīdīga navigācijas josla bez rāmjiem ar abpusējiem spraugu slotiem, kas atbalsta automātisku paslēpšanos, ritinot konteineru uz leju, un parādīšanos, ritinot uz augšu.

## Lietošanas piemērs

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametri un atgriežamās vērtības

- `dom`: pieslēgšanas saimniekmezgls
- `scroll_view`: opcionāls ritināšanas notikumu klausīšanās konteiners; norādot to, tiek aktivizēta paslēpšanās ritinot uz leju un parādīšanās ritinot uz augšu
- Atgriež `[left, right, unmount]`: kreisās un labās spraugas konteineri un atinstalēšanas tīrīšanas funkcija
