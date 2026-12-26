# Animacija učitavanja u čistom CSS-u

Dovoljno je samostalno uvesti `Load` da bi se prikazala kružna animacija učitavanja. Ako je na stranici već uveden `Lg`, preuzet će se njegov izbor boja i staklasta pozadina, a boju kruga moguće je postaviti i pomoću `--c-load`. Komponenta se automatski prilagođava sustavnoj postavci za smanjenje dinamičkih efekata; izvoz bez ovisnosti o JS-u u vrijeme izvršavanja.

## Ključne točke integracije

Umetnite čvor `Load` u područje koje čeka; pri započecanju zahtjeva postavite `aria-busy` na spremniku, a po završetku uklonite indikator i vratite prethodno stanje. Unutar gumba upotrijebite `Load Sm` i istovremeno postavite izvorni `disabled`; pozivatelj određuje kada će se gumb ponovno aktivirati.

## Primjer upotrebe

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Opis stilskih klasa

- `.Load`: zadani kružni pokazatelj učitavanja dimenzija `24x24px`
- `.Load.Sm`: kompaktni pokazatelj dimenzija `16x16px` za upotrebu u retku ili gumbu
- `.Load.Big`: uočljiv pokazatelj učitavanja dimenzija `36x36px`
- `.LoadBox` prikazuje animaciju učitavanja u središtu područja sadržaja; zadana minimalna visina iznosi `120px`.
- `.LoadBox.LoadFloat` prikazuje animaciju učitavanja u središtu vidnog područja; prikladna je za fazu u kojoj kod skočnog prozora još nije u potpunosti preuzet, a na stranici još nema spremnika za skočni prozor. Ne blokira klikove.
