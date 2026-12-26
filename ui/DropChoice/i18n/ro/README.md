# Meniu derulant cu săgeată pentru selecție unică

Executați `webc add DropChoice`. Este potrivit pentru comutarea unui mod lângă un titlu fix. Elementul curent folosește text albastru și o săgeată SVG pe stânga; la redeschidere, focusul revine la elementul curent.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Autentificare mobilă', ['Autentificare cu parolă', 'Autentificare prin SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` primește în ordine callback-urile pentru opțiuni; stilul implicit al butonului declanșat este `BtnIco`.
- `init(title, label_li, index?)` setează numele pentru citirea ecranului, textul opțiunilor și indexul de selecție pornind de la zero. Prima dată, prima opțiune este selectată implicit. La schimbarea limbii, omiterea indexului păstrează selecția.
- După selecție, meniul se închide și se apelează callback-ul corespunzător. Tastele de direcție sus/jos mută focusul, iar Esc anulează. `unmount()` elimină butonul, panoul și ascultătorii.
- Pentru operații unice, utilizați [DropMenu](https://webc.site/zh/ui/DropMenu); pentru grile de icoane, utilizați [DropGrid](https://webc.site/zh/ui/DropGrid).
