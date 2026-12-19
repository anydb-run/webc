# Meniu de pictograme cu aranjare automată

Executați `webc add DropGrid`. Butonul circular cu triunghi extinde panoul de pictograme, potrivit pentru barele de instrumente și ferestrele pop-up de autentificare. Panoul selectează numărul de rânduri și coloane în funcție de lățimea containerului, spațiul rămas în viewport și cea mai lungă etichetă; ultimul rând este centrat. Dacă înălțimea este insuficientă, panoul poate fi derulat.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Mai multe acțiuni', ['Copiere', 'Distribuire'])
```

- `DropGrid(dom, item_li, cls?)` aranjează pictogramele folosind lățimea lui `dom`. `cls` reprezintă stilul butonului de declanșare, valoarea implicită fiind `BtnC`.
- Fiecare element este de forma `[callback, nume_clasă_pictogramă]`, iar pictograma se setează prin `.CopyIcon > .Ico`. `init(title, label_li)` actualizează sincronizat numele pentru cititoarele de ecran ale butonului și textul opțiunilor; panoul deja extins va fi reevaluat.
- Tastele direcționale permit navigarea între rânduri sau stânga/dreapta; Enter execută acțiunea, iar Esc restrânge panoul și redă focusul butonului. Componenta reutilizează logica de poziționare și închidere din [DropMenu](https://webc.site/zh/ui/DropMenu). Apelați `unmount()` înainte de eliminarea componentei.
- Dacă trebuie afișate direct unele butoane în afara componentei, utilizați [DropBar](https://webc.site/zh/ui/DropBar).
