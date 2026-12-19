# Meniu de navigare lateral cu sticlă mată, fixat în partea de sus

Panou de navigație de tip tavan cu sticlă lichidă fără margini (fără umbre externe), care se ascunde/apare fluid odată cu bara de navigație superioară prin `var(--nav-top, 68px)`, asigurând o poziționare sincronizată și limitând înălțimea zonei vizibile. Include o linie de separare pentru titluri, indentare pe mai multe niveluri (`.L3`) și o bară albastră indicatoare pe partea stângă pentru starea curentă; suportă randare dinamică CSR și hidratare progresivă SSG.

## Puncte cheie de integrare

Pentru a păstra comportamentul nativ al linkurilor, transmiteți o listă `[label, href, active, level]`. Pentru navigarea internă, transmiteți `onPick(href, index, label)`; elementul selectat este actualizat mai întâi. Meniurile statice existente pot fi legate direct cu `menuHydrate`. La dezinstalare, apelați funcția de curățare corespunzătoare.

## Exemplu de utilizare

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Documentație', [
  ['Începere rapidă', '#start', true],
  ['Structura directorului', '#tree', false, 3]
])

// Randare statică a DOM-ului prin hidratare progresivă
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametri și exporturi

- `Menu(dom, onPick = null, cls = '')` montează bara laterală și returnează `{ root, init, setActive, unmount }`. `cls` se adaugă la numele de clasă al nodului rădăcină.
- `init(title, item_li)` actualizează sincronizat titlul și lista de linkuri. Fiecare element este `[label, href, active?, level?]`; dacă `level` este mai mare de 2, se folosesc clase de indentare precum `.L3`; dacă este omis, se tratează ca un element de nivel 1. Când titlul este un șir de caractere gol, bara de titlu este ascunsă.
- `setActive(indexOrHref)` actualizează elementul curent pe baza indicelui (pornind de la zero) sau a adresei linkului și derulează până la vizualizarea acestuia.
- După transmiterea lui `onPick(href, index, label)`, înainte de a da clic pe un link, se actualizează elementul curent, se blochează redirecționarea nativă și se apelează funcția de callback; după returnarea acesteia, aplicația decide navigarea.
- Exportarea numită `menuHydrate(root, onPick = null)`: preia direct nodul `.Menu` pre-randat și returnează `[setActive, unmount]`. Dacă nodului îi lipsește `.MenuList`, returnează o funcție de operație goală.
