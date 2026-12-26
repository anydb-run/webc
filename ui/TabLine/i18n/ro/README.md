# Bară de tab-uri cu subliniere scurtă

Rulează `webc add TabLine`. Potrivită pentru comutarea între mai multe vizualizări în aceeași zonă, de exemplu „Citite recent" și „Favoritele mele". Tab-ul curent este marcat cu text închis la culoare și o subliniere scurtă. Dacă aveți nevoie de un panou de conținut integrat sau de salvarea selecției, utilizați [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Istoric de lectură', ['Citite recent', 'Favoritele mele'])
```

- `TabLine(dom, value_li, active_val, onChange)` montează tab-urile în ordine secvențială; valorile pot fi numere sau șiruri de caractere. Pagina randează singură conținutul inițial.
- `init(title, label_li)` setează simultan numele de accesibilitate al barei de tab-uri și textul fiecărui element. La schimbarea limbii, apelați din nou pentru a păstra elementul selectat și focusul.
- Comutați între tab-uri prin clic sau tastele stânga/dreapta; `Home` și `End` merg la primul, respectiv la ultimul tab. Când valoarea selectată se modifică, se apelează `onChange(value, keyboard)`; nu returnați nimic. `keyboard` indică comutarea prin tastele de direcție sau Home/End, util pentru a restabili focusul după reconstruirea formularului.
- `setVal('saved')` comută activ; `setVal('saved', false)` sincronizează doar starea de selecție. La părăsirea paginii, apelați `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) combină acest component cu [DropChoice](https://webc.site/zh/ui/DropChoice). Autentificarea prin parolă pe mobil și prin SMS partajă același tab, iar meniul derulant indică metoda curentă.
