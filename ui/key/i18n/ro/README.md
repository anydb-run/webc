# Determinarea stării de introducere prin tastatură și declanșarea accesibilității

Furnizează determinarea elementelor de introducere editabile și legarea activării prin tastele Enter / Space, pentru utilizare cu butoane personalizate și comenzi rapide globale.

## Exemple de utilizare

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Interfețe de export

- `isEditable(el)`：Determină dacă un nod este `INPUT`, `TEXTAREA`, `SELECT` sau o zonă editabilă
- `onKeyTap(el, fn)`：Leagă declanșarea prin tastele `Enter` și `Space` pentru nodurile care nu sunt butoane native și returnează funcția de deslegare
