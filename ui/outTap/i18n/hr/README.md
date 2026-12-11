# Slušanje klikova izvan elemenata

Prati događaje klika na stranici; kada se klikne izvan zadanog korijenskog čvora, pokreće se povratna funkcija. Primjenjivo za zatvaranje plutajućih slojeva i padajućih izbornika.

## Primjer uporabe

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametri i povratne vrijednosti

- `root`: granični čvor spremnika; klikovi unutar njega neće pokrenuti povratnu funkciju
- `fn(event)`: povratna funkcija koja se pokreće pri kliku izvan područja
- Vraća funkciju za čišćenje, koja služi za uklanjanje globalnog slušanja klikova
