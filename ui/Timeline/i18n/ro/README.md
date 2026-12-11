# Navigare cronologică sub formă de carduri cu grupare pe ani

Navigare cronologică fixată pe ani, destinată listelor de articole de blog și jurnalelor de versiuni. Pe desktop, se afișează sub formă de carduri cu efect de sticlă lichidă, fără umbre, și un chenar de selecție `3px double`. Pe dispozitivele mobile (`<= 860px`), se restrânge automat într-o bandă orizontală aderentă, însoțită de o sertară completă de arhivare `Side`. Suportă randare CSR și hidratare statică SSG.

## Exemplu de utilizare

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Lansare motor', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Hidratare progresivă a DOM-ului static
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametri și exporturi

- Export implicit `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: returnă `{ setGroups, setActive, setTitle, unmount }`
- Export numit `timelineHydrate(root, pop_dom, onPick)`: centrează cardul evidențiat pe mobil și atașează sertara de arhivare la butonul de declanșare; returnează funcția de dezinstalare
