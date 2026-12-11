# Meniul de navigare superior responsiv NavMenu

Pe desktop, afișează orizontal linkuri de navigare în stil capsulă de sticlă (elementul activat are o evidențiere cu chenar dublu `.A`); la lățimi de vizualizare `<= 700px`, se colapsează automat într-un buton hamburger rotund, care, la clic, deschide meniul lateral `ui/Side`. De asemenea, suportă liste de linkuri HTML `<a>` cu randare statică și hidratare progresivă.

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

- `.NavList > .NavLink` de pe desktop și `.NavDrawer > .NavLink` din meniul mobil partajează aceeași stare.
- Starea activată `.A` folosește un efect de sticlă și o textură cu chenar dublu `3px double`.
- Suportă randare directă pre-randată SSG și randare pe client Web.
