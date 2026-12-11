# Meniu de navigare lateral cu sticlă mată, fixat în partea de sus

Panou de navigație de tip tavan cu sticlă lichidă fără margini (fără umbre externe), care se ascunde/apare fluid odată cu bara de navigație superioară prin `var(--nav-top, 68px)`, asigurând o poziționare sincronizată și limitând înălțimea zonei vizibile. Include o linie de separare pentru titluri, indentare pe mai multe niveluri (`.L3`) și o bară albastră indicatoare pe partea stângă pentru starea curentă; suportă randare dinamică CSR și hidratare progresivă SSG.

## Exemplu de utilizare

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Documentație',
  [
    ['Începere rapidă', '#start', true],
    ['Structura directorului', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Randare statică a DOM-ului prin hidratare progresivă
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametri și exporturi

- Export implicit `Menu(dom, title, item_li, onPick)`: elementele au forma `[label, href, active, level]`, returnă `{ setItems, setActive, setTitle, unmount }`
- Export numit `menuHydrate(root, onPick)`: preia direct nodul `.Menu` pre-randat, returnă `[setActive, unmount]`
