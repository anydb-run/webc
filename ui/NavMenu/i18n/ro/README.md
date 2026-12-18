# Meniul de navigare superior responsiv NavMenu

Pe desktop, se afișează orizontal linkuri de navigare sub formă de capsule de sticlă, independente între ele (reutilizând `.BtnP` din `Btn`, cu aceeași înălțime și textură ca `.BtnC` din dreapta; elementul curent `.A` este marcat printr-o umbră concavă); la lățimea vizualizării `<= 700px`, se pliază automat într-un buton circular de tip hamburger, care la clic deschide panoul lateral de navigare `ui/Side`, cu suport pentru o listă de linkuri HTML `<a>` randate static, cu hidratare progresivă.

## Utilizare

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Randare pe client
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Pagina principală', '/zh/', true],
    ['Documentație', '/zh/doc/dev', false],
    ['Componente', '/zh/ui/', false]
  ],
  document.body
)

// Hidratare progresivă a HTML-ului static SSG (păstrează etichetele <a> pentru SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Caracteristici

- Pe desktop, `.NavList > .NavLink.BtnP` și, în panoul mobil, `.NavDrawer > .NavLink` partajează aceeași stare.
- Pe desktop, stilul linkurilor provine integral din `.BtnP`, fără chenar suplimentar; marginea stângă este aliniată cu conținutul paginii `.PageW`, nefiind necesară nicio compensare prin margine negativă.
- Suportă randare directă pre-randată SSG și randare pe client Web.
