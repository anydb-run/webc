# Meniul de navigare superior responsiv NavMenu

Pe desktop, afișează orizontal linkuri de navigare independente, sub formă de capsule de sticlă (reutilizează `.BtnP` din `Btn`, cu aceeași înălțime și textură ca `.BtnC` din dreapta; elementul curent `.A` este marcat printr-o umbră concavă). La o lățime a ferestrei `<= 700px`, se colapsează automat într-un buton hamburger rotund. La primul clic, încarcă la cerere meniul lateral de ghidaj `ui/Side`, oferind totodată o listă de linkuri HTML `<a>` cu randare statică progresivă și hidratare.

## Puncte de integrare

Montează prin apelarea `NavMenu(dom, pop_dom?, onPick?)`, care returnează `[init, setActive, unmount]`. Folosește `init(items, active?)` pentru a configura simultan linkurile și pagina curentă; fiecare element necesită doar `[label, href]`. Pagina curentă poate fi o adresă de link sau un index începând de la 0; dacă este omisă, se păstrează selecția anterioară. Pentru a comuta doar pagina curentă, folosește `setActive(key)`.

Navigarea de pe desktop și dulapul mobil împărtășesc callback-ul opțional `onPick(href, index, label)`, care nu necesită o valoare de returnare. Odată furnizat callback-ul, aplicația gestionează redirecționarea. Pentru navigarea statică, apelează `navMenuHydrate` pentru a lega linkurile existente; la dezmontare, apelează funcția de curățenie returnată.

## Utilizare

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Randare pe client
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Pagina principală', '/zh/'],
  ['Documentație', '/zh/doc/dev'],
  ['Componente', '/zh/ui/']
], '/zh/')

// Hidratare progresivă a HTML-ului static SSG (păstrează etichetele <a> pentru SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Caracteristici

- Pe desktop, `.NavList > .NavLink.BtnP` și, în panoul mobil, `.NavDrawer > .NavLink` partajează aceeași stare.
- Pe desktop, stilul linkurilor provine integral din `.BtnP`, fără chenar suplimentar; marginea stângă este aliniată cu conținutul paginii `.PageW`, nefiind necesară nicio compensare prin margine negativă.
- Suportă randare directă pre-randată SSG și randare pe client Web.

## Parametri și exporturi

- Exportul implicit este `NavMenu(dom, pop_dom = null, onPick = null)`, care returnează `[init, setActive, unmount]`. `pop_dom` este containerul de montare al dulapului mobil; dacă este omis, se folosește nodul rădăcină al meniului.
- `init(items, active = ultima selecție)` configurează lista de linkuri și elementul curent. Fiecare element este `[label, href]`, iar `active` poate fi o adresă de link sau un index începând de la zero.
- `setActive(indexOrHref)` actualizează elementul curent și ascunde dulapul mobil. `onPick(href, index, label)` se declanșează la clic pe desktop sau în dulap; înainte de declanșare, elementul curent a fost deja actualizat, iar redirecționarea nativă a fost blocată.
- Exportul numit `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: preia un `.NavMenu` pre-randat; `pop_dom` este implicit nodul rădăcină al paginii, iar funcția returnată este cea de dezmontare. Dacă lipsesc butoanele sau lista, se returnează o funcție fără efect.
