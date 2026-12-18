# Navigare cronologică sub formă de carduri cu grupare pe ani

O listă de carduri de dată grupate pe an, destinată listelor de articole de blog și jurnalelor de versiuni; pe desktop, apare ca bară laterală fixată sus, iar pe ecrane înguste (`<= 860px`) se degradează într-o listă obișnuită pe lățimea paginii, compatibilă cu randarea CSR și hidratarea statică SSG.

## Exemplu de utilizare

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Lansare motor', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Hidratare progresivă a DOM-ului static (montare filtrare derulantă pe etichete)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametri și exporturi

- Export implicit `Timeline(dom, title, group_li, onPick, extraRender)`: returnează `{ setGroups, setActive, setTitle, unmount }`
- Export numit `timelineHydrate(root)`: hidratează derulanta `.TagFilter` generată direct prin SSR în `ui/TagFilter`, ascunde cardurile care nu corespund etichetelor `data-tag` și anii fără elemente, returnează funcția de dezmontare
